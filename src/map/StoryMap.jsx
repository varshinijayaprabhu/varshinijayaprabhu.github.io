// StoryMap.jsx: the map of the whole story. It introduces itself when the 3D begins, and opens from every place.
import { useEffect, useRef, useState } from "react";
import "./map.css";

// Small drawings for the places that are not planets.
const ART = {
  house: <path d="M4 22 24 7l20 15v3h-4v15H29V29H19v11H8V25H4z" />,
  stairs: <path d="M5 41v-8h9v-8h9v-8h9V9h11v32zM8 12h12v3H8z" />,
  room: <path d="M7 7h34v4H7zM12 11h3v14h-3zm21 0h3v14h-3zM9 25h30v7H9zm3 7h4v8h-4zm20 0h4v8h-4z" />,
  ride: <path d="M28 9h8v4h-4l4 14a8 8 0 1 1-4 1l-1-3-6 7H18a7 7 0 1 1-7-6c0-6 3-9 8-9h6l3 1zM11 30a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm25 1a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
  remote: <path d="M17 5h14a3 3 0 0 1 3 3v32a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm7 13a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fillRule="evenodd" />,
  galaxy: <path d="M24 15c10 0 21 4 21 9s-11 9-21 9S3 29 3 24s11-9 21-9zm0 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fillRule="evenodd" />,
  study: <path d="M12 4h24v40H12zm4 4v32h16V8zm12 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z" fillRule="evenodd" />,
  gift: <path d="M6 16h36v8H6zm3 10h13v16H9zm17 0h13v16H26zM15 6c4 0 7 3 9 8 2-5 5-8 9-8 5 0 5 8-1 8H16c-6 0-6-8-1-8z" />,
};

const ZONES = [
  {
    id: "home",
    name: "Her home",
    places: [
      ["house", "#house", "The visitors' seat", "house"],
      ["stairs", "#stairs", "Certificate stairs", "stairs"],
      ["tour", "#world", "Her room", "room"],
    ],
  },
  {
    id: "road",
    name: "Out on the road",
    places: [
      ["ride", "#ride", "Gesix and Bandhan", "ride"],
      ["remote", "#remote", "The strange remote", "remote"],
    ],
  },
  {
    id: "sky",
    name: "The project galaxy",
    places: [
      ["space", "#galaxy", "The galaxy", "galaxy"],
      ["carbon", "#carbon", "Carbon Pulse"],
      ["forecast", "#forecast", "ForecastIQ"],
      ["aqi", "#aqi", "AQI Insight"],
      ["mindsafe", "#mindsafe", "MindSafe"],
      ["dataguard", "#dataguard", "DataGuard"],
    ],
  },
  {
    id: "study",
    name: "Where she studied",
    places: [
      ["study", "#study", "Ujjval, Krupanidhi, CMRIT", "study"],
      ["home", "#home", "Goodbye and a gift", "gift"],
    ],
  },
];

export default function StoryMap({ place, onJump, onQuick }) {
  const box = useRef(null);
  // A short hello from the map, the first time only.
  const [hello, setHello] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setHello(false), 12000);
    return () => clearTimeout(timer);
  }, []);
  const open = () => {
    setHello(false);
    box.current.showModal();
  };
  const leave = (then) => () => {
    box.current.close();
    then();
  };
  return (
    <>
      <button className="m-open" onClick={open} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3 6 6-2.5 6 2.5 6-2.5v14.500l-6 2.5-6-2.5-6 2.5zM9 3.500V18M15 6v14.500" />
        </svg>
        Map
      </button>
      {hello && (
        <div className="m-hello">
          <p role="status">This is your map. Use it any time to go straight to her certificates, work, projects or education.</p>
          <button onClick={() => setHello(false)}>Got it</button>
        </div>
      )}
      <dialog className="m-map" ref={box} aria-labelledby="m-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="m-in">
          <header>
            <h2 id="m-title">Where to next?</h2>
            <button className="m-close" onClick={() => box.current.close()}>
              Close
            </button>
          </header>
          <div className="m-zones">
            {ZONES.map((z) => (
              <section key={z.id} className={`m-zone ${z.id}`} aria-labelledby={`m-${z.id}`}>
                <h3 id={`m-${z.id}`}>{z.name}</h3>
                <ol>
                  {z.places.map(([id, hash, name, art]) => (
                    <li key={id}>
                      <button aria-current={place === id ? "location" : undefined} onClick={leave(() => onJump(hash))}>
                        <span className={`m-dot ${art ? "" : `planet ${id}`}`}>{art && <svg viewBox="0 0 48 48" aria-hidden="true">{ART[art]}</svg>}</span>
                        <b>{name}</b>
                        {place === id && <small>You are here</small>}
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <footer>
            <span>In a hurry?</span>
            <button className="m-quick" onClick={leave(onQuick)}>
              See everything on one page
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
