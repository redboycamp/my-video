import React from "react";
import { random } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";

export const R = 190; // radio de la cabeza
export type Pt = [number, number];

// Línea central de la cola: cabeza en (0, 0), punta arriba a la derecha.
const P: Pt[] = [[0, 0], [20, -430], [210, -330], [390, -640]];
const bez = (s: number): Pt => {
  const u = 1 - s;
  const k = [u * u * u, 3 * u * u * s, 3 * u * s * s, s * s * s];
  return [0, 1].map((c) => P.reduce((sum, p, i) => sum + p[c] * k[i], 0)) as Pt;
};
export const tailAt = (s: number, wave = -1, amp = 0): Pt => {
  const [x, y] = bez(s);
  if (wave < 0) return [x, y];
  const near = Math.exp(-(((s - wave) * 7) ** 2));
  return [x + Math.sin(s * 40 - wave * 60) * amp * near, y];
};
const half = (s: number) => R * 0.86 * Math.pow(1 - s, 2.1) + 13;

const tailPath = (upTo: number, wave: number, amp: number) => {
  const left: string[] = [];
  const right: string[] = [];
  range(41).forEach((i) => {
    const s = (i / 40) * upTo;
    const [x, y] = tailAt(s, wave, amp);
    const [ax, ay] = bez(Math.max(0, s - 0.01));
    const [bx, by] = bez(Math.min(1, s + 0.01));
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const nx = (-(by - ay) / len) * half(s);
    const ny = ((bx - ax) / len) * half(s);
    left.push(`${x + nx} ${y + ny}`);
    right.unshift(`${x - nx} ${y - ny}`);
  });
  return `M${left.join("L")}L${right.join("L")}Z`;
};

export type DropProps = {
  t: number;
  tail?: number; // cuánta cola queda (0-1)
  wave?: number; // posición de la onda (0 = cabeza, 1 = punta)
  amp?: number;
  molten?: number; // 0 = vidrio, 1 = lava
};

// Lágrima de vidrio. (0, 0) = centro de la cabeza.
export const GlassDrop: React.FC<DropProps> = ({ t, tail = 1, wave = -1, amp = 0, molten = 0 }) => {
  const d = tailPath(tail, wave, amp);
  const glint = 0.5 + 0.5 * Math.sin(t / 4);
  return (
    <g>
      <defs>
        <radialGradient id="glass" gradientUnits="userSpaceOnUse" cx={-70} cy={-70} r={460}>
          <stop offset="0" stopColor="#f4ffff" />
          <stop offset="0.3" stopColor="#8fe6ee" />
          <stop offset="0.75" stopColor="#2aa7c4" />
          <stop offset="1" stopColor="#14607f" />
        </radialGradient>
        <radialGradient id="lava" gradientUnits="userSpaceOnUse" cx={-40} cy={-40} r={420}>
          <stop offset="0" stopColor="#fff6c2" />
          <stop offset="0.35" stopColor="#ffb02e" />
          <stop offset="0.75" stopColor="#ef5b1c" />
          <stop offset="1" stopColor="#a3200f" />
        </radialGradient>
      </defs>
      <ellipse rx={R * 1.9} ry={R * 1.9} fill={molten > 0.5 ? "#ff8a2a" : "#7ff2ff"} opacity={0.22 + glint * 0.08} filter="url(#blur40)" />
      <g fill={OUTLINE} stroke={OUTLINE} strokeWidth={26} strokeLinejoin="round">
        <path d={d} />
        <circle r={R} />
      </g>
      <g fill="url(#glass)">
        <path d={d} />
        <circle r={R} />
      </g>
      {molten > 0 ? (
        <g fill="url(#lava)" opacity={molten}>
          <path d={d} />
          <circle r={R} />
        </g>
      ) : null}
      <path d={`M${-R * 0.68} ${R * 0.12}Q${-R * 0.66} ${-R * 0.6} ${-R * 0.05} ${-R * 0.72}`} fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round" opacity={0.9} />
      <circle cx={-R * 0.62} cy={R * 0.42} r={17} fill="#fff" opacity={0.9} />
      <path d={`M${R * 0.2} ${R * 0.78}Q${R * 0.72} ${R * 0.6} ${R * 0.8} ${R * 0.05}`} fill="none" stroke="#d6fbff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      {range(3).map((i) => {
        const [x, y] = [[-120, -190], [150, 60], [60, -330]][i];
        const s = Math.max(0, Math.sin(t / 5 + i * 2));
        return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -46L9 -9L46 0L9 9L0 46L-9 9L-46 0L-9 -9Z" fill="#fff" />;
      })}
    </g>
  );
};

// Esquirlas: k = frames desde el estallido. grow > 0 las lanza hacia la cámara.
export const Shards: React.FC<{ k: number; n?: number; speed?: number; grow?: number; gravity?: number; seed?: string }> = ({
  k, n = 220, speed = 38, grow = 0, gravity = 0.9, seed = "s",
}) => (
  <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round">
    {range(n).map((i) => {
      const onTail = i % 3 === 0;
      const a0 = random(`${seed}a${i}`) * Math.PI * 2;
      const r0 = Math.sqrt(random(`${seed}r${i}`)) * R;
      const [x0, y0] = onTail ? tailAt(random(`${seed}t${i}`)) : [Math.cos(a0) * r0, Math.sin(a0) * r0];
      const a = Math.atan2(y0 + 40, x0) + (random(`${seed}d${i}`) - 0.5) * 0.9;
      const v = speed * (0.25 + random(`${seed}v${i}`));
      const size = (8 + random(`${seed}z${i}`) * 26) * (1 + grow * k * random(`${seed}g${i}`) * 0.25);
      const x = x0 + Math.cos(a) * v * k;
      const y = y0 + Math.sin(a) * v * k + gravity * k * k * 0.5;
      return (
        <path
          key={i}
          transform={`translate(${x} ${y}) rotate(${a0 * 57 + k * (random(`${seed}w${i}`) - 0.5) * 30})`}
          d={`M0 ${-size}L${size * 0.55} ${size * 0.5}L${-size * 0.4} ${size * 0.25}Z`}
          fill={["#e9ffff", "#7fe3ef", "#2aa7c4"][i % 3]}
        />
      );
    })}
  </g>
);
