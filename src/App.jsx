// App.jsx: the entrance, then the 3D story stage by stage, or the quick one-page view.
// Every part of the story also has its own address, for example #ride or #study.
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import "./index.css";
import "./app.css";
import { SAY as AQI } from "./aqi/script";
import { SAY as DATAGUARD } from "./dataguard/script";
import { SAY as FORECAST } from "./forecast/script";
import StoryMap from "./map/StoryMap";
import { SAY as MINDSAFE } from "./mindsafe/script";
import Welcome from "./start/Welcome";

// How each stage is loaded, and which one comes after it, so that it can be made ready early.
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
const AFTER = { intro: "stairs", stairs: "tour", tour: "ride", ride: "space", space: "carbon" };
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
const STAGE = Object.fromEntries(Object.entries(LOAD).map(([name, load]) => [name, lazy(load)]));
const Flight = STAGE.space;
const ClassicApp = lazy(() => import("./ClassicApp"));
const QuickView = lazy(() => import("./start/QuickView"));

// The flights between the project planets, counted from 0 in the order of ./data.js.
const FLIGHTS = {
  forecast: { from: 0, to: 1, line: FORECAST.fly },
  aqi: { from: 1, to: 2, line: AQI.fly },
  mindsafe: { from: 2, to: 3, line: MINDSAFE.fly },
  dataguard: { from: 3, to: 4, line: DATAGUARD.fly },
  // Not a planet: the black hole pulls the ship in.
  study: { from: 4, fall: true },
};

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
// The place that comes after this one, and what it should know.
const follow = ({ name, props }) => {
  if (props.flight) return [props.to];
  const flight = { carbon: "forecast", forecast: "aqi", aqi: "mindsafe", mindsafe: "dataguard", dataguard: "study" }[name];
  return flight ? ["space", { flight: FLIGHTS[flight], to: flight }] : [AFTER[name]];
};
let count = 0;
const stage = (name, props = {}) => ({ name, props, id: ++count });

function Story({ first, onQuick }) {
  // What is on screen, and what is being prepared behind it.
  const [now, setNow] = useState(first);
  const [next, setNext] = useState(null);
  const [readyId, setReadyId] = useState(0);
  const [shown, setShown] = useState(false);
  const [slow, setSlow] = useState(false);
  const [mapOn, setMapOn] = useState(first.name !== "intro" || Boolean(first.props.home));
  const voice = useRef(true);

  // A place that was prepared in advance only has to be let go; anything else is made now.
  const go = useCallback((name, props) => {
    setShown(false);
    setNext((n) => (n?.props.hold && n.name === name && n.props.to === props.to && !props.remote && !props.home ? { ...n, props } : stage(name, props)));
  }, []);

  const nextId = next?.id;
  const arrived = useCallback(() => setReadyId(nextId), [nextId]);
  // `moving`: the visitor is on the way to the next place, not just enjoying this one.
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
      if (next.name !== "intro") setMapOn(true);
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

  // Get the following place ready while this one is still playing. Devices with little memory only fetch its files.
  const indoors = now.name !== "intro" || mapOn;
  useEffect(() => {
    if (next || !indoors) return undefined;
    const [name, props] = follow(now);
    if (!name) return undefined;
    const small = (navigator.deviceMemory || 8) < 4;
    const timer = setTimeout(
      () => {
        if (small && !now.props.flight) {
          LOAD[name]();
          HEAVY[name]?.();
        } else setNext(stage(name, { ...props, hold: true }));
      },
      now.props.flight ? 0 : 8000,
    );
    return () => clearTimeout(timer);
  }, [now, next, indoors]);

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
      const hash = HASH[props?.flight ? "" : name];
      if (hash) window.history.replaceState(null, "", hash);
      go(name, { ...props, auto: true, voice: on });
    },
    [go],
  );
  const fly = (to) => (on) => move("space", { flight: FLIGHTS[to], to }, on);

  // What happens when each stage is over.
  const over = {
    intro: (on) => move("stairs", {}, on),
    stairs: (on) => move("tour", {}, on),
    ride: (on) => move("space", {}, on),
    space: (on) => move("carbon", {}, on),
    carbon: fly("forecast"),
    forecast: fly("aqi"),
    aqi: fly("mindsafe"),
    mindsafe: fly("dataguard"),
    dataguard: fly("study"),
  };

  const draw = ({ name, props, id }, old, ready) => {
    const shared = { onReady: ready, onFail: fail, gone: old };
    if (name === "intro") return <STAGE.intro key={id} {...shared} arriving={props.arriving || props.auto || props.home} home={props.home} onHome={() => setMapOn(true)} onDone={over.intro} />;
    if (name === "tour")
      return <STAGE.tour key={id} {...shared} arriving={Boolean(props.auto)} arrivingVoice={props.voice} onRide={(on) => move("ride", {}, on)} />;
    const Stage = props.flight ? Flight : STAGE[name];
    return (
      <Stage
        key={id}
        {...shared}
        {...(props.flight ? { flight: props.flight } : {})}
        {...(props.remote ? { remote: true } : {})}
        {...(props.home ? { home: true } : {})}
        arriving={Boolean(props.auto)}
        arrivingVoice={props.voice}
        onDone={props.flight ? (on) => move(props.to, {}, on) : over[name]}
      />
    );
  };

  const place = now.props.flight ? "space" : now.props.remote ? "remote" : now.props.home ? (now.name === "intro" ? "house" : "home") : now.name;
  const jump = (hash) => {
    const [name, props] = PLACES[hash];
    window.history.replaceState(null, "", hash);
    return go(name, { ...props, auto: true, voice: voice.current });
  };

  return (
    <div className={mapOn ? "a-story has-map" : "a-story"}>
      {[now, next].map((s, i) =>
        s ? (
          <div key={s.id} className={`a-layer ${i ? (shown ? "in" : moving ? "wait" : "wait rest") : ""}`} inert={i ? !shown : moving}>
            <Suspense fallback={i ? null : <Waiting />}>{draw(s, i === 0 && moving, i ? arrived : undefined)}</Suspense>
          </div>
        ) : null,
      )}
      {slow && <Waiting small />}
      {mapOn && <StoryMap place={place} onJump={jump} onQuick={onQuick} />}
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
