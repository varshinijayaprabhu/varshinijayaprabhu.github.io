// Clock.jsx: six hours pass, from midnight to six in the morning.
import { useEffect, useRef } from "react";

const at = (angle, r) => [100 + Math.sin(angle) * r, 100 - Math.cos(angle) * r];
const NUMERALS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

export default function Clock({ controlRef }) {
  const hour = useRef(null);
  const minute = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    controlRef.current = (p) => {
      const minutes = Math.round(p * 360);
      hour.current?.setAttribute("transform", `rotate(${p * 180} 100 100)`);
      minute.current?.setAttribute("transform", `rotate(${p * 2160} 100 100)`);
      if (label.current) {
        const h = Math.floor(minutes / 60);
        label.current.textContent = `${h || 12}:${String(minutes % 60).padStart(2, "0")} AM`;
      }
    };
    return () => {
      controlRef.current = null;
    };
  }, [controlRef]);

  return (
    <div className="i-clock" role="img" aria-label="Six hours pass, from midnight to six in the morning">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="#c98f2c" />
        <circle cx="100" cy="100" r="92" fill="#f3cf72" />
        <circle cx="100" cy="100" r="85" fill="#fffaf0" />
        {NUMERALS.map((n, i) => {
          const [x, y] = at((i * Math.PI) / 6, 69);
          return (
            <text key={n} x={x} y={y} dy="0.36em" textAnchor="middle" fontSize="15" fontWeight="700" fill="#4a2c12">
              {n}
            </text>
          );
        })}
        <g ref={hour}>
          <path d="M96 108 L97 56 L100 48 L103 56 L104 108 Z" fill="#4a2c12" />
        </g>
        <g ref={minute}>
          <path d="M97.6 112 L98.4 30 L100 24 L101.6 30 L102.4 112 Z" fill="#a33f2c" />
        </g>
        <circle cx="100" cy="100" r="6" fill="#c98f2c" />
      </svg>
      <p ref={label} aria-hidden="true">
        12:00 AM
      </p>
    </div>
  );
}
