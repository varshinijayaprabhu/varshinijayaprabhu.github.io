// World.jsx: Varshini's room. She offers the visitor a seat, sits on the swing and tells her professional summary.
import { useCallback, useEffect, useRef, useState } from "react";
import { narrator, skipLine } from "./narrate";
import { stops } from "./stops";
import { SUMMARY } from "./summary";
import { hush, pauseSpeech } from "./voice";
import "./world.css";

const LINES = [stops[0].arriving, ...SUMMARY];

// `arriving` is true when the visitor walks in from the story, so she begins at once. `onRide` takes them out on her scooty.
export default function World({ onFail, onReady, onRide, gone = false, arriving = false, arrivingVoice = true }) {
  const host = useRef(null);
  const tour = useRef(null);
  const lineRef = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const callbacks = useRef({ onFail, onRide });
  const pausedRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [begun, setStarted] = useState(false);
  const started = begun || arriving;
  const [here, setHere] = useState(false);
  const [picked, setVoice] = useState(null);
  const voice = picked ?? arrivingVoice;
  useEffect(() => {
    voiceOn.current = voice;
  }, [voice]);
  const [paused, setPaused] = useState(false);
  const [left, setLeft] = useState(false);
  const [at, setAt] = useState(0);

  // The room stays on screen until the next place is ready.
  const leaving = left || gone;
  useEffect(() => {
    callbacks.current = { onFail, onRide };
  }, [onFail, onRide]);
  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  useEffect(() => {
    let cancelled = false;
    let made = null;
    const events = { onArrive: () => setHere(true), onLeave: () => {}, onFade: () => {} };
    import("./engine")
      .then(({ createTour }) => (cancelled ? null : createTour(host.current, stops, events)))
      .then((t) => {
        if (cancelled) return t?.dispose();
        made = t;
        tour.current = t;
        if (import.meta.env.DEV) window.__tour = t;
        setReady(true);
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) callbacks.current.onFail();
      });
    return () => {
      cancelled = true;
      made?.dispose();
      tour.current = null;
    };
  }, []);

  // She comes in as soon as the visitor is there.
  useEffect(() => {
    if (ready && started) tour.current?.start();
  }, [ready, started]);

  const hold = useCallback((on) => {
    pausedRef.current = on;
    setPaused(on);
    pauseSpeech(on);
    if (on) tour.current?.talk(false);
  }, []);

  const finish = useCallback(() => {
    hush();
    setLeft(true);
    callbacks.current.onRide(voiceOn.current);
  }, []);

  useEffect(() => {
    if (!here || leaving) return undefined;
    const scene = tour.current;
    let over = false;
    const { wait, say } = narrator({ lineRef, voiceRef: voiceOn, pausedRef, gone: () => over, talk: scene.talk });
    (async () => {
      await wait(250);
      if (over) return;
      scene.invite(3);
      await say(LINES[0]);
      if (over) return;
      await scene.sit(true);
      for (let i = 1; i < LINES.length; i += 1) {
        await wait(550);
        if (over) return;
        setAt(i);
        await say(LINES[i]);
      }
      if (!over) finish();
    })();
    return () => {
      over = true;
      hush();
      scene.talk(false);
    };
  }, [here, leaving, finish]);

  // Space pauses her, and leaving the browser tab pauses by itself.
  useEffect(() => {
    if (!here) return undefined;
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
  }, [here, hold]);

  const switchVoice = (on) => {
    voiceOn.current = on;
    setVoice(on);
    if (!on) hush();
  };
  const begin = (on) => {
    switchVoice(on);
    setStarted(true);
  };

  return (
    <div className="w-root">
      <div className="w-stage" ref={host} aria-hidden="true" />
      <header className="w-top">
        <span className="w-pill">My room</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {!started && (
        <main className="w-start">
          <h1>My room</h1>
          <p>Have a seat, and let Varshini tell you about herself.</p>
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
          <h1>My professional summary</h1>
          <p className="w-line" ref={lineRef} aria-hidden="true" />
          <p className="w-sr" aria-live="polite">
            {here ? LINES[at] : ""}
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
            <button className="w-btn soft" onClick={finish}>
              Skip to the ride
            </button>
          </div>
          <div className="w-bar" aria-hidden="true">
            <i style={{ width: `${((at + 1) / LINES.length) * 100}%` }} />
          </div>
        </main>
      )}
    </div>
  );
}
