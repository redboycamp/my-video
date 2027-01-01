import React from "react";
import { random } from "remotion";
import { range } from "./camera";

// Sacudida determinista: suma de golpes [frame, potencia] que decaen en 12 frames.
export const shake = (t: number, hits: [number, number][]) => {
  const p = hits.reduce((sum, [at, power]) => sum + (t >= at && t < at + 12 ? ((at + 12 - t) / 12) * power : 0), 0);
  return [(random(`qx${t}`) - 0.5) * p, (random(`qy${t}`) - 0.5) * p];
};

// Cámara: zoom y sacudida alrededor de (x, y); (x, y) queda en (540, sy).
export const Cam: React.FC<{ x: number; y: number; z: number; sy?: number; dx?: number; dy?: number; rot?: number; children: React.ReactNode }> = ({
  x, y, z, sy = 960, dx = 0, dy = 0, rot = 0, children,
}) => <g transform={`translate(${540 + dx} ${sy + dy}) rotate(${rot}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;

export const Sparks: React.FC<{ k: number; x: number; y: number; n?: number; color?: string; speed?: number; seed?: string }> = ({
  k, x, y, n = 50, color = "#ffd97a", speed = 30, seed = "p",
}) =>
  k < 0 || k > 40 ? null : (
    <g stroke={color} strokeLinecap="round">
      {range(n).map((i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const v = speed * (0.3 + random(`${seed}v${i}`));
        const px = x + Math.cos(a) * v * k;
        const py = y + Math.sin(a) * v * k + k * k * 0.6;
        return <path key={i} d={`M${px} ${py}l${-Math.cos(a) * v} ${-Math.sin(a) * v}`} strokeWidth={5 + (i % 4) * 4} opacity={Math.max(0, 1 - k / 40)} />;
      })}
    </g>
  );
