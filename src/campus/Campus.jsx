// Campus.jsx: the Anywhere Door journey. Out of the black hole, over Whitefield, then Ujjval Vidyalaya, Krupanidhi and CMRIT,
// and at last back home, where the visitor can leave feedback and takes her resume along.
import { useCallback, useEffect, useRef, useState } from "react";
import { personalInfo } from "../data";
import { downloadResume, resumeFile } from "../intro/links";
import { createHum } from "../space/sound";
import { narrator, skipLine } from "../world/narrate";
import { hush, pauseSpeech } from "../world/voice";
import "../world/world.css";
import Feedback from "./Feedback";
import { HOME as BACK, MORE, CAMPUS as SAY } from "./script";
import "./campus.css";

const INSIDE = ["Inside the black hole", "Where are we now?"];

// A door to the next place: it grows, opens, and both of them walk in.
async function takeDoor({ scene, say, wait, gone, play, title }, line, name) {
  if (gone()) return;
  title(["The Anywhere Door", name]);
  await scene.walk("gate");
  if (gone()) return;
  play("pick");
  await scene.summon();
  scene.point(true);
  await say(line);
  if (gone()) return;
  play("door");
  await scene.open();
  scene.point(false);
  await wait(900);
  if (gone()) return;
  play("wind");
  await scene.through();
}

async function journey(all) {
  const { scene, say, wait, gone, play, loop, title, flash } = all;
  const door = (line, name) => takeDoor(all, line, name);
  loop("stars", 0.06);
  await wait(700);
  scene.wave(true);
  await say(SAY.inside);
  scene.wave(false);

  // The gift, the copters and the door.
  if (gone()) return;
  scene.gift(1);
  play("scan");
  await say(SAY.gift);
  await wait(300);
  if (gone()) return;
  title(["Bamboo copters", "One for her, one for you"]);
  scene.gift(2);
  play("clean");
  await say(SAY.copters);
  if (gone()) return;
  title(["The Anywhere Door", "Say a place, open it, walk in"]);
  scene.gift(3);
  play("tap");
  scene.point(true);
  await say(SAY.door);
  scene.point(false);
  if (gone()) return;
  scene.gift(4);
  loop("copter", 0.05);
  await say(SAY.ready);

  // Flying over Whitefield until they find the school.
  if (gone()) return;
  flash(true);
  play("warp");
  await wait(520);
  if (gone()) return;
  loop("stars", 0);
  title(["Whitefield, Bengaluru", "Looking for her school"]);
  scene.fly();
  await wait(200);
  flash(false);
  play("wind");
  await say(SAY.sky);
  await wait(500);
  if (gone()) return;
  title(["There it is!", "Ujjval Vidyalaya"]);
  scene.point(true);
  const down = scene.descend();
  await say(SAY.found);
  scene.point(false);
  await down;
  if (gone()) return;
  loop("copter", 0);
  play("land");

  // Ujjval Vidyalaya.
  title(["Ujjval Vidyalaya", "School and pre-university"]);
  scene.wave(true);
  await say(SAY.ujjval);
  scene.wave(false);
  if (gone()) return;
  scene.view("years");
  await wait(700);
  const plates = (async () => {
    scene.card("school", true);
    play("tap");
    await wait(3300);
    if (gone()) return;
    scene.card("pu", true);
    play("tap");
  })();
  await say(SAY.years);
  await plates;
  await wait(1200);
  if (gone()) return;
  scene.card("school", false);
  scene.card("pu", false);
  title(["Ujjval Vidyalaya", "The temple by the courtyard"]);
  await scene.walk("temple");
  await say(SAY.temple);
  await wait(900);
  if (gone()) return;
  title(["Ujjval Vidyalaya", "High school and college sections"]);
  await scene.walk("sections");
  await say(MORE.sections);
  await wait(900);

  await door(SAY.open, "Next stop: Krupanidhi");
  if (gone()) return;
  title(["Krupanidhi Degree College", "Bengaluru"]);
  play("clean");
  await Promise.all([scene.settled(), say(SAY.krupanidhi)]);
  await wait(900);
  if (gone()) return;
  scene.view("letters");
  await wait(1900);
  if (gone()) return;
  title(["Bachelor of Computer Applications", "2021 to 2024, CGPA 9.16"]);
  await scene.walk("degree");
  if (gone()) return;
  scene.card("bca", true);
  play("tap");
  await say(SAY.bca);
  await wait(900);
  if (gone()) return;
  scene.card("bca", false);
  title(["KrupaDecon 2023", "Smart Home Security Using IoT"]);
  await scene.walk("flags");
  if (gone()) return;
  scene.card("decon", true);
  play("tap");
  await say(SAY.decon);
  await wait(900);
  if (gone()) return;
  scene.card("decon", false);
  await wait(450);
  title(["Two titles", "Cloud 9 Collaborator and Teamplayer"]);
  scene.card("cloud", true);
  scene.card("team", true);
  play("tap");
  await say(SAY.titles);
  await wait(1100);
  if (gone()) return;
  scene.card("cloud", false);
  scene.card("team", false);

  await door(SAY.again, "Next stop: CMRIT");
  if (gone()) return;
  title(["CMR Institute of Technology", "CMRIT, Bengaluru"]);
  play("clean");
  await Promise.all([scene.settled(), say(SAY.cmrit)]);
  await wait(1300);
  if (gone()) return;
  title(["Master of Computer Applications", "2024 to 2026, CGPA 9.36"]);
  await scene.walk("ablock");
  if (gone()) return;
  scene.card("mca", true);
  play("tap");
  await say(SAY.mca);
  await wait(900);
  if (gone()) return;
  scene.card("mca", false);
  title(["CMRIT", "Around the green ground"]);
  await Promise.all([scene.walk("ground"), say(SAY.round)]);
  await wait(900);
  if (gone()) return;
  title(["Stackathon", "November 2025"]);
  await scene.walk("stage");
  if (gone()) return;
  scene.card("stack", true);
  play("tap");
  await say(SAY.stackathon);
  await wait(1100);
  if (gone()) return;
  scene.card("stack", false);
  scene.view("end");
  title(["Where she studied", "One school, two colleges"]);
  await wait(900);
  scene.wave(true);
  await say(SAY.end);
  scene.wave(false);
  await wait(300);
  await door(BACK.last, "Next stop: home");
}

// Back at home: she greets the visitor, asks for feedback, gives her resume, and says goodbye.
async function goodbye({ scene, say, wait, gone, play, title, flash, ask, offer, end }) {
  title(["Home", "Where it all began"]);
  play("clean");
  scene.puppy();
  await Promise.all([scene.settled(), say(BACK.welcome)]);
  if (gone()) return;
  scene.view("greet");
  scene.wave(true);
  scene.glad();
  await say(BACK.puppy);
  scene.wave(false);
  await wait(500);
  if (gone()) return;
  title(["One small question", "Your feedback"]);
  scene.view("ask");
  await say(BACK.ask);
  if (gone()) return;
  const sent = await ask();
  if (gone()) return;
  play(sent ? "clean" : "tap");
  scene.view("greet");
  scene.glad();
  await say(sent ? BACK.thanks : BACK.later);
  await wait(300);
  if (gone()) return;
  title(["A little gift", "Varshini's resume"]);
  scene.view("gift");
  scene.letter(1);
  play("pick");
  await say(BACK.gift);
  if (gone()) return;
  await offer();
  if (gone()) return;
  scene.letter(2);
  play("tap");
  await wait(1300);
  if (gone()) return;
  title(["The Anywhere Door", "It will take you back"]);
  scene.pet(2.7, 21);
  await scene.walk("gate");
  if (gone()) return;
  play("pick");
  await scene.summon();
  if (gone()) return;
  play("door");
  await scene.open();
  scene.wave(true);
  await say(BACK.bye);
  if (gone()) return;
  play("wind");
  await scene.leave();
  if (gone()) return;
  flash(true);
  await wait(700);
  if (!gone()) end();
}

// `arriving` is true when the black hole has just swallowed the ship.
// `home` skips straight to the goodbye at her house.
export default function Campus({ home = false, onReady, onFail, gone = false, arriving = false, arrivingVoice = true }) {
  const host = useRef(null);
  const lineRef = useRef(null);
  const sceneRef = useRef(null);
  const hum = useRef(null);
  const voiceOn = useRef(arrivingVoice);
  const pausedRef = useRef(false);
  const callbacks = useRef({ onFail });

  const [ready, setReady] = useState(false);
  const [begun, setStarted] = useState(false);
  const started = begun || arriving;
  const [picked, setVoice] = useState(null);
  const voice = picked ?? arrivingVoice;
  useEffect(() => {
    voiceOn.current = voice;
  }, [voice]);
  const [paused, setPaused] = useState(false);
  const [title, setTitle] = useState(INSIDE);
  const [line, setLine] = useState("");
  const [atHome, setAtHome] = useState(home);
  const [asking, setAsking] = useState(false);
  const [gift, setGift] = useState(false);
  const [ended, setEnded] = useState(false);
  const answer = useRef(() => {});
  const [bright, setBright] = useState(false);

  // A stage stays on screen, frozen, until the next one is ready; then the two cross over.
  const leaving = gone;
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
    callbacks.current = { onFail };
  }, [onFail]);

  useEffect(() => {
    let stopped = false;
    let made = null;
    import("./scene")
      .then(({ createCampus }) => (stopped ? null : createCampus(host.current)))
      .then((scene) => {
        if (stopped) return scene?.dispose();
        made = scene;
        sceneRef.current = scene;
        if (import.meta.env.DEV) window.__campus = scene;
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

  // The whole journey plays by itself.
  useEffect(() => {
    if (!ready || !started || ended || leaving) return undefined;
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
    const all = {
      scene,
      say,
      wait,
      gone: () => gone,
      play: (name) => hum.current?.play(name),
      loop: (name, level) => hum.current?.loop(name, level),
      title: (t) => !gone && setTitle(t),
      flash: (on) => !gone && setBright(on),
      // The story waits here until the visitor answers.
      ask: () =>
        new Promise((resolve) => {
          answer.current = (sent) => {
            setAsking(false);
            resolve(sent);
          };
          setAsking(true);
        }),
      offer: () =>
        new Promise((resolve) => {
          answer.current = () => {
            setGift(false);
            scene.hold(false);
            resolve();
          };
          setGift(true);
          scene.hold(true);
        }),
      end: () => setEnded(true),
    };
    (async () => {
      if (atHome) {
        scene.jump(3);
        all.loop("stars", 0);
        all.loop("copter", 0);
        setBright(false);
      } else await journey(all);
      if (!gone) await goodbye(all);
    })();
    return () => {
      gone = true;
      hush();
      scene.talk(false);
    };
  }, [ready, started, atHome, ended, leaving]);

  // The visitor has gone through the door, and looks back at the house one more time.
  useEffect(() => {
    if (!ended) return undefined;
    const scene = sceneRef.current;
    scene.jump(3);
    scene.puppy();
    scene.pet(2.7, 21);
    scene.farewell();
    scene.wave(true);
    const timer = setTimeout(() => setBright(false), 250);
    return () => clearTimeout(timer);
  }, [ended]);

  // Space bar pauses too, and leaving the browser tab pauses by itself.
  useEffect(() => {
    if (!started) return undefined;
    const key = (e) => {
      if (e.key !== " " || e.target.closest?.("button,a,input,textarea")) return;
      e.preventDefault();
      hold(!pausedRef.current);
    };
    let left = false;
    const away = () => {
      if (document.hidden) {
        left = !pausedRef.current;
        hold(true);
      } else if (left) hold(false);
    };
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
  const skip = () => {
    hush();
    hold(false);
    setAsking(false);
    setGift(false);
    if (atHome) setEnded(true);
    else setAtHome(true);
  };
  const begin = (on) => {
    switchVoice(on);
    setStarted(true);
  };

  return (
    <div className="w-root u-root">
      <div className="w-stage" ref={host} aria-hidden="true" />
      <div className={`w-fade ${ready ? "u-light" : "u-dark"} ${!ready || bright ? "on" : ""}`} aria-hidden="true" />
      <header className="w-top">
        <span className="w-pill">{home ? "Home" : "My education"}</span>
        {started && (
          <button className="w-btn soft" aria-pressed={voice} onClick={() => switchVoice(!voice)}>
            Voice: {voice ? "on" : "off"}
          </button>
        )}
      </header>

      {!started && (
        <main className="w-start">
          <h1>{home ? "Back home" : "My education"}</h1>
          <p>
            {home
              ? "One last stop: a small question, and a gift to take with you."
              : "A black hole, two bamboo copters and one Anywhere Door. Come and see where I studied."}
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

      {asking && <Feedback onDone={(sent) => answer.current(sent)} />}

      {ended && (
        <main className="u-end">
          <h1>Thank you for visiting!</h1>
          <p>Varshini’s resume is yours to keep. If you would like to work together, she would love to hear from you.</p>
          <div className="w-row">
            <a className="w-btn" href={resumeFile} download="Varshini_J_Resume.pdf">
              Download the resume
            </a>
            <a className="w-btn soft" href={`mailto:${personalInfo.email}`}>
              Email
            </a>
            <a className="w-btn soft" href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="w-btn soft" href={personalInfo.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <div className="w-row">
            <button className="w-btn soft" onClick={() => window.location.assign(window.location.pathname)}>
              Start again
            </button>
          </div>
        </main>
      )}

      {started && !asking && !ended && (
        <main className="w-box">
          <h1>
            {title[0]} <span>{title[1]}</span>
          </h1>
          <p className="w-line" ref={lineRef} aria-hidden="true" />
          <p className="w-sr" aria-live="polite">
            {line}
          </p>
          <div className="w-row">
            {!gift && (
              <button className="w-btn" aria-pressed={paused} onClick={() => hold(!paused)}>
                {paused ? "Continue" : "Pause"}
              </button>
            )}
            {!gift && (
              <button
                className="w-btn soft"
                onClick={() => {
                  hold(false);
                  skipLine();
                }}
              >
                Next
              </button>
            )}
            <button className="w-btn soft" onClick={skip}>
              {atHome ? "Skip to the end" : "Skip this part"}
            </button>
          </div>
          {gift && (
            <div className="w-ask freeze">
              <p>Your turn</p>
              <button
                className="w-btn"
                onClick={() => {
                  downloadResume();
                  answer.current();
                }}
              >
                Take the resume
              </button>
            </div>
          )}
        </main>
      )}
    </div>
  );
}
