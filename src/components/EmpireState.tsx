import React from "react";
import { random } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";

export const ESB_HEIGHT = 900;

// [ancho, desde, hasta] de cada cuerpo escalonado.
const TIERS: [number, number, number][] = [
  [460, 0, 110],
  [370, 110, 200],
  [290, 200, 620],
  [220, 620, 710],
  [150, 710, 780],
  [70, 780, 840],
];

// Torre art déco con ventanas encendidas y corona de color. (0, 0) = base centrada.
export const EmpireState: React.FC<{ crown: string; seed: string }> = ({ crown, seed }) => (
  <g stroke={OUTLINE} strokeLinejoin="round">
    <defs>
      <linearGradient id={`stone${seed}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6f6a9e" />
        <stop offset="0.4" stopColor="#d9cfe0" />
        <stop offset="1" stopColor="#7d74a6" />
      </linearGradient>
    </defs>
    <ellipse cy={-760} rx={260} ry={190} fill={crown} opacity={0.3} stroke="none" filter="url(#blur40)" />
    {TIERS.map(([w, from, to], n) => {
      const cols = Math.floor((w - 30) / 34);
      const rows = Math.floor((to - from - 20) / 34);
      return (
        <g key={n}>
          <rect x={-w / 2} y={-to} width={w} height={to - from} fill={n >= 3 ? crown : `url(#stone${seed})`} strokeWidth={10} />
          {range(cols).map((c) =>
            range(rows).map((r) => (
              <rect
                key={`${c}-${r}`}
                x={-w / 2 + (w - cols * 34) / 2 + c * 34 + 10}
                y={-to + 18 + r * 34}
                width={14}
                height={22}
                stroke="none"
                fill={random(`${seed}${n}-${c}-${r}`) > 0.42 ? "#ffd772" : "#3d376b"}
              />
            )),
          )}
          <rect x={w / 2 - w * 0.18} y={-to} width={w * 0.18} height={to - from} fill="#0d0830" opacity={0.25} stroke="none" />
          <rect x={-w / 2 - 8} y={-to - 6} width={w + 16} height={14} fill="#f4ead8" strokeWidth={6} />
        </g>
      );
    })}
    <path d="M-9 -840L-3 -900H3L9 -840Z" fill="#c9c4e8" strokeWidth={6} />
    <circle cy={-900} r={9} fill="#ff5a5f" strokeWidth={4} />
  </g>
);
