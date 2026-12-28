// The two optional games of the ForecastIQ world.
/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import Arcade from "../planet/Arcade";
import { DAYS } from "./facts";

const ROUNDS = ["goa", "belgaum", "jaisalmer", "dharwad", "nandi", "haveri"].map((id) => DAYS[id]);
const word = (rain) => (rain ? "rain" : "no rain");
const day = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Rain or no rain: the visitor against Extra Trees, on real days.
function Beat() {
  const [n, setN] = useState(0);
  const [said, setSaid] = useState(null);
  const [me, setMe] = useState(0);
  const [it, setIt] = useState(0);
  const d = ROUNDS[n];

  if (!d) {
    return (
      <>
        <p className="g-tell" role="status">
          You: {me} out of {ROUNDS.length}. ForecastIQ: {it} out of {ROUNDS.length}.{" "}
          {me > it ? "You beat the forecast!" : me === it ? "It is a draw. You read the sky like a machine!" : "ForecastIQ wins this time. Even it can be wrong, as you saw."}
        </p>
        <div className="g-row">
          <button
            className="w-btn play"
            onClick={() => {
              setN(0);
              setMe(0);
              setIt(0);
              setSaid(null);
            }}
          >
            Play again
          </button>
        </div>
      </>
    );
  }
  const answer = (rain) => {
    setSaid(rain);
    if (rain === d.realRain) setMe(me + 1);
    if (d.rain === d.realRain) setIt(it + 1);
  };
  return (
    <>
      <p>
        Day {n + 1} of {ROUNDS.length}: <b>{d.name}</b>, {day(d.date)}. Did it rain?
      </p>
      <div className="g-facts">
        <div>
          <small>Cloud</small>
          <b>{d.cloud}%</b>
        </div>
        <div>
          <small>Humidity</small>
          <b>{d.humidity}%</b>
        </div>
        <div>
          <small>Wind</small>
          <b>{d.wind} km/h</b>
        </div>
        <div>
          <small>Feels like</small>
          <b>{d.feels}°C</b>
        </div>
      </div>
      {said === null ? (
        <div className="g-row">
          <button className="w-btn" onClick={() => answer(1)}>
            It rained
          </button>
          <button className="w-btn soft" onClick={() => answer(0)}>
            No rain
          </button>
        </div>
      ) : (
        <>
          <p className={`g-tell ${said === d.realRain ? "" : "off"}`} role="status">
            The record says <b>{d.realRain ? `rain, ${d.realMm} mm` : "no rain"}</b>. You said {word(said)}, and ForecastIQ said {word(d.rain)}.{" "}
            {said === d.realRain ? (d.rain === d.realRain ? "Both right!" : "You beat the machine!") : d.rain === d.realRain ? "The machine wins this one." : "It surprised you both!"}
          </p>
          <div className="g-row">
            <button
              className="w-btn play"
              onClick={() => {
                setN(n + 1);
                setSaid(null);
              }}
            >
              {n + 1 < ROUNDS.length ? "Next day" : "See the result"}
            </button>
          </div>
        </>
      )}
    </>
  );
}

// Keep the puppy dry: move the umbrella while the puppy trots about in the rain.
const TIME = 40;
function dryPuppy(size) {
  let left = TIME;
  let wet = 0;
  let clock = 0;
  let hold = 0;
  let um = size.w / 2;
  let want = um;
  let storm = 0;
  const pup = { x: size.w / 2, to: size.w * 0.7, face: 1, rest: 0, shake: 0 };
  const drops = [];
  const reach = () => Math.max(74, Math.min(104, size.w * 0.17));
  return {
    pup,
    aim: (x) => (want = x),
    step(dt) {
      left = Math.max(0, left - dt);
      clock += dt;
      const { w, h } = size;
      const hard = 1 - left / TIME;
      if (hold) want = Math.max(20, Math.min(w - 20, want + hold * w * 0.95 * dt));
      um += (want - um) * Math.min(1, dt * 14);
      pup.rest -= dt;
      pup.shake = Math.max(0, pup.shake - dt);
      if (pup.rest < 0) {
        const step = Math.sign(pup.to - pup.x) * Math.min(w, 520) * (0.12 + hard * 0.13) * dt;
        if (Math.abs(pup.to - pup.x) <= Math.abs(step) + 1) {
          pup.to = w * (0.1 + Math.random() * 0.8);
          pup.rest = Math.random() * (0.9 - hard * 0.6);
        } else {
          pup.x += step;
          pup.face = Math.sign(step);
        }
      }
      storm += dt * (46 + hard * 60) * (w / 700 + 0.35);
      while (storm > 1) {
        storm -= 1;
        drops.push({ x: Math.random() * w, y: -20, v: h * (1.05 + Math.random() * 0.4) });
      }
      const top = h * 0.56;
      const r = reach();
      for (const d of drops) {
        const was = d.y;
        d.y += d.v * dt;
        const over = Math.abs(d.x - um);
        const edge = top + (over / r) ** 2 * r * 0.42;
        if (over < r && was <= edge && d.y >= edge) d.gone = true;
        else if (Math.abs(d.x - pup.x) < 22 && d.y > h - 88) {
          d.gone = true;
          wet = Math.min(1, wet + 0.011);
          pup.shake = 0.25;
        } else if (d.y > h - 30) d.gone = true;
      }
      for (let i = drops.length - 1; i >= 0; i--) if (drops[i].gone) drops.splice(i, 1);
    },
    point(x) {
      want = x;
    },
    key(k, down) {
      if (k !== "ArrowLeft" && k !== "ArrowRight") return false;
      hold = down ? (k === "ArrowLeft" ? -1 : 1) : 0;
      return true;
    },
    over: () => left <= 0 || wet >= 1,
    score: () => ({ dry: Math.round((1 - wet) * 100), soaked: wet >= 1 }),
    draw(c) {
      const { w, h } = size;
      const sky = c.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#33446b");
      sky.addColorStop(1, "#8fa6c6");
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#dfe8f5";
      for (let i = 0; i < 7; i++) {
        const x = (((i * 0.19 + clock * 0.012) % 1.2) - 0.1) * w;
        c.beginPath();
        c.arc(x, 24 + (i % 3) * 12, 32, 0, 7);
        c.arc(x + 34, 30 + (i % 2) * 10, 26, 0, 7);
        c.fill();
      }
      c.fillStyle = "#5fa765";
      c.fillRect(0, h - 34, w, 34);
      c.fillStyle = "#bfe0ff";
      for (let i = 0; i < 4; i++) {
        c.beginPath();
        c.ellipse(((i + 0.5) / 4) * w, h - 14, w * 0.06, 5, 0, 0, 7);
        c.fill();
      }
      // the brown and white puppy
      const trot = pup.rest < 0 ? Math.sin(clock * 16) : 0;
      c.save();
      c.translate(pup.x + (pup.shake ? Math.sin(clock * 70) * 3 : 0), h - 34 - Math.abs(trot) * 3);
      c.scale(pup.face, 1);
      c.fillStyle = "#8a5632";
      c.beginPath();
      c.ellipse(-33, -34 + Math.sin(clock * 14) * 5, 13, 5, -0.7, 0, 7);
      c.fill();
      c.fillStyle = "#fffaf0";
      for (const [x, p] of [[-18, 1], [-8, -1], [12, -1], [20, 1]]) c.fillRect(x - 4 + trot * 4 * p, -14, 8, 14);
      c.beginPath();
      c.ellipse(0, -24, 30, 16, 0, 0, 7);
      c.fill();
      c.fillStyle = "#a9683c";
      c.beginPath();
      c.ellipse(-8, -30, 17, 10, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(26, -44, 18, 0, 7);
      c.fill();
      c.fillStyle = "#fffaf0";
      c.beginPath();
      c.ellipse(34, -38, 11, 9, 0, 0, 7);
      c.fill();
      c.fillStyle = "#6b3f22";
      c.beginPath();
      c.ellipse(14, -46, 7, 14, 0.25, 0, 7);
      c.fill();
      c.fillStyle = "#1a100c";
      c.beginPath();
      c.arc(43, -42, 3.6, 0, 7);
      c.arc(30, -48, 2.9, 0, 7);
      c.fill();
      if (wet < 0.6) {
        c.fillStyle = "#f2788a";
        c.beginPath();
        c.ellipse(36, -28, 4, 6, 0, 0, 7);
        c.fill();
      }
      c.restore();
      c.strokeStyle = "rgba(214,234,255,.85)";
      c.lineWidth = 2;
      c.beginPath();
      for (const d of drops) {
        c.moveTo(d.x, d.y);
        c.lineTo(d.x, d.y - 14);
      }
      c.stroke();
      const top = h * 0.56;
      const r = reach();
      c.strokeStyle = "#5b3a24";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(um, top);
      c.lineTo(um, h - 96);
      c.stroke();
      c.fillStyle = "#e8414f";
      c.beginPath();
      c.moveTo(um - r, top + r * 0.42);
      c.quadraticCurveTo(um, top - r * 0.5, um + r, top + r * 0.42);
      for (let i = 3; i >= 0; i--) c.quadraticCurveTo(um - r + (i + 0.5) * r * 0.5, top + r * 0.24, um - r + i * r * 0.5, top + r * 0.42);
      c.fill();
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.font = "600 18px Poppins";
      c.fillStyle = "rgba(12,16,36,.72)";
      c.beginPath();
      c.roundRect(12, 12, 290, 40, 14);
      c.fill();
      c.fillStyle = "#fff";
      c.fillText(`Dry ${Math.round((1 - wet) * 100)}%    Time ${Math.ceil(left)}`, 28, 33);
      c.fillStyle = "rgba(255,255,255,.3)";
      c.fillRect(196, 28, 92, 9);
      c.fillStyle = wet < 0.5 ? "#7dffb0" : "#ffb02e";
      c.fillRect(196, 28, 92 * (1 - wet), 9);
    },
  };
}
const DryPuppy = () => (
  <Arcade
    make={dryPuppy}
    title="Keep the puppy dry"
    how="Nobody checked the forecast! Move the umbrella with your finger, the mouse or the arrow keys, and follow the puppy."
    label="Game: move the umbrella over the puppy"
    result={({ dry, soaked }) =>
      soaked
        ? ["One very wet puppy!", "The storm was too quick this time. A forecast would have helped. Try once more?"]
        : [dry > 80 ? "One happy, dry puppy!" : "The rain is over!", `The puppy stayed ${dry}% dry.${dry > 80 ? " Good job!" : " Next time, check ForecastIQ first!"}`]
    }
  />
);

export default [
  { id: "beat", name: "Beat the forecast", about: "Six real days in India. Rain or no rain? You against ForecastIQ.", Play: Beat },
  { id: "puppy", name: "Keep the puppy dry", about: "Follow the puppy with your umbrella in the storm. 40 seconds.", Play: DryPuppy },
];
