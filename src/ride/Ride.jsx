// Ride.jsx: Varshini takes the visitor on her scooty to the tech park where she worked, telling the story as they go.
import { useCallback, useEffect, useRef, useState } from "react";
import { narrator, skipLine } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import { REMOTE } from "../space/script";
import { createHum } from "../space/sound";
import { CityMap, StreetMap } from "./Maps";
import "./ride.css";
import { RIDE } from "./script";

const TITLES = {
  parking: ["My parking", "Let's go for a ride"],
  gesix: ["Gesix Solutions", "Hybrid internship, from 2 February 2026"],
  road: ["On the way to ITPL", "Whitefield, Bengaluru"],
  bandhan: ["Bandhan Technologies", "6 April to 6 October 2026"],
  remote: ["A strange remote", "Where did this come from?"],
};
const STEPS = [...Object.keys(RIDE), ...Object.keys(REMOTE)];

// `arriving` is true when the visitor comes straight from her room, so she sets off at once.
// `remote` skips the ride and begins where the visitor finds the strange remote.
export default function Ride({ onDone, onRemote, onReady, onFail, gone = false, arriving = false, arrivingVoice = true, remote = false }) {
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const dotRef = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const pausedRef = useRef(false);
  const callbacks = useRef({ onDone, onFail });
  const pressRef = useRef(null);
  const pressed = useRef(false);
  const hum = useRef(null);

  const [ready, setReady] = useState(false);
  const [begun, setStarted] = useState(false);
  const started = begun || arriving;
  const [picked, setVoice] = useState(null);
  const voice = picked ?? arrivingVoice;
  useEffect(() => {
    voiceOn.current = voice;
  }, [voice]);
  const [paused, setPaused] = useState(false);
  const [part, setPart] = useState("parking");
  const [map, setMap] = useState(null);
  const [line, setLine] = useState("");
  const [step, setStep] = useState(0);
  const [covered, setCovered] = useState(false);
  const [left, setLeft] = useState(false);
  const [skipped, setSkipped] = useState(remote);
  const [button, setButton] = useState(false);

  // A stage stays on screen, frozen, until the next one is ready; then the two cross over.
  const leaving = left || gone;
  useEffect(() => {
    if (leaving) hum.current?.mute(true);
  }, [leaving]);
  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  const hold = useCallback((on) => {
    pausedRef.current = on;
    setPaused(on);
    pauseSpeech(on);
    hum.current?.hold(on);
    sceneRef.current?.hold(on);
    if (on) sceneRef.current?.talk(false);
  }, []);

  useEffect(() => {
    callbacks.current = { onDone, onFail };
  }, [onDone, onFail]);

  useEffect(() => {
    let stopped = false;
    let made = null;
    const events = {
      onMove: (x, z, heading) => dotRef.current?.(x, z, heading),
      // Keeps the visitor's one button over the red button on the remote.
      onButton: (x, y) => {
        if (!pressRef.current) return;
        pressRef.current.style.left = `${x * 100}%`;
        pressRef.current.style.top = `${y * 100}%`;
      },
    };
    import("./scene")
      .then(({ createRide }) => (stopped ? null : createRide(host.current, events)))
      .then((scene) => {
        if (stopped) return scene?.dispose();
        made = scene;
        sceneRef.current = scene;
        if (remote) scene.plaza();
        if (import.meta.env.DEV) window.__ride = scene;
        setReady(true);
      })
      .catch((error) => {
        console.error(error);
        if (!stopped) callbacks.current.onFail();
      });
    return () => {
      stopped = true;
      made?.dispose();
      sceneRef.current = null;
    };
  }, [remote]);

  useEffect(() => {
    if (!started) return undefined;
    const sound = createHum();
    hum.current = sound;
    sound?.mute(!voiceOn.current);
    return () => {
      hum.current = null;
      sound?.close();
    };
  }, [started]);

  const finish = useCallback(() => {
    hush();
    setLeft(true);
    callbacks.current.onDone(voiceOn.current);
  }, []);

  // The whole trip runs by itself. Pause stops her words and the scooty together.
  useEffect(() => {
    if (!ready || !started || leaving) return undefined;
    const scene = sceneRef.current;
    let gone = false;
    const { wait, say: tell } = narrator({
      lineRef,
      voiceRef: voiceOn,
      pausedRef,
      gone: () => gone,
      talk: scene.talk,
    });
    // Pressing the button cuts her warning short.
    const { say: warn } = narrator({
      lineRef,
      voiceRef: voiceOn,
      pausedRef,
      gone: () => gone || pressed.current,
      talk: scene.talk,
    });
    const show = (name, text) => {
      setLine(text);
      setStep(STEPS.indexOf(name) + 1);
    };
    const say = async (name) => {
      if (gone) return;
      show(name, RIDE[name]);
      await tell(RIDE[name]);
      await wait(350);
    };
    // A short fade between places
    const cut = async (change) => {
      setCovered(true);
      await wait(420);
      if (gone) return;
      change();
      await wait(120);
      setCovered(false);
    };
    const pace = (length, names) => {
      const seconds = names.reduce((sum, name) => sum + 1.2 + RIDE[name].length * 0.066, 0);
      return Math.max(5, Math.min(15, (length / seconds) * 1.08));
    };
    const acts = [
      async () => {
        scene.call(2);
        await Promise.all([say("parking"), wait(900).then(() => !gone && scene.toScooty())]);
      },
      () => scene.mount(),
      async () => {
        setMap("city");
        await say("map");
        await wait(700);
      },
      () =>
        cut(() => {
          setMap("street");
          setPart("gesix");
          scene.start("one");
        }),
      async () => {
        // The road is as long as the story: she rides slowly enough to finish each part.
        const [from, to] = scene.LEGS.one;
        scene.drive(to, pace(to - from, ["hoodi", "gesix", "roundOne", "lighthouse", "team", "problem"]));
        await say("hoodi");
        for (const [i, name] of ["gesix", "roundOne", "lighthouse", "team", "problem"].entries()) {
          if (gone) return;
          scene.view(i % 2 ? "back" : "side");
          await say(name);
        }
      },
      () => cut(() => scene.start("two")),
      async () => {
        const names = ["built", "review", "live", "chosen", "road"];
        const gate = scene.drive(scene.LEGS.gate, pace(scene.LEGS.gate - scene.LEGS.two[0], names));
        for (const [i, name] of names.entries()) {
          if (gone) return;
          if (name === "road") setPart("road");
          scene.view(i % 2 || name === "road" ? "back" : "side");
          await say(name);
        }
        await gate;
      },
      async () => {
        const there = scene.drive(scene.LEGS.two[1], 10);
        await say("gate");
        await there;
      },
      async () => {
        setMap(null);
        await scene.hopOff();
        scene.stand("crescent", "crescent");
        await say("walk");
      },
      async () => {
        setPart("bandhan");
        scene.stand("tower", "tower");
        const looking = wait(2600).then(() => !gone && scene.floor(true));
        await say("tower");
        await looking;
        await wait(1900);
      },
      async () => {
        scene.floor(false);
        // She stays in one place from here on, so the visitor can listen.
        scene.stand("plaza", "talk");
        await say("bandhan");
        for (const name of ["platform", "sources", "bronze", "silver", "gold", "semantic", "agent", "migration", "planner", "both", "end"]) {
          if (gone) return;
          await say(name);
        }
      },
    ];
    // What the visitor notices, written but not spoken
    const notice = async (text, ms) => {
      if (gone) return;
      setLine(text);
      if (lineRef.current) lineRef.current.textContent = text;
      await wait(ms);
    };
    const find = [
      async () => {
        setPart("remote");
        await Promise.all([notice("Varshini walks ahead. But what is that, blinking on the ground?", 2600), scene.walkAhead()]);
      },
      async () => {
        scene.lookDown();
        await wait(900);
        hum.current?.play("beep");
        await notice("A remote? With just one button...", 2300);
        hum.current?.play("pick");
        await scene.pickUp();
      },
      async () => {
        if (gone) return;
        setButton(true);
        const back = scene.comeBack();
        for (const name of ["notice", "warn"]) {
          if (gone || pressed.current) break;
          show(name, REMOTE[name]);
          await warn(REMOTE[name]);
          if (!pressed.current) await wait(250);
        }
        if (!pressed.current) await back;
        while (!gone && !pressed.current) await wait(60);
      },
      async () => {
        hush();
        scene.talk(false);
        setButton(false);
        const away = scene.abduct();
        hum.current?.play("buzz");
        await notice("Bzzzzzt!", 900);
        hum.current?.play("arrive");
        hum.current?.loop("ship", 0.16);
        await wait(2500);
        hum.current?.play("pull");
        show("taken", REMOTE.taken);
        await Promise.all([tell(REMOTE.taken), away]);
      },
    ];
    (async () => {
      pressed.current = false;
      if (skipped && !remote)
        await cut(() => {
          setMap(null);
          scene.plaza();
        });
      else await wait(400);
      for (const act of skipped ? find : [...acts, ...find]) {
        if (gone) return;
        await act();
      }
      if (!gone) finish();
    })();
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, leaving, finish, skipped, remote]);

  // The galaxy comes next: it is made ready while the visitor looks at the remote.
  useEffect(() => {
    if (!started || part !== "remote") return undefined;
    const timer = setTimeout(() => onRemote?.(), 600);
    return () => clearTimeout(timer);
  }, [started, part, onRemote]);

  // Space pauses too, and leaving the browser tab pauses by itself.
  useEffect(() => {
    if (!started) return undefined;
    const key = (e) => {
      if (e.key !== " " || e.target.closest?.("button,a")) return;
      e.preventDefault();
      hold(!pausedRef.current);
    };
    const away = () => document.hidden && hold(true);
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", away);
    return () => {
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", away);
    };
  }, [started, hold]);

  const switchVoice = (on) => {
    voiceOn.current = on;
    setVoice(on);
    hum.current?.mute(!on);
    if (!on) hush();
  };
  const begin = (on) => {
    switchVoice(on);
    setStarted(true);
  };
  const press = () => {
    pressed.current = true;
    setButton(false);
  };
  const skip = () => {
    if (part === "remote") return finish();
    hold(false);
    setSkipped(true);
  };
  const [title, note] = TITLES[part];

  return (
    <div className="w-root">
      <div className="w-stage" ref={host} aria-hidden="true" />
      {map === "city" && <CityMap />}
      {map === "street" && <StreetMap dotRef={dotRef} />}
      <div
        className={`w-fade cream ${covered || !ready ? "on" : ""}`}
        aria-hidden="true"
      />
      <header className="w-top">
        <span className="w-pill">{part === "remote" ? "Something strange" : "Where I worked"}</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {!started && (
        <main className="w-start">
          <h1>{remote ? "Something strange" : "Where I worked"}</h1>
          <p>
            {remote
              ? "Varshini has finished showing you where she worked. But there is something on the ground."
              : "Hop on Varshini's scooty and ride with her to the tech park."}
          </p>
          <div className="w-row">
            <button className="w-btn" onClick={() => begin(true)}>
              Start with voice
            </button>
            <button className="w-btn soft" onClick={() => begin(false)}>
              Start without sound
            </button>
          </div>
        </main>
      )}

      {button && !leaving && (
        <button className="r-press" ref={pressRef} disabled={paused} onClick={press} aria-label="Press the button on the remote">
          <span>Press</span>
        </button>
      )}

      {started && (
        <main className="w-box">
          <h1>
            {title} <span>{note}</span>
          </h1>
          <p className="w-line" ref={lineRef} aria-hidden="true" />
          <p className="w-sr" aria-live="polite">
            {line}
          </p>
          <div className="w-row">
            <button className="w-btn" aria-pressed={paused} onClick={() => hold(!paused)}>
              {paused ? "Continue" : "Pause"}
            </button>
            <button
              className="w-btn soft"
              onClick={() => {
                hold(false);
                skipLine();
              }}
            >
              Next
            </button>
            <button className="w-btn soft" onClick={skip}>
              {part === "remote" ? "Skip" : "Skip the ride"}
            </button>
          </div>
          <div className="w-bar" aria-hidden="true">
            <i style={{ width: `${(step / STEPS.length) * 100}%` }} />
          </div>
        </main>
      )}
    </div>
  );
}
