// The two optional games of the MindSafe world.
/* eslint-disable react-refresh/only-export-components */
import Arcade from "../planet/Arcade";
import { BREATH } from "./facts";

const TAU = Math.PI * 2;
const near = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

function evening(c, w, h) {
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#171040");
  sky.addColorStop(0.65, "#5b3b8c");
  sky.addColorStop(1, "#d98aa0");
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,.75)";
  for (let i = 0; i < 40; i++) c.fillRect(((i * 97) % 100) * 0.01 * w, ((i * 53) % 60) * 0.01 * h, 2, 2);
}

// Guard the garden: turn the shield so hurtful messages stay out and kind ones come in.
const TIME = 40;
const WORDS = ["Good job!", "You are kind", "Let's play", "Thank you"];
function guard(size) {
  let left = TIME;
  let calm = 1;
  let clock = 0;
  let next = 0.7;
  let face = -Math.PI / 2;
  let want = face;
  let turn = 0;
  let stopped = 0;
  let welcome = 0;
  let count = 0;
  const all = [];
  const bits = [];
  const mid = () => [size.w / 2, size.h * 0.56];
  const ring = () => Math.min(size.w, size.h) * 0.24;
  const wide = 0.72;
  return {
    all,
    mid,
    aim: (a) => (want = a),
    step(dt) {
      left = Math.max(0, left - dt);
      clock += dt;
      if (turn) want += turn * 4.2 * dt;
      face += Math.atan2(Math.sin(want - face), Math.cos(want - face)) * Math.min(1, dt * 16);
      const hard = 1 - left / TIME;
      const [x0, y0] = mid();
      const far = Math.hypot(size.w, size.h) * 0.5 + 40;
      next -= dt;
      if (next < 0 && left > 2) {
        next = 1.35 - hard * 0.6;
        count += 1;
        all.push({ kind: count % 3 === 0, a: Math.random() * TAU, d: far, v: (far - ring()) / (3.1 - hard * 1.1), w: WORDS[count % WORDS.length] });
      }
      for (const m of all) {
        const was = m.d;
        m.d -= m.v * dt;
        m.x = x0 + Math.cos(m.a) * m.d;
        m.y = y0 + Math.sin(m.a) * m.d;
        if (was > ring() && m.d <= ring() && near(m.a, face) < wide) {
          m.gone = true;
          if (!m.kind) {
            stopped += 1;
            for (let i = 0; i < 9; i++) bits.push({ x: m.x, y: m.y, u: (Math.random() - 0.5) * 160, v: (Math.random() - 0.7) * 160, t: 0, c: i % 3 });
          }
        } else if (m.d < ring() * 0.42) {
          m.gone = true;
          if (m.kind) {
            welcome += 1;
            calm = Math.min(1, calm + 0.08);
          } else calm = Math.max(0, calm - 0.2);
        }
      }
      for (const b of bits) {
        b.t += dt;
        b.x += b.u * dt;
        b.y += b.v * dt;
        b.v += 160 * dt;
      }
      for (const list of [all, bits]) for (let i = list.length - 1; i >= 0; i--) if (list[i].gone || list[i].t > 1.4) list.splice(i, 1);
    },
    point(x, y) {
      const [x0, y0] = mid();
      want = Math.atan2(y - y0, x - x0);
    },
    key(k, down) {
      if (k !== "ArrowLeft" && k !== "ArrowRight") return false;
      turn = down ? (k === "ArrowLeft" ? -1 : 1) : 0;
      return true;
    },
    over: () => left <= 0 || calm <= 0,
    score: () => ({ lost: calm <= 0, stopped, welcome }),
    draw(c) {
      const { w, h } = size;
      const [x0, y0] = mid();
      const r = ring();
      evening(c, w, h);
      const glow = c.createRadialGradient(x0, y0, 4, x0, y0, r * 1.5);
      glow.addColorStop(0, `rgba(255,222,150,${0.25 + calm * 0.4})`);
      glow.addColorStop(1, "rgba(255,222,150,0)");
      c.fillStyle = glow;
      c.fillRect(0, 0, w, h);
      // the little home and its flowers
      c.fillStyle = "#ffe9cf";
      c.fillRect(x0 - 24, y0 - 14, 48, 34);
      c.fillStyle = "#c06a8a";
      c.beginPath();
      c.moveTo(x0 - 33, y0 - 14);
      c.lineTo(x0, y0 - 42);
      c.lineTo(x0 + 33, y0 - 14);
      c.fill();
      c.fillStyle = calm > 0.3 ? "#ffd76a" : "#8a7a6a";
      c.fillRect(x0 - 16, y0 - 5, 12, 12);
      c.fillStyle = "#8a5a78";
      c.fillRect(x0 + 4, y0 - 2, 12, 22);
      for (let i = 0; i < 6; i++) {
        const x = x0 - 52 + i * 21;
        c.save();
        c.translate(x, y0 + 38);
        c.rotate((1 - calm) * 1.1);
        c.strokeStyle = "#6fd0a0";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -15);
        c.stroke();
        c.fillStyle = ["#ff9fc2", "#ffd27a", "#d3b2ff"][i % 3];
        c.beginPath();
        c.arc(0, -18, 6.5, 0, TAU);
        c.fill();
        c.restore();
      }
      c.strokeStyle = "rgba(207,234,255,.18)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(x0, y0, r, 0, TAU);
      c.stroke();
      c.strokeStyle = "#a8e4ff";
      c.shadowColor = "#7cd0ff";
      c.shadowBlur = 18;
      c.lineWidth = 11;
      c.lineCap = "round";
      c.beginPath();
      c.arc(x0, y0, r, face - wide, face + wide);
      c.stroke();
      c.shadowBlur = 0;
      c.textAlign = "center";
      c.textBaseline = "middle";
      for (const m of all) {
        if (m.x === undefined) continue;
        if (m.kind) {
          c.font = "600 14px Poppins";
          const t = c.measureText(m.w).width + 24;
          c.fillStyle = "#ffd9e6";
          c.beginPath();
          c.roundRect(m.x - t / 2, m.y - 15, t, 30, 15);
          c.fill();
          c.fillStyle = "#3b2a63";
          c.fillText(m.w, m.x, m.y + 1);
        } else {
          c.fillStyle = "#3a1530";
          c.beginPath();
          for (let i = 0; i < 20; i++) {
            const a = (i / 20) * TAU + clock * 2;
            const q = i % 2 ? 22 : 15;
            c.lineTo(m.x + Math.cos(a) * q, m.y + Math.sin(a) * q);
          }
          c.fill();
          c.strokeStyle = "#ff8296";
          c.lineWidth = 3;
          c.beginPath();
          for (let i = 0; i < 6; i++) c.lineTo(m.x - 10 + i * 4, m.y + (i % 2 ? -5 : 5));
          c.stroke();
        }
      }
      for (const b of bits) {
        c.globalAlpha = Math.max(0, 1 - b.t / 1.4);
        c.fillStyle = ["#ffb3d1", "#ffd98f", "#d3b2ff"][b.c];
        c.beginPath();
        c.ellipse(b.x, b.y, 6, 3.5, b.t * 5, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
      c.textAlign = "left";
      c.font = "600 18px Poppins";
      c.fillStyle = "rgba(20,12,48,.8)";
      c.beginPath();
      c.roundRect(12, 12, 260, 40, 14);
      c.fill();
      c.fillStyle = "#fff";
      c.fillText(`Calm ${Math.round(calm * 100)}%    Time ${Math.ceil(left)}`, 28, 33);
    },
  };
}
const Guard = () => (
  <Arcade
    make={guard}
    title="Guard the garden"
    how="Turn the shield with your finger, the mouse or the left and right keys. Stop the spiky messages, but let the kind ones in!"
    label="Game: turn the shield around the little home"
    result={({ lost, stopped, welcome }) =>
      lost
        ? ["The garden needs a rest", "Too many hurtful messages got through. Even a guardian can try again!"]
        : ["The garden is safe!", `You stopped ${stopped} hurtful messages and let ${welcome} kind ones in.`]
    }
  />
);

// Breathe with the lotus: hold while it opens, let go while it closes. Nobody can lose this one.
const [IN, HOLD, OUT] = BREATH;
const ROUND = IN + HOLD + OUT;
const ROUNDS = 3;
function lotus(size) {
  let t = -1.5;
  let down = false;
  let good = 0;
  let all = 0;
  let open = 0;
  const place = () => {
    const at = Math.max(0, t) % ROUND;
    return at < IN ? 0 : at < IN + HOLD ? 1 : 2;
  };
  return {
    place: () => (t < 0 ? -1 : place()),
    press: (on) => (down = on),
    step(dt) {
      t += dt;
      if (t < 0) return;
      const at = t % ROUND;
      const p = place();
      const to = p === 0 ? at / IN : p === 1 ? 1 : 1 - (at - IN - HOLD) / OUT;
      open = to * to * (3 - 2 * to);
      all += dt;
      if (down === p < 2) good += dt;
    },
    point(x, y, press) {
      if (press) down = true;
    },
    release() {
      down = false;
    },
    key(k, on) {
      if (k !== " " && k !== "Enter") return false;
      down = on;
      return true;
    },
    over: () => t >= ROUND * ROUNDS,
    score: () => Math.round((good / Math.max(all, 0.1)) * 100),
    draw(c) {
      const { w, h } = size;
      evening(c, w, h);
      const x = w / 2;
      const y = h * 0.6;
      const r = Math.min(w, h) * (0.15 + open * 0.13);
      const glow = c.createRadialGradient(x, y, 4, x, y, r * 2.6);
      glow.addColorStop(0, "rgba(255,200,226,.75)");
      glow.addColorStop(1, "rgba(255,200,226,0)");
      c.fillStyle = glow;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#2f7d78";
      c.beginPath();
      c.ellipse(x, y + r * 0.55, r * 1.5, r * 0.3, 0, 0, TAU);
      c.fill();
      for (let layer = 0; layer < 2; layer++) {
        for (let i = 0; i < 7; i++) {
          const a = (i - 3) * (0.16 + open * (0.34 - layer * 0.08));
          c.save();
          c.translate(x, y + r * 0.45);
          c.rotate(a);
          c.fillStyle = layer ? "#ffd3e4" : "#ff9fc4";
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(-r * 0.42, -r * 0.7, 0, -r * (1.35 - layer * 0.3));
          c.quadraticCurveTo(r * 0.42, -r * 0.7, 0, 0);
          c.fill();
          c.strokeStyle = "rgba(160,60,110,.25)";
          c.lineWidth = 2;
          c.stroke();
          c.restore();
        }
      }
      c.fillStyle = "#ffe9a8";
      c.beginPath();
      c.arc(x, y + r * 0.2, r * 0.2, 0, TAU);
      c.fill();
      const p = t < 0 ? -1 : place();
      const at = Math.max(0, t) % ROUND;
      const rest = p < 0 ? "" : Math.ceil(p === 0 ? IN - at : p === 1 ? IN + HOLD - at : ROUND - at);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#fff";
      c.font = "600 30px Poppins";
      c.fillText(["Get comfortable", "Breathe in", "Hold", "Breathe out"][p + 1], x, h * 0.13);
      c.font = "500 17px Poppins";
      c.fillStyle = "#ffe3b0";
      c.fillText(["", "Press and keep holding", "Keep holding", "Let go"][p + 1], x, h * 0.13 + 32);
      if (rest) {
        c.font = "700 26px Poppins";
        c.fillStyle = "#8a3f66";
        c.fillText(rest, x, y + r * 0.2 + 1);
      }
      for (let i = 0; i < ROUNDS; i++) {
        c.beginPath();
        c.arc(x + (i - (ROUNDS - 1) / 2) * 26, h - 22, 7, 0, TAU);
        c.fillStyle = t / ROUND > i + 0.98 ? "#ffd27a" : "rgba(255,255,255,.3)";
        c.fill();
      }
      if (down) {
        c.strokeStyle = "rgba(255,255,255,.7)";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(x, y, r * 1.75, 0, TAU);
        c.stroke();
      }
    },
  };
}
const Lotus = () => (
  <Arcade
    make={lotus}
    title="Breathe with the lotus"
    how="Press and hold while the lotus opens, and let go while it closes. Use your finger, the mouse or the space bar. If it feels uncomfortable, just breathe normally."
    label="Breathing game: hold while the lotus opens, let go while it closes"
    result={(together) => ["Well done. How do you feel?", together > 60 ? `You breathed together with the lotus ${together}% of the time.` : "Three slow breaths, just for you. That is enough."]}
  />
);

export default [
  { id: "guard", name: "Guard the garden", about: "Turn the shield: hurtful messages stay out, kind ones come in. 40 seconds.", Play: Guard },
  { id: "lotus", name: "Breathe with the lotus", about: "Three slow breaths. You cannot lose this one.", Play: Lotus },
];
