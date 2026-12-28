// Space.jsx: the spaceship lets the visitor and Varshini out in a galaxy where every planet is one of her projects.
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { FALL } from "../campus/script";
import { narrator } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import { GALAXY, PLANETS } from "./script";
import { createHum } from "./sound";
import "./space.css";

const HOME = ["Varshini's project galaxy", "One planet for every project"];
const CHOOSE = ["Varshini's project galaxy", "Pick any planet, in any order"];

// The visitor decides which project to open: she only says where they are, then the choices appear.
// `arriving` is true when the ship has just brought the visitor here.
// `back` is set when they return from a planet: { from, seen }, with the planets counted from 0.
export default function Space({ back = null, onAim, onFall, onDone, onReady, onFail, gone = false, arriving = false, arrivingVoice = true }) {
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const hum = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const pausedRef = useRef(false);
  const pickRef = useRef(() => {});
  const callbacks = useRef({ onDone, onFail });

  const [ready, setReady] = useState(false);
  const [begun, setStarted] = useState(false);
  const started = begun || arriving;
  const [picked, setVoice] = useState(null);
  const voice = picked ?? arrivingVoice;
  useEffect(() => {
    voiceOn.current = voice;
  }, [voice]);
  const [paused, setPaused] = useState(false);
  const [title, setTitle] = useState(back ? CHOOSE : HOME);
  const [quick, setQuick] = useState(Boolean(back)); // straight to the choices
  const [asking, setAsking] = useState(false);
  const from = back?.from ?? -1;
  const [line, setLine] = useState("");
  const [left, setLeft] = useState(false);
  const [dark, setDark] = useState(false);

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
    import("./scene")
      .then(({ createSpace }) => (stopped ? null : createSpace(host.current, { projects })))
      .then((scene) => {
        if (stopped) return scene?.dispose();
        made = scene;
        sceneRef.current = scene;
        if (import.meta.env.DEV) window.__space = scene;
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
  }, []);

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

  // `to` is the number of a planet, "study" or "home".
  const finish = useCallback((to) => {
    hush();
    setLeft(true);
    callbacks.current.onDone(voiceOn.current, to);
  }, []);

  // A short welcome, then the galaxy waits until the visitor picks where to go.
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
    const say = async (text) => {
      if (gone) return;
      setLine(text);
      await tell(text);
      await wait(450);
    };
    (async () => {
      hum.current?.loop("stars", 0.05);
      if (quick) scene.from(from);
      else {
        await wait(250);
        hum.current?.play("warp");
        await scene.enter();
        await say(GALAXY.where);
        await say(GALAXY.every);
      }
      if (gone) return;
      scene.show(-1);
      setTitle(CHOOSE);
      setLine("Which project would you like to see?");
      if (lineRef.current) lineRef.current.textContent = "Which project would you like to see?";
      const to = await new Promise((resolve) => {
        pickRef.current = resolve;
        setAsking(true);
      });
      if (gone) return;
      setAsking(false);
      if (to === "home") return finish(to);
      if (to !== "study") {
        // The ship turns to that planet while its world is being prepared.
        scene.show(to);
        setTitle([projects[to].title, projects[to].category]);
        hum.current?.play("planet");
        await wait(1300);
        if (!gone) finish(to);
        return;
      }
      // Not a planet: the black hole pulls the ship in.
      setTitle(["The black hole", "Hold on tight"]);
      const inside = scene.pull(2);
      hum.current?.play("pull");
      hum.current?.play("thunder");
      hum.current?.loop("ship", 0.16);
      await Promise.all([say(FALL.dragged), inside]);
      if (gone) return;
      setDark(true);
      await wait(400);
      if (!gone) finish(to);
    })();
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, leaving, finish, quick, from]);

  // Space bar pauses too, and leaving the browser tab pauses by itself.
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

  return (
    <div className="w-root s-root">
      <div className="w-stage" ref={host} aria-hidden="true" />
      <div className={`w-fade ${dark ? "s-dark" : "s-light"} ${dark || (!ready && !arriving) ? "on" : ""}`} aria-hidden="true" />
      <header className="w-top">
        <span className="w-pill">My projects</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {!started && (
        <main className="w-start">
          <h1>My project galaxy</h1>
          <p>A strange remote, one button, and now this. Every planet here is a project.</p>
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

      {started && (
        <main className="w-box">
          <h1>
            {title[0]} <span>{title[1]}</span>
          </h1>
          <p className="w-line" ref={lineRef} aria-hidden="true" />
          <p className="w-sr" aria-live="polite">
            {line}
          </p>
          {!asking && !leaving && (
            <div className="w-row">
              <button className="w-btn" aria-pressed={paused} onClick={() => hold(!paused)}>
                {paused ? "Continue" : "Pause"}
              </button>
              {title === HOME && (
                <button
                  className="w-btn soft"
                  onClick={() => {
                    hold(false);
                    setQuick(true);
                  }}
                >
                  Skip to the projects
                </button>
              )}
            </div>
          )}
          {asking && (
            <div className="w-ask s-ask">
              <p>Choose a project</p>
              {projects.map((p, i) =>
                PLANETS[p.title] ? (
                  <button key={p.title} className="w-btn" onPointerEnter={() => onAim?.(i)} onFocus={() => onAim?.(i)} onClick={() => pickRef.current(i)}>
                    {p.title}
                    {back?.seen.includes(i) && <small>Visited</small>}
                  </button>
                ) : null,
              )}
              <p>Or move on</p>
              <button className="w-btn soft" onPointerEnter={() => onAim?.("study")} onClick={() => {
                onFall?.();
                pickRef.current("study");
              }}>
                Where I studied
              </button>
              <button className="w-btn soft" onPointerEnter={() => onAim?.("home")} onClick={() => pickRef.current("home")}>
                Feedback and resume
              </button>
            </div>
          )}
        </main>
      )}
    </div>
  );
}
