// Plays the recordings when they exist (Varshini's own voice, and one each for the others), and the browser's voices for anything else.
import { VOICE_LINES } from "./voiceLines";

const synth = window.speechSynthesis;

// Drop recordings into src/voice/ (for example 01-room.m4a) and they are used automatically.
const files = import.meta.glob("../voice/*.{m4a,mp4,mp3,wav,webm,ogg}", { eager: true, query: "?url", import: "default" });
const byId = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url]),
);
const recordings = new Map(VOICE_LINES.filter((l) => byId[l.id]).map((l) => [l.text, byId[l.id]]));
let playing = null;

const PARTS = {
  narrator: { names: /neerja|heera|zira|aria|jenny|samantha|female/i, pitch: 0.95, rate: 0.88 },
  driver: { names: /prabhat|ravi|guy|david|mark|daniel|\bmale/i, pitch: 1.05, rate: 1.05 },
  stranger: { names: /neerja|heera|zira|aria|jenny|samantha|female/i, pitch: 0.45, rate: 0.95 },
  caller: { names: /ravi|david|mark|daniel|prabhat|\bmale/i, pitch: 0.2, rate: 0.74 },
};

function pickVoice(names) {
  const english = synth.getVoices().filter((v) => /^en/i.test(v.lang));
  return (
    english.find((v) => /IN/.test(v.lang) && names.test(v.name)) ||
    english.find((v) => names.test(v.name)) ||
    english[0]
  );
}

export function hush() {
  synth?.resume();
  synth?.cancel();
  playing?.pause();
  playing = null;
}

// Stops her mid-sentence, and carries on from the same word.
export function pauseSpeech(on) {
  if (playing) {
    if (on) playing.pause();
    else playing.play().catch((e) => e.name !== "AbortError" && playing?.onerror?.());
  } else if (on) synth?.pause();
  else synth?.resume();
}

export function speak(text, onEnd, part = "guide") {
  hush();
  const url = recordings.get(text);
  // Varshini is only ever heard in her own voice: a line of hers without a recording stays silent.
  const other = () => {
    if (part !== "guide") return speakAloud(text, onEnd, part);
    if (import.meta.env.DEV) console.warn("No recording for:", text);
    return setTimeout(onEnd, 1200 + text.length * 45);
  };
  if (!url) return other();
  const audio = new Audio(url);
  playing = audio;
  let done = false;
  const finish = (next) => {
    if (done || playing !== audio) return;
    done = true;
    next();
  };
  audio.onended = () => finish(onEnd);
  audio.onerror = () => finish(other);
  // Pausing while a recording is still loading also lands here, and is not a failure.
  audio.play().catch((e) => e.name !== "AbortError" && finish(other));
}

function speakAloud(text, onEnd, part) {
  if (!synth) return onEnd();
  let ended = false;
  const end = () => {
    if (!ended) {
      ended = true;
      onEnd();
    }
  };
  const { names, pitch, rate } = PARTS[part];
  const words = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(names);
  if (voice) {
    words.voice = voice;
    words.lang = voice.lang;
  }
  words.pitch = pitch;
  words.rate = rate;
  words.onend = end;
  words.onerror = end;
  synth.speak(words);
  // Some browsers never report back when speech is unavailable.
  setTimeout(() => !synth.speaking && !synth.pending && end(), 2000);
}
