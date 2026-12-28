// Every sound here is made live by the browser: no audio files to download or license.
import { makeBark } from "./bark";

export function createSound() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0;
  const limiter = ctx.createDynamicsCompressor();
  master.connect(limiter).connect(ctx.destination);
  master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 1.5);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const timers = new Set();
  const loops = {};
  let scene = "";

  const gainTo = (g, v, s = 1.2) => {
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.setTargetAtTime(v, ctx.currentTime, s / 3);
  };
  const layer = (name) => {
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(master);
    loops[name] = g;
    return g;
  };
  const wave = (type, freq, out) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.connect(out);
    o.start();
    return o;
  };
  const wobble = (param, rate, depth) => {
    const g = ctx.createGain();
    g.gain.value = depth;
    g.connect(param);
    wave("sine", rate, g);
  };
  const filter = (type, freq, q, out) => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    f.connect(out);
    return f;
  };
  const hiss = (out) => {
    const n = ctx.createBufferSource();
    n.buffer = noise;
    n.loop = true;
    n.connect(out);
    n.start();
  };

  // Background layers
  const wind = filter("bandpass", 320, 1.4, layer("wind"));
  hiss(wind);
  wobble(wind.frequency, 0.11, 170);
  const drone = filter("lowpass", 170, 2, layer("drone"));
  wave("sawtooth", 49, drone);
  wave("sawtooth", 51.7, drone);
  wave("sine", 73.4, drone);
  const engine = filter("lowpass", 190, 1, layer("engine"));
  wobble(wave("sawtooth", 58, engine).frequency, 7, 3);
  wave("square", 29, engine);
  const pad = filter("lowpass", 900, 0.5, layer("pad"));
  [261.6, 329.6, 392, 523.3].forEach((f) => wobble(wave("triangle", f, pad).frequency, 0.3, 1.2));
  const ringer = layer("ring");
  const bell = ctx.createGain();
  bell.connect(ringer);
  wave("sine", 440, bell);
  wave("sine", 480, bell);
  wobble(bell.gain, 18, 0.9);

  // The puppy: "bow" and "wow", each made once and played again with small changes.
  const barks = [
    { size: 1.05, long: 0.17, drop: 60, seed: 3 },
    { size: 0.94, long: 0.22, drop: 150, seed: 7 },
  ].map((o) => {
    const samples = makeBark(ctx.sampleRate, o);
    const buffer = ctx.createBuffer(1, samples.length, ctx.sampleRate);
    buffer.getChannelData(0).set(samples);
    return buffer;
  });
  const woof = (which, delay, vol = 0.5) => {
    const n = ctx.createBufferSource();
    n.buffer = barks[which];
    n.playbackRate.value = 0.96 + Math.random() * 0.09;
    const g = ctx.createGain();
    g.gain.value = vol;
    n.connect(g).connect(master);
    n.start(ctx.currentTime + delay);
  };

  // Short sounds
  const tone = (from, to, len, vol, type = "sine", delay = 0) => {
    const t = ctx.currentTime + delay;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.08, len / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    g.connect(master);
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len);
    o.connect(g);
    o.start(t);
    o.stop(t + len + 0.05);
  };
  const puff = (freq, q, len, vol, delay = 0, type = "bandpass") => {
    const t = ctx.currentTime + delay;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    g.connect(master);
    const n = ctx.createBufferSource();
    n.buffer = noise;
    n.connect(filter(type, freq, q, g));
    n.start(t, Math.random() * 2, len + 0.05);
  };
  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  const spooky = [
    () => [0, 0.45, 0.62].forEach((d, i) => tone(i ? 400 : 370, 330, i === 2 ? 0.7 : 0.3, 0.13, "sine", d)), // owl
    () => tone(190, 430, 1.1, 0.07, "triangle") || tone(430, 210, 1.9, 0.07, "triangle", 1), // howl
    () => [0, 0.07, 0.19].forEach((d) => puff(1800, 2, 0.06, 0.35, d)), // snapping twig
    () => [0, 0.3, 0.55, 0.95].forEach((d) => puff(2600, 5, 0.26, 0.16, d)), // whispers
    () => tone(620, 540, 1.6, 0.03, "sawtooth"), // creaking swing
    () => [0, 0.22, 0.4].forEach((d) => tone(900, 520, 0.16, 0.05, "sawtooth", d)), // crow
  ];
  const birds = () =>
    Array.from({ length: 3 + Math.floor(Math.random() * 3) }, (_, i) =>
      tone(2100 + Math.random() * 900, 2900 + Math.random() * 700, 0.13, 0.045, "sine", i * 0.17),
    );
  const ambience = () => {
    if (scene === "forest") spooky[Math.floor(Math.random() * spooky.length)]();
    if (scene === "dawn") birds();
    later(ambience, scene === "dawn" ? 1500 + Math.random() * 1500 : 2600 + Math.random() * 2600);
  };
  later(ambience, 1800);

  const LEVELS = {
    forest: { wind: 0.5, drone: 0.2, engine: 0, pad: 0 },
    car: { wind: 0.12, drone: 0.05, engine: 0.13, pad: 0 },
    dawn: { wind: 0.05, drone: 0, engine: 0, pad: 0.035 },
    lounge: { wind: 0, drone: 0, engine: 0, pad: 0.016 },
  };
  let ringing = false;
  const ringCycle = () => {
    if (!ringing) return;
    gainTo(ringer, 0.13, 0.05);
    later(() => gainTo(ringer, 0, 0.08), 900);
    later(ringCycle, 2300);
  };
  let beating = false;
  let pace = 850;
  const heart = () => {
    if (!beating) return;
    tone(62, 40, 0.18, 0.55);
    tone(55, 36, 0.2, 0.4, "sine", 0.24);
    later(heart, pace);
  };

  return {
    scene(name) {
      scene = name;
      Object.entries(LEVELS[name]).forEach(([k, v]) => gainTo(loops[k], v, 2.5));
    },
    engine: (on) => gainTo(loops.engine, on ? 0.13 : 0, 1.5),
    ring(on) {
      if (on === ringing) return;
      ringing = on;
      if (on) ringCycle();
      else gainTo(ringer, 0, 0.05);
    },
    heart(on, fast) {
      pace = fast ? 460 : 850;
      if (on && !beating) {
        beating = true;
        heart();
      } else beating = on;
    },
    play(name, i = 0) {
      if (name === "step") puff(420 + Math.random() * 200, 0.8, 0.13, 0.4, 0, "lowpass");
      if (name === "pickup") [0, 0.12].forEach((d) => puff(1500, 3, 0.05, 0.5, d));
      if (name === "flicker") puff(3200, 8, 0.12, 0.3);
      if (name === "dread") tone(70, 38, 3, 0.4, "sawtooth") || tone(740, 700, 2.6, 0.03, "sawtooth");
      if (name === "horn") [0, 0.28].forEach((d) => tone(392, 390, 0.2, 0.11, "square", d));
      if (name === "door") puff(160, 1, 0.22, 0.9, 0, "lowpass");
      if (name === "creak") tone(300, 470, 0.9, 0.05, "sawtooth");
      if (name === "catch") [0, 0.09].forEach((d, n) => tone([523, 659, 784][i] * (n + 1), [523, 659, 784][i] * (n + 1), 0.5, 0.15, "triangle", d));
      if (name === "tick") puff(i ? 3800 : 3000, 9, 0.05, 0.5);
      if (name === "chime") [0, 0.02].forEach((d, n) => tone([523, 784][n], [521, 781][n], 2.6, 0.14, "sine", d));
      if (name === "growl") {
        tone(95, 48, 1.5, 0.34, "sawtooth");
        tone(410, 170, 1.2, 0.05, "sawtooth", 0.1);
        [0, 0.16, 0.32, 0.48, 0.64, 0.8, 0.96, 1.12].forEach((d) => puff(170, 1, 0.1, 0.55, d, "lowpass"));
      }
      if (name === "screech") {
        tone(1500, 900, 0.7, 0.045, "sawtooth");
        puff(2100, 6, 0.7, 0.4);
      }
      if (name === "rev") [0, 0.35].forEach((d) => tone(70, 210, 0.6, 0.2, "sawtooth", d));
      if (name === "lick") puff(900, 3, 0.11, 0.4);
      if (name === "yip") tone(720, 1050, 0.12, 0.12, "triangle");
      if (name === "bark") {
        woof(0, 0);
        woof(1, 0.27);
        if (Math.random() > 0.4) {
          woof(0, 0.72, 0.42);
          woof(1, 0.98, 0.42);
        }
      }
      if (name === "page") puff(2600, 0.7, 0.28, 0.16);
      if (name === "sit") puff(300, 0.7, 0.35, 0.3, 0, "lowpass");
      if (name === "win") [523, 659, 784, 1047].forEach((f, n) => tone(f, f, 0.6, 0.12, "triangle", n * 0.11));
    },
    freeze: (on) => (on ? ctx.suspend() : ctx.resume()).catch(() => {}),
    mute: (off) => gainTo(master, off ? 0 : 0.55, 0.3),
    close() {
      ringing = false;
      beating = false;
      timers.forEach(clearTimeout);
      gainTo(master, 0, 0.5);
      setTimeout(() => ctx.close(), 900);
    },
  };
}
