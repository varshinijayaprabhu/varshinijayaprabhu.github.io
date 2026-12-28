// Welcome.jsx: the entrance. A visitor chooses between the 3D story and a quick view on one page.
import { useState } from "react";
import "./start.css";

const FLIES = Array.from({ length: 14 }, (_, i) => ({ left: `${(i * 37 + 9) % 96}%`, top: `${20 + ((i * 53) % 62)}%`, animationDelay: `${-(i * 1.3)}s` }));

export default function Welcome({ onStory, onQuick, early }) {
  const [picked, setPicked] = useState("");
  const pick = (side, then) => () => {
    if (picked) return;
    setPicked(side);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(then, calm ? 0 : 520);
  };
  return (
    <main className={`d-root ${picked}`}>
      <header>
        <div>
          <h1>
            Hello, I’m <strong>Varshini J</strong>
          </h1>
          <p>How would you like to meet me?</p>
        </div>
      </header>
      <button className="d-side story" onClick={pick("story", onStory)} onPointerEnter={early} onFocus={early}>
        <span className="d-flies" aria-hidden="true">
          {FLIES.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </span>
        <span className="d-text">
          <b>Live my story</b>
          <span>You are lost in a dark forest, and a phone is ringing. Get rescued, visit my home, and travel through my world in 3D, with sound.</span>
          <em>Enter the forest</em>
        </span>
      </button>
      <button className="d-side quick" onClick={pick("quick", onQuick)}>
        <svg className="d-lines" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 236 66 204l52 18 70-66 62 26 74-92 76-34" />
          <path d="M0 270 80 250l70 8 84-40 70 6 96-50" />
        </svg>
        <span className="d-text">
          <b>Just the facts</b>
          <span>My professional summary, skills, internships and projects on one clear page. Made for a two-minute read.</span>
          <em>Open the quick view</em>
        </span>
      </button>
    </main>
  );
}
