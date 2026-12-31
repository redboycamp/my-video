// Genera los .wav que usa el video: efectos sintetizados y una pista de voz en silencio.
// Si existe public/narracion.mp3, el video usa esa voz en lugar del silencio.
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 44100;
let seed = 7;
const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const noise = () => rand() * 2 - 1;
const sin = (f, s) => Math.sin(2 * Math.PI * f * s);

const make = (seconds, fn) => Float64Array.from({ length: Math.round(seconds * SR) }, (_, i) => fn(i / SR, i));

const smooth = (x, k) => {
  const sum = new Float64Array(x.length + 1);
  for (let i = 0; i < x.length; i++) sum[i + 1] = sum[i] + x[i];
  return x.map((_, i) => (sum[Math.min(x.length, i + (k >> 1))] - sum[Math.max(0, i - (k >> 1))]) / k);
};

const save = (path, x, peak) => {
  const max = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  const fade = Math.round(0.02 * SR);
  const data = Buffer.alloc(x.length * 2);
  x.forEach((v, i) => {
    const tail = Math.min(1, (x.length - 1 - i) / fade);
    data.writeInt16LE(Math.round((v / max) * peak * tail * 32767), i * 2);
  });
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SR, 24);
  header.writeUInt32LE(SR * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  writeFileSync(path, Buffer.concat([header, data]));
};

mkdirSync("public/sfx", { recursive: true });

// Voz: silencio de la duración exacta (1266 frames a 30 fps).
save("public/narracion.wav", make(1266 / 30, () => 0), 0);

const low = smooth(make(0.7, noise), 30);
save("public/sfx/gunshot.wav", make(0.7, (s, i) => noise() * Math.exp(-s * 28) + low[i] * Math.exp(-s * 6) * 2.5 + sin(70, s) * Math.exp(-s * 12) * 1.5), 0.9);

const rumble = smooth(make(1.2, noise), 12);
save("public/sfx/boom.wav", make(1.2, (s, i) => Math.sin(2 * Math.PI * (90 * s - 25 * s * s)) * Math.exp(-s * 4) + rumble[i] * Math.exp(-s * 5) + (rand() > 0.996 ? noise() * Math.exp(-s * 2) : 0)), 0.9);

const partials = [[392, 1, 1.6], [784, 0.6, 2.2], [1047, 0.35, 3], [1568, 0.2, 4]];
save("public/sfx/bell.wav", make(2.4, (s) => partials.reduce((sum, [f, a, d]) => sum + a * sin(f, s) * Math.exp(-s * d), 0)), 0.7);

const raw = make(4.77, noise);
const slow = smooth(raw, 200);
const party = smooth(raw, 18).map((v, i) => (v - slow[i]) * (0.7 + 0.3 * sin(1.7, i / SR) * sin(0.6, i / SR)) * 3);
for (let n = 0; n < 14; n++) {
  const start = Math.round((0.2 + rand() * 4.1) * SR);
  for (let i = 0; i < 0.35 * SR && start + i < party.length; i++) party[start + i] += noise() * Math.exp((-i / SR) * 18) * 0.7;
}
save("public/sfx/party.wav", party, 0.6);

console.log("Audio generado en public/");
