// The two optional games of the DataGuard world.
/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import Arcade from "../planet/Arcade";

const TAU = Math.PI * 2;
const HUES = ["#5ff0d0", "#7fd4ff", "#ffd968", "#ff9fd0", "#b9a4ff"];

// Guard the river: tap the messy gems before they reach the treasure, and leave the clean ones alone.
const TIME = 40;
function river(size) {
  let left = TIME;
  let trust = 1;
  let clock = 0;
  let next = 0.5;
  let fixed = 0;
  let clean = 0;
  let count = 0;
  const all = [];
  const bits = [];
  const gate = () => size.w - Math.min(96, size.w * 0.2);
  const lane = (n) => size.h * (0.36 + n * 0.19);
  const hit = (m) => {
    if (m.done) return;
    if (m.bad) {
      m.bad = false;
      m.done = true;
      fixed += 1;
      trust = Math.min(1, trust + 0.02);
    } else {
      m.done = true;
      m.sad = 0.6;
      trust = Math.max(0, trust - 0.07);
    }
    for (let i = 0; i < 9; i++) bits.push({ x: m.x, y: m.y, u: (Math.random() - 0.5) * 180, v: (Math.random() - 0.7) * 180, t: 0 });
  };
  return {
    all,
    hit,
    step(dt) {
      left = Math.max(0, left - dt);
      clock += dt;
      const hard = 1 - left / TIME;
      next -= dt;
      if (next < 0 && left > 1.5) {
        next = 1.05 - hard * 0.5;
        count += 1;
        all.push({ bad: count % 5 < 2 || Math.random() < 0.15, x: -30, n: Math.floor(Math.random() * 3), v: (gate() + 30) / (4.4 - hard * 1.7), c: count % 5, sad: 0 });
      }
      for (const m of all) {
        m.x += m.v * dt;
        m.y = lane(m.n) + Math.sin(clock * 2.4 + m.c) * 6;
        m.sad = Math.max(0, m.sad - dt);
        if (m.x >= gate()) {
          m.gone = true;
          if (m.bad) trust = Math.max(0, trust - 0.16);
          else clean += 1;
        }
      }
      for (const b of bits) {
        b.t += dt;
        b.x += b.u * dt;
        b.y += b.v * dt;
        b.v += 180 * dt;
      }
      for (const list of [all, bits]) for (let i = list.length - 1; i >= 0; i--) if (list[i].gone || list[i].t > 1) list.splice(i, 1);
    },
    point(x, y, press) {
      if (!press) return;
      const near = all.filter((m) => !m.done && Math.hypot(m.x - x, m.y - y) < 42).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
      if (near) hit(near);
    },
    // With the keyboard, the space bar repairs the messy gem that is closest to the treasure.
    key(k, down) {
      if (k !== " " && k !== "Enter") return false;
      const last = all.filter((m) => m.bad && m.x > gate() * 0.45).sort((a, b) => b.x - a.x)[0];
      if (down && last) hit(last);
      return true;
    },
    over: () => left <= 0 || trust <= 0,
    score: () => ({ lost: trust <= 0, fixed, clean, trust: Math.round(trust * 100) }),
    draw(c) {
      const { w, h } = size;
      const sky = c.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#0b4a5e");
      sky.addColorStop(1, "#2fa198");
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) {
        const x = ((i + 0.5) / 9) * w;
        const t = 40 + ((i * 37) % 50);
        c.fillStyle = ["#1f7c86", "#2b8f92"][i % 2];
        c.beginPath();
        c.moveTo(x - 34, h * 0.27);
        c.lineTo(x - 18, h * 0.27 - t);
        c.lineTo(x, h * 0.27 - t - 20);
        c.lineTo(x + 18, h * 0.27 - t);
        c.lineTo(x + 34, h * 0.27);
        c.fill();
      }
      c.fillStyle = "#17bfb2";
      c.fillRect(0, h * 0.26, w, h * 0.58);
      c.strokeStyle = "rgba(255,255,255,.28)";
      c.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        const x = ((i * 97 + clock * 90) % (w + 80)) - 60;
        const y = h * (0.3 + ((i * 29) % 50) / 100);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 34, y);
        c.stroke();
      }
      // the treasure chest
      const g = gate();
      c.fillStyle = "#e9c987";
      c.fillRect(g, h * 0.26, w - g, h * 0.58);
      const s = Math.min(1, (w - g) / 96);
      c.save();
      c.translate((g + w) / 2, h * 0.56);
      c.scale(s, s);
      c.fillStyle = "#8a5236";
      c.beginPath();
      c.roundRect(-38, -8, 76, 46, 8);
      c.fill();
      c.beginPath();
      c.ellipse(0, -30, 38, 20, 0, Math.PI, TAU);
      c.fill();
      for (let i = 0; i < 7; i++) {
        c.fillStyle = HUES[i % 5];
        c.beginPath();
        c.arc(-27 + i * 9, -12 - (i % 2) * 7, 8, 0, TAU);
        c.fill();
      }
      c.fillStyle = "#ffd057";
      c.fillRect(-7, -2, 14, 18);
      c.restore();
      for (const m of all) {
        c.save();
        c.translate(m.x, m.y);
        c.rotate(Math.sin(clock * 2 + m.c) * 0.16 + (m.sad ? Math.sin(clock * 40) * 0.12 : 0));
        c.beginPath();
        if (m.bad) {
          for (let i = 0; i < 9; i++) {
            const a = (i / 9) * TAU;
            const r = 15 + ((i * 7 + m.c * 3) % 5) * 2.2;
            c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          c.closePath();
          c.fillStyle = "#5a4a4e";
          c.fill();
          c.lineWidth = 3;
          c.strokeStyle = "#ff9a7a";
          c.beginPath();
          c.moveTo(-9, -10);
          c.lineTo(1, -2);
          c.lineTo(-4, 5);
          c.lineTo(7, 12);
          c.stroke();
        } else {
          c.moveTo(-13, -13);
          c.lineTo(13, -13);
          c.lineTo(22, -2);
          c.lineTo(0, 23);
          c.lineTo(-22, -2);
          c.closePath();
          c.fillStyle = HUES[m.c];
          c.fill();
          c.lineWidth = 2;
          c.strokeStyle = "rgba(255,255,255,.85)";
          c.moveTo(-22, -2);
          c.lineTo(22, -2);
          c.stroke();
        }
        c.restore();
      }
      for (const b of bits) {
        c.globalAlpha = Math.max(0, 1 - b.t);
        c.fillStyle = "#ffe99a";
        c.beginPath();
        c.arc(b.x, b.y, 4, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.font = "600 18px Poppins";
      c.fillStyle = "rgba(4,34,46,.82)";
      c.beginPath();
      c.roundRect(12, 12, 262, 40, 14);
      c.fill();
      c.fillStyle = "#fff";
      c.fillText(`Trust ${Math.round(trust * 100)}%    Time ${Math.ceil(left)}`, 28, 33);
    },
  };
}
const River = () => (
  <Arcade
    make={river}
    title="Guard the river"
    how="Tap the dark, cracked gems to repair them before they reach the treasure chest. Leave the shiny ones alone! With a keyboard, press the space bar."
    label="Game: repair the cracked gems before they reach the treasure chest"
    result={({ lost, fixed, clean, trust }) =>
      lost
        ? ["Too much messy data!", "The trust is gone, but even a dragon can try again."]
        : ["The treasure is safe!", `You repaired ${fixed} gems, and ${clean} clean ones reached the chest. Trust: ${trust}%.`]
    }
  />
);

// What is wrong here? Rows and answers follow a real run of the project's code.
const KINDS = ["Something is missing", "It is a copy", "It breaks a rule", "Strange value"];
const ASK = [
  { head: ["Name", "City"], rows: [["Meena", "Delhi"], ["John", "N/A"], ["Sara", "Delhi"]], bad: [1], is: 0, why: "“N/A” is not a city, so it counts as missing. DataGuard fills it with the most common city: here, Delhi." },
  { head: ["Order", "Email"], rows: [["A07", "divya@mail.com"], ["A07", "divya@mail.com"], ["A09", "arun@mail.com"]], bad: [0, 1], is: 1, why: "The same row came twice. DataGuard puts copies on the separate shelf, with the note “Duplicate of row”." },
  { head: ["Name", "Status"], rows: [["Asha", "active"], ["Meena", "inactive"], ["Sara", "activ"]], bad: [2], is: 2, why: "A status must be one from the list, and “activ” is not on it. DataGuard finds the closest one and writes “active”." },
  { head: ["Order", "Amount"], rows: [["A03", "45"], ["A06", "9000"], ["A11", "39"]], bad: [1], is: 3, why: "9000 is far away from all the others. It could be true, so DataGuard does not change it. It goes to the shelf, for a person to check." },
  { head: ["Order", "Amount"], rows: [["A07", "43"], ["A09", ""], ["A10", "46"]], bad: [1], is: 0, why: "The amount is empty. DataGuard fills it with a typical value from the same column: here, 43." },
];
function Quiz() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState(null);
  const [right, setRight] = useState(0);
  const q = ASK[at];
  if (!q)
    return (
      <>
        <p className="g-tell" role="status">
          You found {right} out of {ASK.length}. {right > 3 ? "The dragon would hire you!" : "Messy data hides well, that is why it needs a guard."}
        </p>
        <div className="g-row">
          <button
            className="w-btn play"
            onClick={() => {
              setAt(0);
              setPick(null);
              setRight(0);
            }}
          >
            Play again
          </button>
        </div>
      </>
    );
  return (
    <>
      <p>
        <b>
          {at + 1} of {ASK.length}. What is wrong with this data?
        </b>
      </p>
      <table className="g-table">
        <thead>
          <tr>
            {q.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {q.rows.map((r, i) => (
            <tr key={i} className={pick !== null && q.bad.includes(i) ? "bad" : ""}>
              {r.map((v, j) => (
                <td key={j}>{v || <i>empty</i>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="g-six">
        {KINDS.map((k, i) => (
          <button
            key={k}
            disabled={pick !== null}
            className={pick === null ? "" : i === q.is ? "hit" : i === pick ? "miss" : ""}
            onClick={() => {
              setPick(i);
              if (i === q.is) setRight((n) => n + 1);
            }}
          >
            <b>{k}</b>
          </button>
        ))}
      </div>
      {pick !== null && (
        <>
          <p className={`g-tell ${pick === q.is ? "" : "off"}`} role="status">
            <b>{pick === q.is ? "Yes!" : `It was: ${KINDS[q.is].toLowerCase()}.`}</b> {q.why}
          </p>
          <div className="g-row">
            <button
              className="w-btn play"
              onClick={() => {
                setPick(null);
                setAt(at + 1);
              }}
            >
              {at < ASK.length - 1 ? "Next one" : "See my result"}
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default [
  { id: "river", name: "Guard the river", about: "Repair the cracked gems before they reach the treasure. 40 seconds.", Play: River },
  { id: "quiz", name: "What is wrong here?", about: "Five small tables, one problem in each. Can you see it?", Play: Quiz },
];
