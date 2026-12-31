import React from "react";
import { random } from "remotion";
import { P3, poly, project, range } from "./camera";

const WALL = 5.1;
const LEN = 7;
const GAP = 1.2;
const COLORS = ["#ff8fa3", "#4fd1c5", "#ffb066", "#a58cf0", "#ffd666", "#6cb8ff"];

// Rectángulo sobre un plano x constante.
const side = (x: number, y0: number, y1: number, z0: number, z1: number): P3[] => [
  [x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1],
];

const disc = (x: number, y: number, z: number, r: number): P3[] =>
  range(16).map((i): P3 => [x, y + Math.sin((i / 16) * Math.PI * 2) * r, z + Math.cos((i / 16) * Math.PI * 2) * r]);

const Window: React.FC<{ s: number; z: number; cam: number; lift?: number }> = ({ s, z, cam, lift = 0 }) => {
  const P = (p: P3[]) => poly(p.map(([px, py, pz]): P3 => [px, py + lift, pz]), cam);
  const x = s * (WALL - 0.02);
  return (
    <g>
      <path d={P(side(x, 0.9, 2.6, z - 0.85, z + 0.85))} fill="#fff4e4" />
      <path d={P(side(x * 0.998, 1.02, 2.48, z - 0.73, z + 0.73))} fill="url(#glass)" />
      <path d={P(side(x * 0.996, 1.02, 2.48, z - 0.04, z + 0.04))} fill="#fff4e4" />
      <path d={P(side(x * 0.996, 1.72, 1.8, z - 0.73, z + 0.73))} fill="#fff4e4" />
      {/* alero art déco */}
      <path d={P([[s * WALL, 2.95, z - 1.1], [s * (WALL - 0.55), 2.72, z - 1.1], [s * (WALL - 0.55), 2.72, z + 1.1], [s * WALL, 2.95, z + 1.1]])} fill="#fff4e4" />
      <path d={P(side(s * (WALL - 0.55), 2.6, 2.72, z - 1.1, z + 1.1))} fill="#e8557a" />
      <path d={P(side(s * (WALL - 0.15), 0.72, 0.9, z - 0.95, z + 0.95))} fill="#fff4e4" />
    </g>
  );
};

const House: React.FC<{ s: number; i: number; z0: number; cam: number }> = ({ s, i, z0, cam }) => {
  const x = s * WALL;
  const z1 = z0 + LEN;
  const mid = (z0 + z1) / 2;
  const top = 6 + random(`h${s}${i}`) * 1.4;
  const P = (p: P3[]) => poly(p, cam);
  const color = COLORS[(i + (s > 0 ? 3 : 0)) % COLORS.length];
  return (
    <g>
      <path d={P(side(x, 0, top, z0, z1))} fill={color} />
      <path d={P(side(x * 0.999, top, top + 0.55, mid - 2.1, mid + 2.1))} fill={color} />
      <path d={P(side(x * 0.999, top + 0.55, top + 1.05, mid - 1.1, mid + 1.1))} fill={color} />
      <path d={P(side(x * 0.998, 0, top, z0, z1))} fill="url(#wallShade)" />
      {([[top, z0, mid - 2.1], [top, mid + 2.1, z1], [top + 0.55, mid - 2.1, mid - 1.1], [top + 0.55, mid + 1.1, mid + 2.1], [top + 1.05, mid - 1.1, mid + 1.1]] as const).map(([y, a, b], k) => (
        <path key={k} d={P(side(x * 0.99, y, y + 0.14, a, b))} fill="#fff4e4" />
      ))}
      <path d={P(disc(x * 0.995, top + 0.25, mid, 0.42))} fill="#fff4e4" />
      <path d={P(disc(x * 0.992, top + 0.25, mid, 0.3))} fill="url(#glass)" />
      {[0, 1].map((k) => (
        <path key={k} d={P(side(x * 0.995, 3.25 + k * 0.16, 3.31 + k * 0.16, z0, z1))} fill="#fff4e4" opacity={0.7} />
      ))}
      <Window s={s} z={z0 + 5.4} cam={cam} />
      <Window s={s} z={z0 + 5.4} cam={cam} lift={2.8} />
      <Window s={s} z={z0 + 1.5} cam={cam} lift={2.8} />
      {/* puerta */}
      <path d={P(side(x * 0.995, 0, 2.55, mid - 0.7, mid + 0.7))} fill="#fff4e4" />
      <path d={P(side(x * 0.992, 0, 2.4, mid - 0.55, mid + 0.55))} fill="#173f5f" />
      <path d={P(disc(x * 0.99, 1.75, mid, 0.22))} fill="url(#glass)" />
      <Window s={s} z={z0 + 1.5} cam={cam} />
      {/* seto */}
      {range(9).map((k) => {
        const z = z1 - 0.4 - k * 0.78;
        if (z - cam < 2 || Math.abs(z - mid) < 0.9) return null;
        const [px, py] = project([s * (WALL - 0.45), 0.3, z], cam);
        const r = 480 / (z - cam);
        return (
          <g key={k}>
            <circle cx={px} cy={py} r={r} fill="#14573f" />
            <circle cx={px - r * 0.25} cy={py - r * 0.25} r={r * 0.6} fill="#1f7a55" />
          </g>
        );
      })}
    </g>
  );
};

export const MiamiHouses: React.FC<{ cam: number }> = ({ cam }) => (
  <g>
    <defs>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff0b8" />
        <stop offset="1" stopColor="#f7a53d" />
      </linearGradient>
      <linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0a0c46" stopOpacity="0.55" />
        <stop offset="0.65" stopColor="#0a0c46" stopOpacity="0.05" />
        <stop offset="1" stopColor="#ffb45a" stopOpacity="0.3" />
      </linearGradient>
    </defs>
    {[-1, 1].map((s) =>
      range(6).map((n) => {
        const i = 5 - n;
        return <House key={`${s}${i}`} s={s} i={i} z0={3 + i * (LEN + GAP)} cam={cam} />;
      }),
    )}
  </g>
);
