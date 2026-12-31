import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { range } from "./camera";

// [frame, x, y, radio, color]
const BURSTS: [number, number, number, number, string][] = [
  [-7, 340, 430, 390, "#ff7fa8"],
  [10, 790, 640, 250, "#6fe0d0"],
  [30, 620, 330, 300, "#ffd25e"],
  [48, 240, 620, 270, "#b48cff"],
  [66, 760, 420, 320, "#7fd4ff"],
  [86, 300, 200, 280, "#ff9a5c"],
  [104, 820, 60, 300, "#ff7fd0"],
  [112, 230, -260, 340, "#8ee8ff"],
];
const LIFE = 48;

const Burst: React.FC<{ t: number; x: number; y: number; size: number; color: string; seed: string }> = ({ t, x, y, size, color, seed }) => {
  const r = size * (1 - Math.pow(1 - Math.min(t / 26, 1), 3));
  const opacity = interpolate(t, [0, 2, 22, LIFE], [0.4, 1, 0.9, 0], { extrapolateRight: "clamp" });
  const drop = t * t * 0.045;
  const rays = range(56).map((i) => {
    const a = (i / 56) * Math.PI * 2 + random(`${seed}a${i}`) * 0.1;
    const k = 0.62 + random(`${seed}k${i}`) * 0.38;
    const at = (q: number): [number, number] => [x + Math.cos(a) * r * k * q, y + Math.sin(a) * r * k * q + drop * q];
    return { tail: at(Math.min(0.85, t / 50)), tip: at(1) };
  });
  const d = rays.map(({ tail, tip }) => `M${tail[0]} ${tail[1]}L${tip[0]} ${tip[1]}`).join("");
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={size * 1.15} fill={color} opacity={0.16} filter="url(#blur40)" />
      <path d={d} stroke={color} strokeWidth={14} fill="none" filter="url(#blur8)" />
      <path d={d} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" />
      {rays.map(({ tip }, i) => (
        <circle key={i} cx={tip[0]} cy={tip[1]} r={3 + (i % 3) * (0.6 + 0.6 * Math.abs(Math.sin(t / 2 + i)))} fill="#fff" />
      ))}
      <circle cx={x} cy={y} r={Math.max(0, 90 - t * 8)} fill="#fff" filter="url(#blur8)" />
    </g>
  );
};

export const Fireworks: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      {BURSTS.map(([start, x, y, size, color], i) => {
        const t = frame - start;
        return t < 0 || t >= LIFE ? null : <Burst key={i} t={t} x={x} y={y} size={size} color={color} seed={`b${i}`} />;
      })}
    </g>
  );
};
