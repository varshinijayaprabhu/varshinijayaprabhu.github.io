// App.jsx: the entrance, then the 3D story stage by stage, or the quick one-page view.
// Every part of the story also has its own address, for example #ride or #study.
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import "./index.css";
import "./app.css";
import StoryMap from "./map/StoryMap";
import Welcome from "./start/Welcome";

// How each stage is loaded, and which one comes after it, so that its files can be fetched early.
const LOAD = {
  intro: () => import("./intro/Intro"),
  stairs: () => import("./stairs/Stairs"),
  tour: () => import("./world/World"),
  ride: () => import("./ride/Ride"),
  space: () => import("./space/Space"),
  carbon: () => import("./carbon/Carbon"),
  forecast: () => import("./forecast/Forecast"),
  aqi: () => import("./aqi/Aqi"),
  mindsafe: () => import("./mindsafe/Mindsafe"),
  dataguard: () => import("./dataguard/Dataguard"),
  study: () => import("./campus/Campus"),
};
// In the galaxy the visitor chooses, and every planet leads back to that choice.
const AFTER = { intro: "stairs", stairs: "tour", tour: "ride", ride: "space" };
// The project planets, in the order of ./data.js.
const PROJECTS = ["carbon", "forecast", "aqi", "mindsafe", "dataguard"];
// The heavy 3D part of a stage is a file of its own; asking for it early saves the visitor the wait.
const HEAVY = {
  stairs: () => import("./stairs/scene"),
  tour: () => import("./world/engine"),
  ride: () => import("./ride/scene"),
  space: () => import("./space/scene"),
  carbon: () => import("./carbon/scene"),
  forecast: () => import("./forecast/scene"),
  aqi: () => import("./aqi/scene"),
  mindsafe: () => import("./mindsafe/scene"),
  dataguard: () => import("./dataguard/scene"),
  study: () => import("./campus/scene"),
};
const fetchStage = (name) => {
  LOAD[name]();
  HEAVY[name]?.();
};
const STAGE = Object.fromEntries(Object.entries(LOAD).map(([name, load]) => [name, lazy(load)]));
const ClassicApp = lazy(() => import("./ClassicApp"));
const QuickView = lazy(() => import("./start/QuickView"));

const SIMPLE_LINKS = ["#simple", "#hero", "#about", "#skills", "#projects", "#publications", "#education", "#experience", "#certifications", "#contact"];
// Addresses that open a part of the story: [stage, what it should know].
const PLACES = {
  "#story": ["intro", { arriving: true }],
  "#house": ["intro", { home: true }],
  "#stairs": ["stairs"],
  "#world": ["tour"],
  "#ride": ["ride"],
  "#remote": ["ride", { remote: true }],
  "#galaxy": ["space"],
  "#carbon": ["carbon"],
  "#forecast": ["forecast"],
  "#aqi": ["aqi"],
  "#mindsafe": ["mindsafe"],
  "#dataguard": ["dataguard"],
  "#study": ["study"],
  "#home": ["study", { home: true }],
};
const HASH = { stairs: "#stairs", tour: "#world", ride: "#ride", space: "#galaxy", carbon: "#carbon", forecast: "#forecast", aqi: "#aqi", mindsafe: "#mindsafe", dataguard: "#dataguard", study: "#study" };

function hasWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}
const look = () => {
  const { hash } = window.location;
  if (hash === "#quick") return "quick";
  if (SIMPLE_LINKS.includes(hash)) return "simple";
  if (PLACES[hash]) return hasWebGL() ? "story" : "quick";
  return "door";
};
let count = 0;
const stage = (name, props = {}) => ({ name, props, id: ++count });

function Story({ first, onQuick }) {
  // What is on screen, and what is coming in behind it.
  const [now, setNow] = useState(first);
  const [next, setNext] = useState(null);
  const [readyId, setReadyId] = useState(0);
  const [shown, setShown] = useState(false);
  const [slow, setSlow] = useState(false);
  const voice = useRef(true);

  const go = useCallback((name, props) => {
    setShown(false);
    setNext((n) => (n?.props.hold && n.name === name && !props.home ? { ...n, props } : stage(name, props)));
  }, []);
  // Builds a place out of sight, at a moment when a short stutter is not noticed. Devices with little memory only fetch its files.
  const prepare = useCallback((name) => {
    fetchStage(name);
    if ((navigator.deviceMemory || 8) >= 4) setNext((n) => n || stage(name, { hold: true }));
  }, []);
  const prepareGalaxy = useCallback(() => prepare("space"), [prepare]);

  const nextId = next?.id;
  const arrived = useCallback(() => setReadyId(nextId), [nextId]);
  // `moving`: the visitor is on the way to the next place, and it is not just being prepared.
  const moving = Boolean(next) && !next.props.hold;
  const swap = moving && readyId === nextId;

  // The next stage is ready: it fades in over the old one, which then goes away.
  useEffect(() => {
    if (!swap) return undefined;
    const show = setTimeout(() => setShown(true), 0);
    const timer = setTimeout(() => {
      setNow(next);
      setNext(null);
      setShown(false);
    }, 320);
    return () => {
      clearTimeout(show);
      clearTimeout(timer);
    };
  }, [swap, next]);

  useEffect(() => {
    if (!moving || swap) return undefined;
    const timer = setTimeout(() => setSlow(true), 500);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [moving, swap]);

  // Fetch the files of the following place while this one plays. Its world is only built when it is needed,
  // because building it early makes the place on screen stutter.
  useEffect(() => {
    const name = AFTER[now.name];
    if (!name) return undefined;
    const timer = setTimeout(() => fetchStage(name), 6000);
    return () => clearTimeout(timer);
  }, [now]);

  useEffect(() => {
    const onHash = () => {
      const place = PLACES[window.location.hash];
      if (place) go(place[0], { ...place[1], auto: true, voice: voice.current });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [go]);

  const fail = useCallback(() => onQuick(), [onQuick]);
  const move = useCallback(
    (name, props, on) => {
      voice.current = on;
      const hash = props.home ? "#home" : HASH[name];
      if (hash) window.history.replaceState(null, "", hash);
      go(name, { ...props, auto: true, voice: on });
    },
    [go],
  );
  // From the galaxy the visitor goes where they like; a planet always brings them back to the choice.
  const seen = useRef([]);
  const leaveGalaxy = (on, to) => {
    if (to === "home") return move("study", { home: true }, on);
    return move(PROJECTS[to] || "study", {}, on);
  };
  const aim = (to) => fetchStage(PROJECTS[to] || "study");
  const backToGalaxy = (on) => {
    const from = PROJECTS.indexOf(now.name);
    if (!seen.current.includes(from)) seen.current.push(from);
    move("space", { back: { from, seen: [...seen.current] } }, on);
  };

  // What happens when each stage is over.
  const over = {
    intro: (on) => move("stairs", {}, on),
    stairs: (on) => move("tour", {}, on),
    ride: (on) => move("space", {}, on),
    space: leaveGalaxy,
    ...Object.fromEntries(PROJECTS.map((name) => [name, backToGalaxy])),
  };

  const draw = ({ name, props, id }, old, ready) => {
    const shared = { onReady: ready, onFail: fail, gone: old };
    if (name === "intro") return <STAGE.intro key={id} {...shared} arriving={props.arriving || props.auto || props.home} home={props.home} onDone={over.intro} />;
    if (name === "tour")
      return <STAGE.tour key={id} {...shared} arriving={Boolean(props.auto)} arrivingVoice={props.voice} onRide={(on) => move("ride", {}, on)} />;
    const Stage = STAGE[name];
    return (
      <Stage
        key={id}
        {...shared}
        {...(name === "space" ? { back: props.back, onAim: aim, onFall: () => prepare("study") } : {})}
        {...(name === "ride" ? { onRemote: prepareGalaxy } : {})}
        {...(props.remote ? { remote: true } : {})}
        {...(props.home ? { home: true } : {})}
        arriving={Boolean(props.auto)}
        arrivingVoice={props.voice}
        onDone={over[name]}
      />
    );
  };

  const place = now.props.remote ? "remote" : now.props.home ? (now.name === "intro" ? "house" : "home") : now.name;
  const jump = (hash) => {
    const [name, props] = PLACES[hash];
    window.history.replaceState(null, "", hash);
    return go(name, { ...props, auto: true, voice: voice.current });
  };

  return (
    <div className="a-story has-map">
      {[now, next].map((s, i) =>
        s ? (
          <div key={s.id} className={`a-layer ${i ? (shown ? "in" : moving ? "wait" : "wait rest") : ""}`} inert={i ? !shown : moving}>
            <Suspense fallback={i ? null : <Waiting />}>{draw(s, i === 0 && moving, i ? arrived : undefined)}</Suspense>
          </div>
        ) : null,
      )}
      {slow && <Waiting small />}
      <StoryMap place={place} onJump={jump} onQuick={onQuick} />
    </div>
  );
}

function Waiting({ small }) {
  return (
    <p className={small ? "a-wait small" : "a-wait"} role="status">
      <i aria-hidden="true" />
      {small ? "Opening the next place…" : "Getting ready…"}
    </p>
  );
}

export default function App() {
  const [view, setView] = useState(look);
  const [first, setFirst] = useState(() => {
    const place = PLACES[window.location.hash];
    return stage(place?.[0] || "intro", place?.[1] || { arriving: true });
  });

  useEffect(() => {
    const onHash = () => {
      const seen = look();
      if (seen === "story" && view !== "story") {
        const [name, props] = PLACES[window.location.hash];
        setFirst(stage(name, props));
      }
      setView(seen);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [view]);

  const quick = useCallback(() => {
    window.location.hash = "#quick";
  }, []);
  const story = useCallback(() => {
    if (!hasWebGL()) return quick();
    window.location.hash = "#story";
    return undefined;
  }, [quick]);

  if (view === "door") return <Welcome onStory={story} onQuick={quick} early={LOAD.intro} />;
  if (view === "quick")
    return (
      <Suspense fallback={<Waiting />}>
        <QuickView onStory={story} />
      </Suspense>
    );
  if (view === "simple")
    return (
      <Suspense fallback={null}>
        <ClassicApp />
        {/* Hidden when this page is shown inside the tablet in the 3D story. */}
        {window.self === window.top && (
          <a className="open-world" href="#story">
            Open the 3D story
          </a>
        )}
      </Suspense>
    );
  return <Story key={first.id} first={first} onQuick={quick} />;
}
