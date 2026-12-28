// Lets her talk through several lines by herself, with a pause that holds everything in place.
import { hush, speak } from "./voice";

// The visitor can skip the line she is saying. Until her next line, she also walks faster (`tempo.rate`).
export const tempo = { rate: 1 };
let skips = 0;
export function skipLine() {
  skips += 1;
  tempo.rate = 3;
  hush();
}

const TICK = 40;
const tick = () => new Promise((r) => setTimeout(r, TICK));

// `lineRef`, `voiceRef` and `pausedRef` are refs; `gone` tells it to stop; `talk` moves her mouth.
export function narrator({ lineRef, voiceRef, pausedRef, gone, talk }) {
  tempo.rate = 1;
  const wait = async (ms) => {
    const before = skips;
    for (let left = ms; left > 0 && !gone() && skips === before; left -= TICK) {
      await tick();
      if (pausedRef.current) left += TICK;
    }
  };
  const say = async (text) => {
    const before = skips;
    tempo.rate = 1;
    let speaking = voiceRef.current;
    if (speaking) speak(text, () => (speaking = false));
    const reading = 1400 + text.length * 52;
    for (let ms = 0; !gone(); ms += TICK) {
      const shown = Math.min(text.length, Math.ceil(ms / 34));
      if (lineRef.current) lineRef.current.textContent = text.slice(0, shown);
      const over = shown >= text.length && (voiceRef.current ? !speaking : ms >= reading);
      talk(!over && !pausedRef.current);
      if (over || skips !== before) break;
      await tick();
      if (pausedRef.current) ms -= TICK;
    }
    if (skips !== before) talk(false);
  };
  return { wait, say };
}
