import React from "react";
import { random } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";

export const BENCH_Y = 1500;

// Taller del vidriero: ladrillo, horno encendido, estantes, ventana nocturna y banco.
export const Lab: React.FC<{ t: number }> = ({ t }) => {
  const flame = 1 + Math.sin(t / 2.3) * 0.08 + Math.sin(t / 1.3) * 0.05;
  return (
    <g stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1552" />
          <stop offset="0.65" stopColor="#7a2f63" />
          <stop offset="1" stopColor="#c2553f" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d98b3f" />
          <stop offset="1" stopColor="#6e3516" />
        </linearGradient>
      </defs>
      <rect x={-700} y={-900} width={2480} height={3700} fill="url(#wall)" stroke="none" />
      {range(34).map((r) => (
        <path key={r} d={`M-700 ${-900 + r * 90}h2480 ${range(13).map((c) => `M${-700 + c * 200 + (r % 2) * 100} ${-900 + r * 90}v90`).join("")}`} stroke="#1a0a30" strokeWidth={6} opacity={0.35} fill="none" />
      ))}
      {/* ventana */}
      <rect x={70} y={170} width={330} height={420} rx={20} fill="#111a5c" />
      <circle cx={290} cy={290} r={52} fill="#fff1c9" stroke="none" />
      {range(18).map((i) => (
        <circle key={i} cx={90 + random(`ws${i}`) * 290} cy={190 + random(`wt${i}`) * 370} r={3 + Math.abs(Math.sin(t / 8 + i)) * 2} fill="#fff" stroke="none" />
      ))}
      <path d="M235 170V590M70 380H400" />
      {/* lámpara */}
      <path d="M760 -900V180" />
      <path d="M660 280Q670 180 760 180Q850 180 860 280Z" fill="#2ec4b6" />
      <ellipse cx={760} cy={285} rx={70} ry={26} fill="#fff3c4" />
      <path d="M690 290L420 1500H1100L830 290Z" fill="#ffe7a0" opacity={0.12} stroke="none" />
      {/* estantes con frascos */}
      {[760, 990].map((y, row) => (
        <g key={y}>
          {range(5).map((i) => {
            const h = 80 + random(`j${row}${i}`) * 80;
            return (
              <g key={i} transform={`translate(${30 + i * 76} ${y - h})`}>
                <rect width={56} height={h} rx={18} fill={["#6fe0d0", "#ff7fa8", "#ffc94d", "#b48cff"][(i + row) % 4]} />
                <rect x={12} y={-18} width={32} height={20} fill="#8a5018" />
                <path d={`M14 16V${h - 18}`} stroke="#fff" strokeWidth={8} opacity={0.6} />
              </g>
            );
          })}
          <rect x={-40} y={y} width={460} height={30} fill="url(#wood)" />
        </g>
      ))}
      {/* horno */}
      <path d="M790 1500V900Q790 780 925 780Q1060 780 1060 900V1500Z" fill="#a8462f" />
      <path d="M835 1200V990Q835 900 925 900Q1015 900 1015 990V1200Z" fill="#2a0d0d" />
      <ellipse cx={925} cy={1120} rx={140} ry={150} fill="#ff9d2e" opacity={0.5} stroke="none" filter="url(#blur40)" />
      <g transform={`translate(925 1195) scale(1 ${flame})`}>
        <path d="M-75 0Q-90 -110 -20 -220Q-10 -120 30 -160Q95 -80 72 0Z" fill="#ff8a2a" />
        <path d="M-40 0Q-40 -70 0 -130Q45 -60 38 0Z" fill="#ffd25e" stroke="none" />
      </g>
      {/* banco y yunque */}
      <rect x={-700} y={BENCH_Y} width={2480} height={90} fill="url(#wood)" />
      <rect x={-700} y={BENCH_Y + 90} width={2480} height={1400} fill="#4a2412" />
      {[80, 420, 760].map((x) => (
        <g key={x}>
          <rect x={x} y={BENCH_Y + 150} width={250} height={170} rx={14} fill="#7a3f1c" />
          <circle cx={x + 125} cy={BENCH_Y + 235} r={18} fill="#ffc94d" />
        </g>
      ))}
      <path d={`M300 ${BENCH_Y}L340 ${BENCH_Y - 60}H740L780 ${BENCH_Y}Z`} fill="#6c7691" />
    </g>
  );
};
