import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { OUTLINE } from "./Person";

const COLORS = ["#ffd23f", "#ff5a5f", "#3ddc97", "#4cc9f0", "#ff8fd8"];

const Firework: React.FC<{ x: number; y: number; start: number; color: string; size: number }> = ({ x, y, start, color, size }) => {
  const t = useCurrentFrame() - start;
  if (t < 0 || t > 32) return null;
  const r = interpolate(t, [0, 14, 32], [20, size * 0.85, size], { extrapolateRight: "clamp" });
  const opacity = interpolate(t, [18, 32], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g opacity={opacity} strokeLinecap="round">
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const x1 = x + Math.cos(a) * r * 0.55;
        const y1 = y + Math.sin(a) * r * 0.55 + t;
        const x2 = x + Math.cos(a) * r;
        const y2 = y + Math.sin(a) * r + t * 1.6;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={OUTLINE} strokeWidth={26} />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={14} />
          </g>
        );
      })}
      <circle cx={x} cy={y} r={Math.max(0, 70 - t * 6)} fill="#fff" />
    </g>
  );
};

// Cielo nocturno con estrellas y fuegos artificiales. `bursts`: frames de cada explosión.
export const NightSky: React.FC<{ bursts: number[] }> = ({ bursts }) => (
  <g>
    <rect width={1080} height={1920} fill="#1d1650" />
    <rect y={900} width={1080} height={1020} fill="#3a2070" />
    {Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={random(`sx${i}`) * 1080} cy={random(`sy${i}`) * 1200} r={2 + random(`sr${i}`) * 4} fill="#fff4c2" />
    ))}
    {bursts.map((start, i) => (
      <Firework key={i} start={start} x={180 + random(`fx${i}`) * 720} y={220 + random(`fy${i}`) * 420} color={COLORS[i % COLORS.length]} size={240 + random(`fs${i}`) * 140} />
    ))}
  </g>
);
