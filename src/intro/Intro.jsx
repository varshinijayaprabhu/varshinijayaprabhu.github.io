// Intro.jsx: the first-person opening. Lost in the dark, rescued, and driven to the house.
import { useCallback, useEffect, useRef, useState } from "react";
import { hush, speak } from "../world/voice";
import Clock from "./Clock";
import { downloadResume } from "./links";
import Reader from "./Reader";
import { PAPERS } from "./reading";
import { LINES, WHO, WHY } from "./script";
import { createSound } from "./sound";
import "./intro.css";

const NAMES = { you: "You", stranger: "A strange voice", caller: "Unknown caller", driver: "Rescue driver", dog: "The happy puppy", guide: "Pocket-sized Varshini", narrator: "Six hours on the road" };
const SILENT = ["you", "dog"];
const forever = () => new Promise(() => {});
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// `arriving` starts the story at once, for a visitor who chose it at the entrance. `onHome` tells when they are inside her house.
export default function Intro({ onDone, onReady, onHome, onFail, gone = false, arriving = false, home = false }) {
  const host = useRef(null);
  const scene = useRef(null);
  const sound = useRef(null);
  const lineRef = useRef(null);
  const flyRefs = useRef([]);
  const answer = useRef(null);
  const live = useRef(true);
  const soundOn = useRef(true);
  const typing = useRef(0);
  const place = useRef("forest");
  const runId = useRef(0);
  const spotRefs = useRef({});
  const leaveTable = useRef(null);
  const callbacks = useRef({ onDone, onFail });

  const [ready, setReady] = useState(false);
  const [fonts, setFonts] = useState(false);
  const [started, setStarted] = useState(false);
  const [talk, setTalk] = useState(null);
  const [choices, setChoices] = useState([]);
  const [veil, setVeil] = useState("");
  const [caught, setCaught] = useState(null);
  const [danger, setDanger] = useState(false);
  const [withSound, setWithSound] = useState(true);
  const [indoors, setIndoors] = useState(false);
  const [atTable, setAtTable] = useState(false);
  const [reading, setReading] = useState(null);
  const [tablet, setTablet] = useState(false);
  const savedResume = useRef(false);
  const [clock, setClock] = useState(false);
  const hours = useRef(null);
  const leftRef = useRef(false);
  const homeRef = useRef(onHome);

  useEffect(() => {
    leftRef.current = gone;
    homeRef.current = onHome;
  }, [gone, onHome]);
  useEffect(() => {
    if (indoors) homeRef.current?.();
  }, [indoors]);
  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  useEffect(() => {
    live.current = true;
    let made = null;
    let cancelled = false;
    import("./scene")
      .then(({ createIntro }) => (cancelled ? null : createIntro(host.current)))
      .then((s) => {
        if (cancelled) return s?.dispose();
        made = s;
        scene.current = s;
        if (import.meta.env.DEV) window.__intro = s;
        setReady(true);
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) callbacks.current.onFail();
      });
    return () => {
      cancelled = true;
      live.current = false;
      clearInterval(typing.current);
      if (!leftRef.current) hush();
      sound.current?.close();
      sound.current = null;
      made?.dispose();
      scene.current = null;
    };
  }, []);

  // Wait briefly for the font, so the buttons never jump under someone's finger.
  useEffect(() => {
    let on = true;
    const show = () => on && setFonts(true);
    const limit = setTimeout(show, 1500);
    Promise.all(["400", "600", "700"].map((w) => document.fonts.load(`${w} 16px Poppins`))).then(show, show);
    return () => {
      on = false;
      clearTimeout(limit);
    };
  }, []);

  const play = (name, i) => sound.current?.play(name, i);

  // While the visitor chooses, the whole scene stands still, like a paused game.
  const freeze = (on) => {
    scene.current?.freeze(on);
    sound.current?.freeze(on);
  };

  // Shows a line, speaks it, then resolves when it has finished or "Continue" is pressed.
  const say = useCallback((who, text, options) => {
    clearInterval(typing.current);
    hush();
    const id = runId.current;
    const moveLips = (on) => {
      if (who === "driver") scene.current?.talk(on);
      if (who === "guide") scene.current?.guideTalk(on);
      if (who === "dog") scene.current?.dogTalk(on);
    };
    moveLips(true);
    setTalk({ who, text });
    setChoices(options ? [] : [{ label: "Continue", quiet: true }]);
    return new Promise((resolve) => {
      let shown = reduced() ? text.length : 0;
      let voiced = !soundOn.current || SILENT.includes(who);
      let over = false;
      const finish = (value) => {
        if (over || !live.current || id !== runId.current) return;
        over = true;
        clearInterval(typing.current);
        hush();
        setChoices([]);
        if (options) freeze(false);
        moveLips(false);
        resolve(value);
      };
      answer.current = finish;
      const settle = () => {
        if (!voiced || shown < text.length || over) return;
        moveLips(false);
        if (options) {
          setChoices(options);
          freeze(true);
        } else setTimeout(finish, 1100);
      };
      typing.current = setInterval(() => {
        shown += 1;
        if (lineRef.current) lineRef.current.textContent = text.slice(0, shown);
        if (shown >= text.length) {
          clearInterval(typing.current);
          settle();
        }
      }, 32);
      if (!voiced) {
        speak(
          text,
          () => {
            voiced = true;
            settle();
          },
          who,
        );
      }
    });
  }, []);

  const setPlace = (name) => {
    place.current = name;
    sound.current?.scene(name);
  };
  const quiet = () => {
    setTalk(null);
    setChoices([]);
  };
  const sceneReady = async () => {
    while (!scene.current && live.current) await new Promise((r) => setTimeout(r, 60));
    scene.current?.onStep(() => play("step"));
    return scene.current;
  };
  const fade = async (value) => {
    setVeil(value);
    await new Promise((r) => setTimeout(r, reduced() ? 0 : 650));
  };

  // Each part of the story stops quietly if the visitor has skipped past it.
  const stepper = (id) => async (promise) => {
    const value = await promise;
    return id === runId.current && live.current ? value : forever();
  };

  async function run(id) {
    const go = stepper(id);
    // Start can be pressed before the 3D has arrived; the screen stays dark until it does.
    const s = await go(sceneReady());
    setPlace("forest");
    sound.current?.ring(true);
    setVeil("open");
    await go(s.wake());
    await go(say("stranger", LINES.wake, [{ label: "Run to the phone" }]));
    quiet();
    await go(s.walkToPhone());
    await go(say("stranger", LINES.phone, [{ label: "Pick up the phone" }]));
    sound.current?.ring(false);
    play("pickup");
    await go(s.pickUp());
    const who = await go(say("caller", LINES.who, WHO));
    const why = await go(say("caller", LINES.why(who), WHY));
    await go(say("caller", LINES.warn));
    quiet();
    sound.current?.heart(true);
    play("dread");
    await go(s.darkness(() => play("flicker")));
    await go(say("you", LINES.dark));
    quiet();
    sound.current?.engine(true);
    await go(s.rescue(() => play("screech")));
    play("horn");
    await go(say("driver", LINES.found));
    quiet();
    // Something is running up from behind: a glance back, then a scramble for light.
    setDanger(true);
    sound.current?.heart(true, true);
    await go(s.lookBehind(() => play("growl")));
    await go(say("driver", LINES.game, [{ label: "I'll catch them" }]));
    quiet();
    const growls = setInterval(() => id === runId.current && play("growl"), 3600);
    await go(new Promise((resolve) => {
      let count = 0;
      setCaught([]);
      s.releaseFlies((i, x, y) => {
        const b = flyRefs.current[i];
        if (b) b.style.transform = `translate(${x * innerWidth}px, ${y * innerHeight}px) translate(-50%, -50%)`;
      });
      answer.current = (i) => {
        play("catch", count);
        count += 1;
        setCaught((old) => [...old, i]);
        s.catchFly(i).then(() => count === 3 && resolve());
      };
    }));
    clearInterval(growls);
    setCaught(null);
    play("win");
    await go(s.scareOff());
    await go(say("driver", LINES.won, [{ label: "Jump in!" }]));
    quiet();
    await go(s.jumpIn());
    await go(fade("black"));
    play("door");
    play("rev");
    s.board();
    setPlace("car");
    import("../world/engine"); // the tour loads quietly during the drive
    await go(fade("open"));
    await go(say("driver", LINES.go));
    setDanger(false);
    sound.current?.heart(false);
    await go(say("driver", who.driver));
    await go(say("driver", why.driver));
    // Midnight to six in the morning: the clock spins while the sky changes.
    setClock(true);
    let ticks = 0;
    const trip = s.passTime(11, (p) => {
      hours.current?.(p);
      const n = Math.floor(p * 24);
      if (n > ticks) {
        ticks = n;
        play("tick", n % 2);
      }
    });
    await go(say("narrator", LINES.hours));
    quiet();
    await go(trip);
    play("chime");
    setPlace("dawn");
    await go(new Promise((r) => setTimeout(r, reduced() ? 0 : 1300)));
    setClock(false);
    sound.current?.engine(true);
    const arrival = s.arrive();
    await go(say("driver", LINES.dawn));
    await go(arrival);
    sound.current?.engine(false);
    await go(say("driver", LINES.house));
    quiet();
    await go(fade("black"));
    play("door");
    s.getOut();
    await go(fade("open"));
    await go(s.faceDriver());
    await go(say("driver", LINES.toDog));
    play("bark");
    await go(s.callDog());
    play("bark");
    await go(say("dog", LINES.dogHello, [{ label: "Shake its paw" }]));
    quiet();
    await go(s.shakePaw(() => play("yip")));
    await go(s.licks(() => play("lick")));
    play("bark");
    await go(s.faceDriver());
    await go(say("driver", LINES.follow, [{ label: "Follow the puppy" }]));
    quiet();
    await go(s.enter(() => play("creak")));
    await go(fade("light"));
    inside(id);
  }

  // The office: the dog finds the visitor a seat, they read, and then the guide comes.
  async function inside(id) {
    const go = stepper(id);
    const s = await go(sceneReady());
    setIndoors(true);
    setPlace("lounge");
    s.goInside();
    await go(fade("open"));
    for (const [line, stroll] of [
      [LINES.kitchen, s.seeKitchen],
      [LINES.pooja, s.seePooja],
    ]) {
      const there = stroll();
      await go(say("you", line));
      quiet();
      await go(there);
    }
    play("bark");
    await go(s.followDog());
    play("bark");
    await go(say("you", LINES.sofa, [{ label: "Sit down" }]));
    quiet();
    play("sit");
    await go(s.sit());
    const read = await go(
      new Promise((resolve) => {
        leaveTable.current = resolve;
        s.spots((item, x, y, w, h) => {
          const b = spotRefs.current[item];
          if (!b) return;
          b.style.width = `${w}px`;
          b.style.height = `${h}px`;
          b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        });
        setAtTable(true);
        // A moment later the puppy runs off and brings back a tablet.
        setTimeout(async () => {
          if (id !== runId.current || !live.current) return;
          if ((await s.fetchTablet(() => play("bark"))) && live.current) setTablet(true);
        }, 3500);
      }),
    );
    setAtTable(false);
    await go(s.guideComes());
    await go(say("guide", LINES.guideHello));
    await go(say("guide", LINES.guideNext(read), [{ label: "Show me your story" }]));
    quiet();
    leftRef.current = true;
    callbacks.current.onDone(soundOn.current);
  }

  const pickUp = async (item) => {
    setAtTable(false);
    scene.current.hover(item, false);
    play("page");
    if (item === "resume" && !savedResume.current) {
      savedResume.current = true;
      downloadResume();
    }
    await scene.current.lift(item);
    if (live.current) setReading(item);
  };
  const putDown = async (finished) => {
    setReading(null);
    play("page");
    await scene.current?.putBack();
    if (!live.current) return;
    if (finished) leaveTable.current(true);
    else setAtTable(true);
  };

  // After a few seconds the dog points out the little book.
  useEffect(() => {
    if (!atTable) return undefined;
    const timer = setInterval(() => {
      scene.current?.nudge();
      sound.current?.play("bark");
    }, 7000);
    return () => clearInterval(timer);
  }, [atTable]);

  const skip = async () => {
    freeze(false);
    if (indoors) return callbacks.current.onDone(soundOn.current);
    runId.current += 1;
    const id = runId.current;
    clearInterval(typing.current);
    hush();
    scene.current?.cancel();
    sound.current?.ring(false);
    sound.current?.heart(false);
    sound.current?.engine(false);
    quiet();
    setCaught(null);
    setDanger(false);
    setClock(false);
    setIndoors(true);
    import("../world/engine");
    await stepper(id)(fade("light"));
    inside(id);
  };

  const begin = () => {
    if (soundOn.current) sound.current = createSound();
    setStarted(true);
    if (home) {
      setPlace("lounge");
      inside(runId.current);
    } else run(runId.current);
  };
  const beginRef = useRef(begin);
  useEffect(() => {
    beginRef.current = begin;
  });
  const begun = useRef(false);
  useEffect(() => {
    if (!ready || !arriving || begun.current) return;
    begun.current = true;
    beginRef.current();
  }, [ready, arriving]);
  const toggleSound = () => {
    const on = !soundOn.current;
    soundOn.current = on;
    setWithSound(on);
    if (!on) hush();
    if (on && started && !sound.current) {
      sound.current = createSound();
      sound.current?.scene(place.current);
    }
    sound.current?.mute(!on);
  };

  return (
    <div className="i-root">
      <div className="i-stage" ref={host} aria-hidden="true" />
      <picture className={`i-poster ${ready || home ? "done" : ""}`} aria-hidden="true">
        <source media="(orientation: portrait)" srcSet="/world/forest-phone.webp" />
        <img src="/world/forest.webp" alt="" fetchPriority="high" />
      </picture>
      <div className={`i-edge ${danger ? "danger" : ""}`} aria-hidden="true" />
      <div className={`i-veil ${started ? veil || "black" : ""}`} aria-hidden="true" />

      <header className="i-top">
        <button
          className="i-btn soft i-sound"
          aria-label="Sound"
          aria-pressed={withSound}
          title={withSound ? "Turn sound off" : "Turn sound on"}
          onClick={toggleSound}
        >
          <span aria-hidden="true">{withSound ? "🔊" : "🔇"}</span>
        </button>
        {started && (
          <button className="i-btn soft" onClick={skip}>
            Skip ahead
          </button>
        )}
      </header>

      {!started && !arriving && fonts && (
        <main className="i-start">
          <h1>You took a wrong turn.</h1>
          <p>
            You were on your way to meet Varshini. Now it’s dark, and something in the trees is watching
            you.
          </p>
          <div className="i-row">
            <button className="i-btn" onClick={begin}>
              Find a way out
            </button>
          </div>
        </main>
      )}

      {caught && (
        <main>
          <p className="i-count" aria-live="polite">
            Hurry! Catch the fireflies: {caught.length} of 3
          </p>
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              ref={(el) => {
                flyRefs.current[i] = el;
              }}
              className="i-fly"
              hidden={caught.includes(i)}
              aria-label={`Catch firefly ${i + 1}`}
              onClick={() => answer.current(i)}
            />
          ))}
        </main>
      )}

      {clock && <Clock controlRef={hours} />}

      {atTable && (
        <main>
          {[
            ["book", "Varshini in short, a small book"],
            ["resume", "Varshini’s resume, in an envelope"],
            ...(tablet ? [["tablet", "Tablet with Varshini’s earlier portfolio"]] : []),
            ...PAPERS.map((p) => [p.id, `Newspaper: ${p.title}, ${p.years}`]),
          ].map(([item, name]) => (
            <button
              key={item}
              ref={(el) => {
                spotRefs.current[item] = el;
              }}
              className="t-item"
              aria-label={name}
              onClick={() => pickUp(item)}
              onPointerEnter={() => scene.current?.hover(item, true)}
              onPointerLeave={() => scene.current?.hover(item, false)}
            />
          ))}
          <div className="i-box you low">
            <p aria-live="polite">
              {tablet
                ? "The puppy brought you a tablet, with Varshini’s earlier portfolio!"
                : "Pick anything from the table: the little book, a newspaper, or the envelope."}
            </p>
            <button className="i-btn soft" onClick={() => leaveTable.current(false)}>
              I’m done here
            </button>
          </div>
        </main>
      )}

      {reading && (
        <Reader
          item={reading}
          onClose={() => putDown(false)}
          onDone={() => putDown(true)}
          onPage={() => play("page")}
        />
      )}

      {started && talk && (
        <main className={`i-box ${talk.who}`}>
          <h1>{NAMES[talk.who]}</h1>
          <p className="i-line" ref={lineRef} aria-hidden="true" />
          <p className="i-sr" aria-live="polite">
            {talk.text}
          </p>
          {choices[0]?.quiet && (
            <button className="i-btn soft i-next" onClick={() => answer.current(choices[0])}>
              {choices[0].label}
            </button>
          )}
          {/* When it is the visitor's turn, the story waits and the choices stand on the right. */}
          {choices.length > 0 && !choices[0].quiet && (
            <div className="i-ask">
              <p>{choices.length > 1 ? "Your turn. Pick one:" : "Your turn"}</p>
              {choices.map((c) => (
                <button key={c.label} className="i-btn" onClick={() => answer.current(c)}>
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  );
}
