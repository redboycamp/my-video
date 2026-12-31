import React from "react";
import { random, useCurrentFrame } from "remotion";
import { HY, range } from "./camera";

// Cielo de medianoche con luna y estrellas (se extiende hacia arriba para el paneo).
export const Sky: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-900" x2="0" y2={HY}>
          <stop offset="0" stopColor="#03051c" />
          <stop offset="0.45" stopColor="#111a5c" />
          <stop offset="0.8" stopColor="#3b2f8f" />
          <stop offset="1" stopColor="#c8679c" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-1100} width={1480} height={HY + 1140} fill="url(#sky)" />
      {range(170).map((i) => (
        <circle key={i} cx={random(`sx${i}`) * 1080} cy={random(`sy${i}`) * 1700 - 900} r={1 + random(`sr${i}`) * 2.2} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(frame / 9 + i))} />
      ))}
      <circle cx={880} cy={170} r={150} fill="#ffe9b8" opacity={0.18} filter="url(#blur40)" />
      <circle cx={880} cy={170} r={62} fill="#fff1c9" />
      <circle cx={858} cy={152} r={14} fill="#e8d5a4" />
      <circle cx={900} cy={190} r={9} fill="#e8d5a4" />
    </g>
  );
};

// Silueta de la ciudad al fondo de la calle.
export const Skyline: React.FC = () => (
  <g>
    {range(17).map((i) => {
      const x = 250 + i * 36;
      const h = 70 + random(`bh${i}`) * 210;
      const w = 34 + random(`bw${i}`) * 22;
      return (
        <g key={i}>
          <rect x={x} y={HY - h} width={w} height={h + 40} fill={i % 2 ? "#2a2266" : "#1d1a52"} />
          <rect x={x + w / 2 - 2} y={HY - h - 22} width={4} height={22} fill="#1d1a52" />
          {range(Math.floor(h / 22)).map((r) =>
            range(3).map((c) =>
              random(`lw${i}-${r}-${c}`) > 0.55 ? <rect key={`${r}-${c}`} x={x + 6 + c * 10} y={HY - h + 10 + r * 22} width={5} height={9} fill="#ffd27a" /> : null,
            ),
          )}
        </g>
      );
    })}
  </g>
);
