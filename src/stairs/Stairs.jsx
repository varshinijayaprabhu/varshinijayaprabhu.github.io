// Stairs.jsx: Varshini leads the visitor up to her room, stopping at each certificate on the way.
import { useCallback, useEffect, useRef, useState } from "react";
import { narrator, skipLine } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import { FRAMES, HELLO } from "./frames";

// `arriving` is true when the visitor comes straight from the opening, so she sets off at once.
export default function Stairs({ onDone, onReady, onFail, gone = false, arriving = false, arrivingVoice = true }) {
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const pausedRef = useRef(false);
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
  const [at, setAt] = useState(-1);
  const [line, setLine] = useState("");
  const [left, setLeft] = useState(false);

  // A stage stays on screen, frozen, until the next one is ready; then the two cross over.
  const leaving = left || gone;
  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  const hold = useCallback((on) => {
    pausedRef.current = on;
    setPaused(on);
    pauseSpeech(on);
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
      .then(({ createStairs }) => (stopped ? null : createStairs(host.current, FRAMES)))
      .then((scene) => {
        if (stopped) return scene?.dispose();
        made = scene;
        sceneRef.current = scene;
        if (import.meta.env.DEV) window.__stairs = scene;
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

  const finish = useCallback(() => {
    hush();
    setLeft(true);
    callbacks.current.onDone(voiceOn.current);
  }, []);

  // The whole walk. Nothing here waits for a click; Pause simply stops the clock.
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
    const say = (text) => {
      setLine(text);
      return tell(text);
    };
    const run = async () => {
      await wait(500);
      if (gone) return;
      scene.call(2.4);
      await say(HELLO);
      for (let i = 0; i < FRAMES.length && !gone; i += 1) {
        await wait(i ? 1300 : 300);
        if (gone) return;
        if (lineRef.current) lineRef.current.textContent = "This way!";
        await scene.walkTo(i);
        if (gone) return;
        setAt(i);
        await wait(150);
        if (gone) return;
        await say(FRAMES[i].line);
      }
      await wait(1500);
      if (gone) return;
      if (lineRef.current) lineRef.current.textContent = "Here's my room!";
      await scene.toDoor();
      await wait(900);
      if (!gone) finish();
    };
    run();
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, leaving, finish]);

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
    if (!on) hush();
  };
  const begin = (on) => {
    switchVoice(on);
    setStarted(true);
  };
  const frame = FRAMES[at];

  return (
    <div className="w-root">
      <div className="w-stage" ref={host} aria-hidden="true" />
      <div className={`w-fade cream ${!ready ? "on" : ""}`} aria-hidden="true" />
      <header className="w-top">
        <span className="w-pill">{frame ? `Certificate ${at + 1} of ${FRAMES.length}` : "On the way to my room"}</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {!started && (
        <main className="w-start">
          <h1>My certificates</h1>
          <p>Follow pocket-sized Varshini up the stairs to her room.</p>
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
            {frame ? frame.short : "The stairs to my room"} {frame && <span>{`${frame.issuer}, ${frame.date}`}</span>}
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
            <button className="w-btn soft" onClick={finish}>
              Skip to my room
            </button>
          </div>
          <div className="w-bar" aria-hidden="true">
            <i style={{ width: `${((at + 1) / FRAMES.length) * 100}%` }} />
          </div>
        </main>
      )}
    </div>
  );
}
