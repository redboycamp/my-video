// Genera los efectos del video de la lágrima en public/sfx/ (node scripts/generate-drop-sfx.mjs).
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 44100;
let seed = 11;
const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const noise = () => rand() * 2 - 1;
const sin = (f, s) => Math.sin(2 * Math.PI * f * s);
const decay = (s, k) => Math.exp(-s * k);

const save = (name, seconds, fn, peak = 0.9) => {
  let low = 0;
  const x = Array.from({ length: Math.round(seconds * SR) }, (_, i) => {
    const n = noise();
    low += (n - low) * 0.04;
    return fn(i / SR, n, low * 5);
  });
  const max = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const data = Buffer.alloc(x.length * 2);
  x.forEach((v, i) => data.writeInt16LE(Math.round((v / max) * peak * Math.min(1, (x.length - 1 - i) / 900) * 32767), i * 2));
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write("WAVEfmt ", 8);
  [[16, 16], [24, SR], [28, SR * 2]].forEach(([o, v]) => h.writeUInt32LE(v, o));
  [[20, 1], [22, 1], [32, 2], [34, 16]].forEach(([o, v]) => h.writeUInt16LE(v, o));
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  writeFileSync(`public/sfx/${name}.wav`, Buffer.concat([h, data]));
};

const grains = (count, length) => Array.from({ length: count }, () => [rand() * rand() * length, 2500 + rand() * 6000]);
const tinkle = (list) => (s) => list.reduce((sum, [at, f]) => (s < at || s > at + 0.12 ? sum : sum + sin(f, s - at) * decay(s - at, 45)), 0);
const glass = tinkle(grains(220, 1.3));

mkdirSync("public/sfx", { recursive: true });
save("whoosh", 0.45, (s, n, low) => (low * 0.8 + n * 0.25) * Math.sin((s / 0.45) * Math.PI) ** 2, 0.7);
save("impact", 0.9, (s, n, low) => n * decay(s, 30) + low * decay(s, 7) + sin(60, s) * decay(s, 7) * 1.5);
save("ricochet", 0.6, (s, n) => sin(2600 - 2400 * s, s) * decay(s, 5) + n * decay(s, 18) * 0.4, 0.6);
save("ting", 0.8, (s) => sin(3140, s) * decay(s, 6) + sin(4710, s) * decay(s, 9) * 0.5, 0.5);
save("clang", 1.2, (s, n) => [310, 742, 1187, 1893].reduce((a, f, i) => a + sin(f, s) * decay(s, 4 + i * 2), 0) + n * decay(s, 40));
save("crash", 1.4, (s, n, low) => low * decay(s, 4) * 1.5 + n * decay(s, 11) + sin(48, s) * decay(s, 4) * 1.5 + glass(s) * 0.25);
save("creak", 0.7, (s, n) => sin(900 + 500 * s + 60 * sin(31, s), s) * (s / 0.7) + n * (rand() > 0.97 ? 1 : 0), 0.55);
save("shatter", 1.5, (s, n) => n * decay(s, 16) + glass(s) * 0.6);
save("boom", 1.4, (s, n, low) => sin(85 - 25 * s, s) * decay(s, 3) + low * decay(s, 5));
save("reverse", 0.9, (s, n, low) => (low + glass(Math.max(0, 0.9 - s)) * 0.4) * (s / 0.9) ** 3, 0.7);
save("splash", 1.3, (s, n, low) => n * decay(s, 6) * 0.6 + low * decay(s, 3) + sin(300 + 500 * ((s * 11) % 1), s) * decay(s, 2) * ((s * 11) % 1 < 0.4 ? 0.4 : 0));
save("hit", 0.6, (s, n, low) => sin(110 - 90 * s, s) * decay(s, 7) + low * decay(s, 20));
save("crack", 1.0, (s, n) => n * ((s * 26) % 1 < 0.18 ? 1 : 0.04) * (0.4 + s) + sin(1900, s) * decay(s, 12) * 0.3);
save("rumble", 3.2, (s, n, low) => (low + sin(42 + 20 * s, s)) * (s / 3.2) + sin(500 + 260 * s, s) * (s / 3.2) ** 2 * 0.35, 0.8);
console.log("Efectos generados en public/sfx/");
