// The two optional games of the Carbon Pulse world.
/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import Arcade from "../planet/Arcade";
import { VEHICLES } from "./facts";

const ROUNDS = ["hybrid", "suv", "sports", "compact", "luxury"].map((id) => VEHICLES[id]);

// Guess the number: the visitor against the random forest, with real vehicles.
function Guess() {
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState(200);
  const [shown, setShown] = useState(false);
  const [off, setOff] = useState(0);
  const [wins, setWins] = useState(0);
  const v = ROUNDS[n];

  if (!v) {
    const mean = Math.round(off / ROUNDS.length);
    return (
      <>
        <p className="g-tell" role="status">
          You were {mean} grams away on average, and beat or matched the machine {wins} out of {ROUNDS.length} times.{" "}
          {mean < 40 ? "You have a great eye for engines!" : "It is not easy to guess, and that is why the model helps."}
        </p>
        <div className="g-row">
          <button
            className="w-btn play"
            onClick={() => {
              setN(0);
              setOff(0);
              setWins(0);
            }}
          >
            Play again
          </button>
        </div>
      </>
    );
  }
  const mine = Math.abs(guess - v.real);
  const its = Math.abs(v.co2 - v.real);
  return (
    <>
      <p>
        Vehicle {n + 1} of {ROUNDS.length}: <b>{v.name}</b>. How many grams of CO₂ does it give out for every kilometre?
      </p>
      <div className="g-facts">
        <div>
          <small>City fuel</small>
          <b>{v.city} L/100 km</b>
        </div>
        <div>
          <small>Highway fuel</small>
          <b>{v.highway} L/100 km</b>
        </div>
        <div>
          <small>Engine size</small>
          <b>{v.engine} L</b>
        </div>
      </div>
      <label className="g-slide">
        Your guess
        <output>{guess} g/km</output>
        <input type="range" min="60" max="450" value={guess} disabled={shown} onChange={(e) => setGuess(+e.target.value)} />
      </label>
      {shown && (
        <p className={`g-tell ${mine > 40 ? "off" : ""}`} role="status">
          The real value is <b>{v.real}</b>. You said {guess}, and the random forest said {v.co2}.{" "}
          {mine <= its ? "You did as well as the machine!" : mine <= 40 ? "Very close!" : "The machine wins this one."}
        </p>
      )}
      <div className="g-row">
        {shown ? (
          <button
            className="w-btn play"
            onClick={() => {
              setN(n + 1);
              setGuess(200);
              setShown(false);
            }}
          >
            {n + 1 < ROUNDS.length ? "Next vehicle" : "See my result"}
          </button>
        ) : (
          <button
            className="w-btn play"
            onClick={() => {
              setShown(true);
              setOff(off + mine);
              if (mine <= its) setWins(wins + 1);
            }}
          >
            Check my guess
          </button>
        )}
      </div>
    </>
  );
}

// Clear the air: catch the CO₂ from the traffic before it reaches the sky; every catch grows a leaf.
const TIME = 40;
const KINDS = [
  ["#2fd3c0", 1, 4.4],
  ["#ff9f43", 1.15, 2.4],
  ["#e2483d", 1.35, 1.35],
];
function clearAir(size) {
  let left = TIME;
  let smog = 0;
  let caught = 0;
  let turn = 0;
  const gas = [];
  const leaves = [];
  const cars = KINDS.map(([color, big, every], i) => ({ color, big, every, x: i * 0.36, wait: i * 0.4, speed: 0.07 + i * 0.022 }));
  const pop = (b) => {
    b.gone = true;
    caught += 1;
    leaves.push({ x: b.x, y: b.y, t: 0, s: Math.random() * 6 });
  };
  return {
    gas,
    step(dt) {
      left = Math.max(0, left - dt);
      turn += dt;
      const { w, h } = size;
      for (const c of cars) {
        c.x = (c.x + c.speed * dt) % 1.15;
        c.wait -= dt;
        if (c.wait < 0 && c.x < 1 && left > 2) {
          c.wait = c.every * (0.75 + 0.35 * (left / TIME));
          gas.push({ x: Math.max(26, Math.min(w - 26, c.x * w - 46 * c.big)), y: h - 62, v: 42 + Math.random() * 26, s: Math.random() * 6 });
        }
      }
      for (const b of gas) {
        b.y -= b.v * dt * (h / 420);
        b.x += Math.sin(turn * 1.6 + b.s) * 14 * dt;
        if (b.y < 26 && !b.gone) {
          b.gone = true;
          smog = Math.min(1, smog + 0.09);
        }
      }
      for (const l of leaves) l.t += dt;
      for (let i = gas.length - 1; i >= 0; i--) if (gas[i].gone) gas.splice(i, 1);
      while (leaves.length && leaves[0].t > 1.6) leaves.shift();
    },
    point(x, y, down) {
      if (!down) return;
      const near = gas.filter((b) => Math.hypot(b.x - x, b.y - y) < 42).sort((a, b) => a.y - b.y)[0];
      if (near) pop(near);
    },
    // The space bar catches the highest one, so the keyboard works too.
    key(k, down) {
      if (!down || k.startsWith("Arrow")) return false;
      const top = gas.filter((b) => b.y < size.h * 0.6).sort((a, b) => a.y - b.y)[0];
      if (top) pop(top);
      return true;
    },
    over: () => left <= 0 || smog >= 1,
    score: () => ({ caught, clean: smog < 1, smog }),
    draw(c) {
      const { w, h } = size;
      const sky = c.createLinearGradient(0, 0, 0, h);
      const mix = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * smog)).join()})`;
      sky.addColorStop(0, mix([52, 140, 205], [92, 58, 52]));
      sky.addColorStop(1, mix([176, 232, 226], [226, 150, 96]));
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      c.fillStyle = `rgba(70,46,44,${0.12 + smog * 0.6})`;
      c.fillRect(0, 0, w, 20);
      c.fillStyle = "#24314f";
      for (let i = 0; i < 16; i++) {
        const b = 34 + ((i * 37) % 5) * 20;
        c.fillRect((i / 16) * w, h - 58 - b, w / 16 - 5, b);
      }
      c.fillStyle = "#171b2e";
      c.fillRect(0, h - 58, w, 58);
      c.fillStyle = "#ffd166";
      for (let i = 0; i < 12; i++) c.fillRect((i / 12) * w + 6, h - 14, w / 26, 4);
      for (const v of cars) {
        const x = v.x * w;
        const s = v.big;
        c.fillStyle = v.color;
        c.beginPath();
        c.roundRect(x - 38 * s, h - 46 - 8 * s, 76 * s, 24 * s, 8);
        c.roundRect(x - 20 * s, h - 46 - 24 * s, 42 * s, 22 * s, 8);
        c.fill();
        c.fillStyle = "#0c1020";
        for (const q of [-22, 22]) {
          c.beginPath();
          c.arc(x + q * s, h - 30 + 4 * s, 8.5 * s, 0, 7);
          c.fill();
        }
      }
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (const b of gas) {
        c.beginPath();
        c.arc(b.x, b.y, 25, 0, 7);
        c.fillStyle = "rgba(48,28,34,.82)";
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = "#ff8f6b";
        c.stroke();
        c.fillStyle = "#fff";
        c.font = "600 16px Poppins";
        c.fillText("CO₂", b.x, b.y + 1);
      }
      for (const l of leaves) {
        c.save();
        c.globalAlpha = 1 - l.t / 1.6;
        c.translate(l.x + Math.sin(l.t * 4 + l.s) * 16, l.y + l.t * 40);
        c.rotate(l.t * 2 + l.s);
        c.fillStyle = "#35c26e";
        c.beginPath();
        c.ellipse(0, 0, 17, 8, 0, 0, 7);
        c.fill();
        c.restore();
      }
      c.textAlign = "left";
      c.font = "600 18px Poppins";
      c.fillStyle = "rgba(12,16,36,.72)";
      c.beginPath();
      c.roundRect(12, 30, 268, 40, 14);
      c.fill();
      c.fillStyle = "#fff";
      c.fillText(`Caught ${caught}    Time ${Math.ceil(left)}`, 28, 51);
    },
  };
}
const ClearAir = () => (
  <Arcade
    make={clearAir}
    title="Clear the air"
    how="Tap the CO₂ before it reaches the sky. Bigger vehicles make more of it! With a keyboard, press the space bar."
    label="Game: catch the CO₂ bubbles that rise from the traffic"
    result={({ caught, clean, smog }) =>
      clean
        ? ["The sky is still blue!", `You turned ${caught} CO₂ bubbles into leaves${smog === 0 ? ", and missed none. Perfect!" : "."}`]
        : ["The sky filled up", `You caught ${caught}, but the traffic was faster. Want to try once more?`]
    }
  />
);

export default [
  { id: "guess", name: "Guess the CO₂", about: "Five real vehicles. Can you guess better than the machine?", Play: Guess },
  { id: "air", name: "Clear the air", about: "Catch the CO₂ before it fills the sky. 40 seconds.", Play: ClearAir },
];
