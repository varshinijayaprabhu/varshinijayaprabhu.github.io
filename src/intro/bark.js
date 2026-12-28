// A small dog's bark, worked out wave by wave: a throat that glides up and down, shaped by a mouth that opens and shuts.
// Returns the samples of one bark. `size` below 1 is a bigger dog, above 1 a smaller one.
export function makeBark(rate, { size = 1, long = 0.19, drop = 0, seed = 1 } = {}) {
  const n = Math.round(rate * (long + 0.05));
  const out = new Float32Array(n);
  let noise = seed * 1234.5;
  const random = () => {
    noise = (noise * 16807) % 2147483647;
    return (noise / 2147483647) * 2 - 1;
  };
  const bump = (x, mid, wide) => Math.exp(-(((x - mid) / wide) ** 2));
  let phase = 0;
  let breath = 0;
  let rough = 0;
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const u = t / long;
    if (u > 1.2) break;
    // pitch: a quick jump up, then a slide down
    rough = rough * 0.995 + random() * 0.005;
    const pitch = size * (340 + 330 * Math.sin(Math.min(1, u * 1.18 + 0.1) * Math.PI) ** 0.8 - drop * u) * (1 + rough * 1.6);
    phase += (2 * Math.PI * pitch) / rate;
    // mouth: "b-ow", so the first two tones of the mouth rise and fall
    const open = Math.sin(Math.min(1, u * 1.05) * Math.PI);
    const f1 = size * (520 + 620 * open);
    const f2 = size * (1150 + 800 * open);
    let voice = 0;
    for (let k = 1; k * pitch < 6200 && k < 18; k++) {
      const f = k * pitch;
      const mouth = bump(f, f1, 330) * 1 + bump(f, f2, 420) * 0.62 + bump(f, 3100 * size, 700) * 0.26 + 0.035;
      voice += (Math.sin(k * phase + k * 0.7) * mouth) / k ** 0.35;
    }
    breath = breath * 0.55 + random() * 0.45;
    const attack = Math.min(1, t / 0.007);
    const fade = u < 0.45 ? 1 : Math.max(0, 1 - (u - 0.45) / 0.72) ** 1.7;
    const puff = Math.exp(-t / 0.018) * 0.55 + 0.16 * open;
    out[i] = Math.tanh((voice * 0.62 + breath * puff) * 1.5) * attack * fade;
  }
  return out;
}
