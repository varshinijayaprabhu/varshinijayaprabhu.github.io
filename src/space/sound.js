// Beeps, buzz, spaceship and starlight, all made live by the browser. Follows the Voice and Pause buttons.
export function createHum() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
  const loops = {};

  const tone = (from, to, len, vol, type = "sine", delay = 0) => {
    const t = ctx.currentTime + delay;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.06, len / 4));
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
  const loop = (name, notes, type, cutoff, wobble) => {
    const g = ctx.createGain();
    g.gain.value = 0;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = cutoff;
    f.connect(g).connect(master);
    const slow = ctx.createOscillator();
    slow.frequency.value = wobble;
    slow.start();
    notes.forEach((n) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = n;
      const depth = ctx.createGain();
      depth.gain.value = n * 0.012;
      slow.connect(depth).connect(o.frequency);
      o.connect(f);
      o.start();
    });
    loops[name] = g;
  };
  loop("ship", [55, 82.6, 110.7], "sawtooth", 420, 5);
  loop("copter", [58, 116, 174.6], "triangle", 520, 13);
  loop("stars", [130.8, 196, 246.9, 329.6], "triangle", 700, 0.2);
  // Soft noise, for rain, thunder and wind.
  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = hiss.getChannelData(0);
  for (let i = 0; i < grains.length; i++) grains[i] = Math.random() * 2 - 1;
  const noise = (type, cutoff) => {
    const n = ctx.createBufferSource();
    n.buffer = hiss;
    n.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = cutoff;
    const g = ctx.createGain();
    g.gain.value = 0;
    n.connect(f).connect(g).connect(master);
    n.start();
    return { n, f, g };
  };
  loops.rain = noise("highpass", 1400).g;
  const gust = (cutoff, to, len, vol) => {
    const t = ctx.currentTime;
    const { n, f, g } = noise("lowpass", cutoff);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + len * 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    f.frequency.exponentialRampToValueAtTime(to, t + len);
    n.stop(t + len + 0.1);
  };

  return {
    play(name) {
      if (name === "beep") [0, 0.16].forEach((d) => tone(1320, 1320, 0.1, 0.12, "square", d));
      if (name === "pick") tone(420, 880, 0.18, 0.16, "triangle");
      if (name === "buzz") {
        tone(118, 96, 1.2, 0.5, "sawtooth");
        tone(121, 101, 1.2, 0.4, "square");
        tone(60, 48, 1.4, 0.5, "sawtooth");
      }
      if (name === "arrive") tone(900, 150, 2.8, 0.1, "sawtooth");
      if (name === "pull") tone(180, 1250, 2.8, 0.14, "sine");
      if (name === "warp") {
        tone(90, 900, 2.4, 0.16, "sawtooth");
        tone(1400, 260, 2.6, 0.07, "sine");
      }
      if (name === "thunder") gust(420, 60, 3.2, 0.7);
      if (name === "wind") gust(300, 900, 4, 0.16);
      if (name === "tap") [880, 1320, 1760].forEach((f, i) => tone(f, f, 0.22, 0.07, "sine", i * 0.055));
      if (name === "scan") tone(260, 1040, 1.1, 0.06, "triangle");
      if (name === "heat") tone(70, 150, 2.2, 0.16, "sawtooth");
      if (name === "land") tone(160, 40, 1.1, 0.4, "sine");
      if (name === "votes") for (let i = 0; i < 26; i++) tone(500 + ((i * 7) % 12) * 80, 900, 0.16, 0.03, "sine", 0.6 + i * 0.16);
      if (name === "clean") [392, 523, 659, 784].forEach((f, i) => tone(f, f, 1.8, 0.06, "sine", i * 0.22));
      if (name === "door") {
        tone(210, 330, 0.9, 0.05, "sawtooth");
        [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 1.6, 0.06, "sine", 0.5 + i * 0.12));
      }
      if (name === "planet") [523, 784].forEach((f, i) => tone(f, f, 0.9, 0.07, "sine", i * 0.09));
    },
    loop(name, level) {
      loops[name].gain.setTargetAtTime(level, ctx.currentTime, 0.5);
    },
    mute: (off) => master.gain.setTargetAtTime(off ? 0 : 0.5, ctx.currentTime, 0.08),
    hold: (on) => (on ? ctx.suspend() : ctx.resume()).catch(() => {}),
    close: () => ctx.close().catch(() => {}),
  };
}
