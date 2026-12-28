// Planet.jsx: plays one project planet. The world, the walk and the games come from that project's own folder.
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { createHum } from "../space/sound";
import { narrator } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import Games from "./Games";
import "./planet.css";

// `arriving` is true when the ship has just flown here from the galaxy.
export default function Planet({ project, look, load, walk, intro, home, games, next, more = [], onDone, onReady, onFail, gone = false, arriving = false, arrivingVoice = true }) {
  const found = projects.find((p) => p.title === project) || {};
  const config = useRef({ load, walk });
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const hum = useRef(null);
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
  const [title, setTitle] = useState(home);
  const [line, setLine] = useState("");
  const [told, setTold] = useState(false);
  const [left, setLeft] = useState(false);
  const [steam, setSteam] = useState(false);
  const [links, setLinks] = useState(false);
  const [flying, setFlying] = useState(false);
  const [playing, setPlaying] = useState(false);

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
    config.current
      .load()
      .then((create) => (stopped ? null : create(host.current)))
      .then((scene) => {
        if (stopped) return scene?.dispose();
        made = scene;
        sceneRef.current = scene;
        if (import.meta.env.DEV) window.__planet = scene;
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

  // The ship lands, then she walks from stop to stop and explains her project by herself.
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
      await wait(380);
    };
    // She taps the air and a screen opens at that spot.
    const open = async (x, page) => {
      if (gone) return;
      scene.point(true);
      await wait(260);
      scene.tap();
      hum.current?.play("tap");
      scene.screen(x, page);
      await wait(450);
    };
    // She talks while she walks, and stops when both are done.
    const go = (where, text, view) => (gone ? null : Promise.all([scene.walk(where, view), text && say(text)]));

    config.current.walk({
      scene,
      say,
      wait,
      open,
      go,
      gone: () => gone,
      play: (name) => hum.current?.play(name),
      loop: (name, level) => hum.current?.loop(name, level),
      title: (t) => !gone && setTitle(t),
      steam: (on) => !gone && setSteam(on),
      showLinks: () => !gone && setLinks(true),
    }).then(() => {
      if (gone) return;
      scene.hold(true);
      setTold(true);
    });
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, leaving]);

  // Their ship comes to pick them up and takes off.
  const depart = async () => {
    const scene = sceneRef.current;
    scene.hold(false);
    setFlying(true);
    setTitle(["Back to the ship", "It flies by itself"]);
    hum.current?.play("arrive");
    await scene.call();
    setSteam(true);
    await new Promise((r) => setTimeout(r, 480));
    if (!sceneRef.current) return;
    scene.board();
    hum.current?.loop("ship", 0.09);
    setSteam(false);
    await scene.rise();
    finish();
  };

  // A game holds the story and gives it back exactly where it was.
  const wasPaused = useRef(false);
  const openGames = () => {
    wasPaused.current = pausedRef.current;
    hold(true);
    setPlaying(true);
  };
  const closeGames = () => {
    setPlaying(false);
    hold(wasPaused.current);
  };

  // Space bar pauses too, and leaving the browser tab pauses by itself.
  useEffect(() => {
    if (!started) return undefined;
    const key = (e) => {
      if (e.key !== " " || e.target.closest?.("button,a,dialog,input")) return;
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
    <div className={`w-root c-root ${look}`}>
      <div className="w-stage" ref={host} aria-hidden="true" />
      <div className={`w-fade c-steam ${!ready || steam ? "on" : ""}`} aria-hidden="true" />
      <header className="w-top">
        <span className="w-pill">Project: {project}</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {started && !flying && (
        <button className="p-play" onClick={openGames}>
          <b>Play a game</b>
          <span>Only if you like</span>
        </button>
      )}
      {playing && <Games games={games} onClose={closeGames} />}

      {!started && (
        <main className="w-start">
          <h1>{project}</h1>
          <p>{intro}</p>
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
            {!told && !flying && (
              <button className="w-btn" aria-pressed={paused} onClick={() => hold(!paused)}>
                {paused ? "Continue" : "Pause"}
              </button>
            )}
            {!told && !flying && (
              <button className="w-btn soft" onClick={finish}>
                Skip this planet
              </button>
            )}
          </div>
          {(links || told) && !flying && (
          <div className={told ? "w-ask freeze" : "w-ask"}>
            {told && (
              <>
                <p>Your turn</p>
                <button className="w-btn" onClick={depart}>
                  {next}
                </button>
              </>
            )}
            {links && found.demo && found.demo !== "#" && (
              <a className="w-btn c-live" href={found.demo} target="_blank" rel="noreferrer">
                Open the live page
              </a>
            )}
            {links && found.github && (
              <a className="w-btn c-code" href={found.github} target="_blank" rel="noreferrer">
                Get the code
              </a>
            )}
            {links &&
              more.map((m) => (
                <a key={m.href} className="w-btn c-live" href={m.href} target="_blank" rel="noreferrer">
                  {m.label}
                </a>
              ))}
          </div>
          )}
        </main>
      )}
    </div>
  );
}
