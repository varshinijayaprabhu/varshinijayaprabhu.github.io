// Arcade.jsx: a small canvas game. `make` gives {step, draw, point, key, over, score} and this runs it.
import { useEffect, useRef, useState } from "react";

export default function Arcade({ make, title, how, label, result }) {
  const canvas = useRef(null);
  const [round, setRound] = useState(0);
  const [end, setEnd] = useState(null);

  useEffect(() => {
    if (!round) return undefined;
    const el = canvas.current;
    const c = el.getContext("2d");
    const size = { w: 0, h: 0 };
    const fit = () => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      size.w = el.clientWidth;
      size.h = el.clientHeight;
      el.width = size.w * r;
      el.height = size.h * r;
      c.setTransform(r, 0, 0, r, 0, 0);
    };
    fit();
    const game = make(size);
    if (import.meta.env.DEV) window.__game = game;
    const spot = (e) => {
      const b = el.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const down = (e) => game.point(...spot(e), true);
    const move = (e) => game.point(...spot(e), false);
    const key = (e) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "Enter"].includes(e.key) && game.key?.(e.key, e.type === "keydown")) e.preventDefault();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    const release = () => game.release?.();
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    el.focus();
    let last = performance.now();
    let raf = requestAnimationFrame(function loop(now) {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      game.step(dt);
      c.clearRect(0, 0, size.w, size.h);
      game.draw(c);
      if (game.over()) return setEnd(game.score());
      raf = requestAnimationFrame(loop);
      return undefined;
    });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("resize", fit);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
    };
  }, [round, make]);

  const start = () => {
    setEnd(null);
    setRound((n) => n + 1);
  };

  return (
    <div className="g-stage">
      <canvas ref={canvas} tabIndex={0} aria-label={label} />
      {(!round || end !== null) && (
        <div className="g-over" role="status">
          <h3>{end === null ? title : result(end)[0]}</h3>
          <p>{end === null ? how : result(end)[1]}</p>
          <button className="w-btn play" onClick={start}>
            {end === null ? "Start" : "Play again"}
          </button>
        </div>
      )}
    </div>
  );
}
