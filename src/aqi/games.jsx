// The two optional games of the AQI Insight world.
/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import Arcade from "../planet/Arcade";
import { LEVELS, SIX, TABLES, levelOf, score } from "./facts";

// Made-up readings: the biggest reading is not always the worst one.
const ROUNDS = [
  { pm25: 45, pm10: 80, no2: 40, so2: 12, o3: 48, co: 1.2 },
  { pm25: 10, pm10: 48, no2: 60, so2: 20, o3: 82, co: 0.8 },
  { pm25: 30, pm10: 260, no2: 70, so2: 18, o3: 40, co: 2 },
  { pm25: 11, pm10: 40, no2: 90, so2: 30, o3: 50, co: 10 },
  { pm25: 160, pm10: 300, no2: 95, so2: 40, o3: 60, co: 5 },
];
const worst = (r) => SIX.reduce((a, b) => (score(b, r[b]) > score(a, r[a]) ? b : a));

function Trouble() {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState(null);
  const [right, setRight] = useState(0);
  const r = ROUNDS[n];

  if (!r) {
    return (
      <>
        <p className="g-tell" role="status">
          You found {right} out of {ROUNDS.length} troublemakers. {right >= 4 ? "You read the air like an expert!" : "Tricky, right? A big reading is not always the most harmful one."}
        </p>
        <div className="g-row">
          <button
            className="w-btn play"
            onClick={() => {
              setN(0);
              setRight(0);
            }}
          >
            Play again
          </button>
        </div>
      </>
    );
  }
  const bad = worst(r);
  const aqi = score(bad, r[bad]);
  return (
    <>
      <p>
        Air {n + 1} of {ROUNDS.length}. Which one makes this air bad? Careful: some gases are harmful even in small amounts.
      </p>
      <div className="g-six">
        {SIX.map((id) => {
          const s = score(id, r[id]);
          return (
            <button
              key={id}
              disabled={pick !== null}
              className={pick !== null && id === bad ? "hit" : pick === id ? "miss" : ""}
              onClick={() => {
                setPick(id);
                if (id === bad) setRight(right + 1);
              }}
            >
              <b>{TABLES[id].name}</b>
              <span>{TABLES[id].say}</span>
              <strong>{r[id]}</strong>
              {pick !== null && <em style={{ background: LEVELS[levelOf(s)].color }}>Score {s}</em>}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <>
          <p className={`g-tell ${pick === bad ? "" : "off"}`} role="status">
            {pick === bad ? "Yes! " : "Not this time. "}
            {TABLES[bad].say} has the highest score, so the AQI is <b>{aqi}</b>: {levelOf(aqi) === 2 ? "unhealthy for sensitive groups" : LEVELS[levelOf(aqi)].name.toLowerCase()}.
          </p>
          <div className="g-row">
            <button
              className="w-btn play"
              onClick={() => {
                setN(n + 1);
                setPick(null);
              }}
            >
              {n + 1 < ROUNDS.length ? "Next air" : "See my result"}
            </button>
          </div>
        </>
      )}
    </>
  );
}

// Fly to fresh air: the penguin floats up and down, dodges the smog and collects leaves that clean the air.
const TIME = 40;
function freshAir(size) {
  let left = TIME;
  let aqi = 60;
  let clock = 0;
  let hold = 0;
  let want = size.h / 2;
  let hurt = 0;
  let smogIn = 0.6;
  let leafIn = 1.2;
  let leaves = 0;
  const pen = { y: size.h / 2, v: 0 };
  const things = [];
  const px = () => Math.min(150, size.w * 0.2);
  return {
    pen,
    things,
    aim: (y) => (want = y),
    step(dt) {
      left = Math.max(0, left - dt);
      clock += dt;
      hurt = Math.max(0, hurt - dt);
      const { w, h } = size;
      const hard = 1 - left / TIME;
      if (hold) want += hold * h * 1.1 * dt;
      want = Math.max(46, Math.min(h - 40, want));
      const before = pen.y;
      pen.y += (want - pen.y) * Math.min(1, dt * 9);
      pen.v = (pen.y - before) / Math.max(dt, 0.001);
      smogIn -= dt;
      leafIn -= dt;
      if (smogIn < 0 && left > 1.5) {
        smogIn = 1.15 - hard * 0.5;
        things.push({ smog: true, x: w + 50, y: 60 + Math.random() * (h - 110), r: 24 + Math.random() * 12, s: Math.random() * 6, c: ["#8c6f5e", "#7b6b86", "#a07a52"][Math.floor(Math.random() * 3)] });
      }
      if (leafIn < 0) {
        leafIn = 1.7;
        things.push({ x: w + 30, y: 56 + Math.random() * (h - 104), r: 17, s: Math.random() * 6 });
      }
      const speed = (150 + hard * 110) * (w / 700 + 0.45);
      for (const o of things) {
        o.x -= speed * dt * (o.smog ? 1 : 0.85);
        o.y += Math.sin(clock * 2 + o.s) * 14 * dt;
        if (Math.hypot(o.x - px(), o.y - pen.y) < o.r + 21) {
          o.gone = true;
          if (o.smog) {
            aqi = Math.min(320, aqi + 45);
            hurt = 0.4;
          } else {
            aqi = Math.max(0, aqi - 18);
            leaves += 1;
          }
        } else if (o.x < -60) o.gone = true;
      }
      for (let i = things.length - 1; i >= 0; i--) if (things[i].gone) things.splice(i, 1);
    },
    point(x, y) {
      want = y;
    },
    key(k, down) {
      if (k !== "ArrowUp" && k !== "ArrowDown") return false;
      hold = down ? (k === "ArrowUp" ? -1 : 1) : 0;
      return true;
    },
    over: () => left <= 0 || aqi >= 300,
    score: () => ({ aqi: Math.round(aqi), lost: aqi >= 300, leaves }),
    draw(c) {
      const { w, h } = size;
      const m = Math.min(1, aqi / 300);
      const tone = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * m)).join()})`;
      const sky = c.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, tone([60, 160, 230], [74, 46, 56]));
      sky.addColorStop(1, tone([214, 242, 246], [178, 122, 96]));
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      for (let layer = 0; layer < 2; layer++) {
        c.fillStyle = layer ? tone([98, 150, 168], [92, 66, 66]) : tone([150, 196, 208], [130, 94, 86]);
        for (let i = 0; i < 16; i++) {
          const x = ((i * 90 - clock * (18 + layer * 26)) % 1440 + 1440) % 1440 - 90;
          const b = 40 + ((i * 37 + layer * 19) % 6) * (14 + layer * 4);
          if (x < w) c.fillRect(x, h - b, 74, b);
        }
      }
      for (const o of things) {
        c.save();
        c.translate(o.x, o.y);
        if (o.smog) {
          c.fillStyle = o.c;
          c.beginPath();
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * 6.28 + clock * 0.4;
            c.moveTo(Math.cos(a) * o.r * 0.55 + o.r * 0.55, Math.sin(a) * o.r * 0.55);
            c.arc(Math.cos(a) * o.r * 0.55, Math.sin(a) * o.r * 0.55, o.r * 0.55, 0, 7);
          }
          c.fill();
          c.fillStyle = "#fff";
          c.beginPath();
          c.arc(-8, -3, 6, 0, 7);
          c.arc(8, -3, 6, 0, 7);
          c.fill();
          c.fillStyle = "#1c1426";
          c.beginPath();
          c.arc(-10, -2, 3, 0, 7);
          c.arc(6, -2, 3, 0, 7);
          c.fill();
          c.strokeStyle = "#1c1426";
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(-15, -13);
          c.lineTo(-4, -8);
          c.moveTo(15, -13);
          c.lineTo(4, -8);
          c.stroke();
        } else {
          c.rotate(Math.sin(clock * 2 + o.s) * 0.5 - 0.5);
          c.fillStyle = "#2fbf6b";
          c.beginPath();
          c.ellipse(0, 0, 19, 10, 0, 0, 7);
          c.fill();
          c.strokeStyle = "#d9ffe6";
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(-17, 0);
          c.lineTo(17, 0);
          c.stroke();
        }
        c.restore();
      }
      // the penguin on its disc
      c.save();
      c.translate(px() + (hurt ? Math.sin(clock * 60) * 4 : 0), pen.y);
      c.rotate(Math.max(-0.35, Math.min(0.35, pen.v / 900)));
      c.fillStyle = "rgba(170,240,255,.5)";
      c.beginPath();
      c.moveTo(-14, 30);
      c.lineTo(14, 30);
      c.lineTo(0, 46 + Math.sin(clock * 30) * 5);
      c.fill();
      c.fillStyle = "#eef3fb";
      c.beginPath();
      c.ellipse(0, 28, 30, 7, 0, 0, 7);
      c.fill();
      c.fillStyle = "#27324f";
      c.beginPath();
      c.ellipse(0, 0, 21, 28, 0, 0, 7);
      c.fill();
      c.save();
      c.translate(-15, 2);
      c.rotate(0.6 + Math.sin(clock * 14) * 0.35);
      c.beginPath();
      c.ellipse(-8, 0, 15, 6, 0, 0, 7);
      c.fill();
      c.restore();
      c.fillStyle = "#fbfdff";
      c.beginPath();
      c.ellipse(6, 6, 14, 19, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.ellipse(9, -13, 11, 10, 0, 0, 7);
      c.fill();
      c.fillStyle = "#ff6f61";
      c.fillRect(-15, -5, 33, 6);
      c.fillStyle = "#ffb23e";
      c.beginPath();
      c.moveTo(18, -15);
      c.lineTo(31, -11);
      c.lineTo(18, -8);
      c.fill();
      c.fillStyle = "#141b30";
      c.beginPath();
      c.arc(12, -17, 3, 0, 7);
      c.fill();
      c.restore();
      const l = LEVELS[levelOf(aqi)];
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.font = "600 18px Poppins";
      c.fillStyle = "rgba(12,16,36,.78)";
      c.beginPath();
      c.roundRect(12, 12, 236, 40, 14);
      c.fill();
      c.fillStyle = l.color;
      c.beginPath();
      c.arc(34, 32, 9, 0, 7);
      c.fill();
      c.fillStyle = "#fff";
      c.fillText(`AQI ${Math.round(aqi)}    Time ${Math.ceil(left)}`, 54, 33);
    },
  };
}
const FreshAir = () => (
  <Arcade
    make={freshAir}
    title="Fly to fresh air"
    how="Move the penguin up and down with your finger, the mouse or the arrow keys. Dodge the smog and catch the leaves. Do not let the AQI reach 300!"
    label="Game: fly the penguin through the smog"
    result={({ aqi, lost, leaves }) =>
      lost
        ? ["Too much smog!", "The penguin needs a rest and some clean air. Try once more?"]
        : [aqi <= 50 ? "Fresh air at last!" : "You made it!", `The AQI is ${aqi} and you caught ${leaves} leaves.${aqi <= 50 ? " The penguin is dancing!" : ""}`]
    }
  />
);

export default [
  { id: "trouble", name: "Find the troublemaker", about: "Six readings, one culprit. Which one makes the air bad?", Play: Trouble },
  { id: "fly", name: "Fly to fresh air", about: "Guide the penguin through the smog and catch the leaves. 40 seconds.", Play: FreshAir },
];
