// Lets her talk through several lines by herself, with a pause that holds everything in place.
import { speak } from "./voice";

const TICK = 40;
const tick = () => new Promise((r) => setTimeout(r, TICK));

// `lineRef`, `voiceRef` and `pausedRef` are refs; `gone` tells it to stop; `talk` moves her mouth.
export function narrator({ lineRef, voiceRef, pausedRef, gone, talk }) {
  const wait = async (ms) => {
    for (let left = ms; left > 0 && !gone(); left -= TICK) {
      await tick();
      if (pausedRef.current) left += TICK;
    }
  };
  const say = async (text) => {
    let speaking = voiceRef.current;
    if (speaking) speak(text, () => (speaking = false));
    const reading = 1400 + text.length * 52;
    for (let ms = 0; !gone(); ms += TICK) {
      const shown = Math.min(text.length, Math.ceil(ms / 34));
      if (lineRef.current) lineRef.current.textContent = text.slice(0, shown);
      const over = shown >= text.length && (voiceRef.current ? !speaking : ms >= reading);
      talk(!over && !pausedRef.current);
      if (over) break;
      await tick();
      if (pausedRef.current) ms -= TICK;
    }
  };
  return { wait, say };
}
