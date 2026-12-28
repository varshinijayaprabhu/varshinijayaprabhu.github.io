// Space.jsx: the spaceship lets the visitor and Varshini out in a galaxy where every planet is one of her projects.
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { FALL } from "../campus/script";
import { narrator } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import { GALAXY, LAST, PLANETS } from "./script";
import { createHum } from "./sound";
import "./space.css";

const HOME = ["Varshini's project galaxy", "One planet for every project"];

// `arriving` is true when the ship has just brought the visitor here.
// `flight` is a short trip between two planets: { from, to, line }, with the planets counted from 0.
// With { from, fall: true } the black hole pulls the ship in instead.
export default function Space({ flight = null, onDone, onReady, onFail, gone = false, arriving = false, arrivingVoice = true }) {
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const hum = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const pausedRef = useRef(false);
  const trip = useRef(flight);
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
  const [title, setTitle] = useState(flight?.fall ? ["Back in the galaxy", "The little ship flies itself"] : flight ? [`Flying to ${projects[flight.to].title}`, `Project planet ${flight.to + 1}`] : HOME);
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

  const finish = useCallback(() => {
    hush();
    setLeft(true);
    callbacks.current.onDone(voiceOn.current);
  }, []);

  // She shows every planet by herself, then the ship flies on to the first one.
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
      if (trip.current) {
        const { from, to, line: words, fall } = trip.current;
        scene.from(from);
        if (fall) {
          hum.current?.loop("ship", 0.05);
          hum.current?.loop("stars", 0.05);
          await wait(500);
          scene.show(-1);
          await say(FALL.out);
          if (gone) return;
          setTitle(["Something is wrong", "The ship is drifting"]);
          scene.pull(1);
          hum.current?.play("buzz");
          await say(FALL.pull);
          if (gone) return;
          setTitle(["The black hole", "Hold on tight"]);
          const inside = scene.pull(2);
          hum.current?.play("pull");
          hum.current?.play("thunder");
          hum.current?.loop("ship", 0.16);
          await Promise.all([say(FALL.dragged), inside]);
          if (gone) return;
          setDark(true);
          await wait(500);
          if (!gone) finish();
          return;
        }
        hum.current?.loop("ship", 0.06);
        await wait(500);
        hum.current?.play("warp");
        scene.show(to);
        await say(words);
        await wait(700);
        if (!gone) finish();
        return;
      }
      await wait(250);
      hum.current?.play("warp");
      hum.current?.loop("stars", 0.05);
      await scene.enter();
      await say(GALAXY.where);
      await say(GALAXY.every);
      for (const [i, p] of projects.entries()) {
        if (gone) return;
        if (!PLANETS[p.title]) continue;
        scene.show(i);
        setTitle([p.title, p.category]);
        hum.current?.play("planet");
        await wait(900);
        await say(PLANETS[p.title]);
        await wait(700);
      }
      if (gone) return;
      scene.show(-1);
      setTitle(HOME);
      await wait(1300);
      if (gone) return;
      scene.wave(true);
      await say(LAST);
      scene.wave(false);
      if (gone) return;
      // The ship flies on to the first project by itself.
      scene.show(0);
      setTitle([projects[0].title, "Next stop"]);
      hum.current?.play("warp");
      await wait(1900);
      if (!gone) finish();
    })();
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, leaving, finish]);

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
        <span className="w-pill">{flight?.fall ? "My galaxy" : "My projects"}</span>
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
          <div className="w-row">
            <button className="w-btn" aria-pressed={paused} onClick={() => hold(!paused)}>
              {paused ? "Continue" : "Pause"}
            </button>
            <button className="w-btn soft" onClick={finish}>
              {flight?.fall ? "Skip the black hole" : flight ? "Skip the flight" : "Skip the galaxy"}
            </button>
          </div>
        </main>
      )}
    </div>
  );
}
