import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { range } from "./camera";
import { Limb } from "./Characters";
import { OUTLINE, Person } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const SHOOT_X = 300;
export const TARGET_X = 5400;
export const BLOCK = 900;
const COLORS = ["#ff8fa3", "#4fd1c5", "#ffb066", "#a58cf0", "#ffd666", "#6cb8ff"];

const House: React.FC<{ x: number; w: number; h: number; color: string; seed: string }> = ({ x, w, h, color, seed }) => (
  <g transform={`translate(${x} 0)`} stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round">
    <rect y={-h} width={w} height={h} fill={color} />
    <rect x={w * 0.25} y={-h - 45} width={w * 0.5} height={45} fill={color} />
    <rect x={-10} y={-h - 8} width={w + 20} height={22} fill="#fff4e4" />
    {range(Math.floor((h - 150) / 120)).map((r) =>
      [0.16, 0.6].map((c) => (
        <rect key={`${r}${c}`} x={w * c} y={-h + 50 + r * 120} width={w * 0.24} height={70} fill={random(`${seed}${r}${c}`) > 0.3 ? "#ffd772" : "#2b2660"} strokeWidth={8} />
      )),
    )}
    <rect x={w * 0.38} y={-110} width={w * 0.24} height={110} fill="#173f5f" />
    <rect y={-h} width={w} height={h} fill="#0d0830" opacity={0.22} stroke="none" />
  </g>
);

// Cuadras vistas de lado, con la fiesta del tirador a la izquierda y un patio lejano a la derecha.
// (0, 0) = suelo al inicio. `lit`: cuántas cuadras ya cruzó la bala.
export const BlockCity: React.FC<{ lit: number }> = ({ lit }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {range(26).map((i) => {
        const h = 350 + random(`sk${i}`) * 700;
        return <rect key={i} x={-900 + i * 300} y={-h - 120} width={250} height={h + 120} fill={i % 2 ? "#29216a" : "#1f1b58"} />;
      })}
      {range(8).map((b) =>
        range(3).map((n) => {
          const x = b * BLOCK - 800 + n * 260;
          // huecos para el tirador y para el patio
          if (Math.abs(x + 115 - SHOOT_X) < 250 || Math.abs(x + 115 - TARGET_X) < 330) return null;
          return <House key={`${b}${n}`} x={x} w={230} h={420 + random(`hh${b}${n}`) * 480} color={COLORS[(b * 3 + n) % COLORS.length]} seed={`bh${b}${n}`} />;
        }),
      )}
      <rect x={-1500} y={0} width={9000} height={4000} fill="#1d1a52" />
      <rect x={-1500} y={0} width={9000} height={46} fill="#978bab" />
      {range(9).map((b) => {
        const x = b * BLOCK - 800;
        return (
          <g key={b}>
            <rect x={x + 780} y={0} width={110} height={230} fill="#453a70" />
            <path d={`M${x + 835} 30v40m0 40v40m0 40v30`} stroke="#ffd166" strokeWidth={14} />
            <path d={`M${x + 770} 0V-330h-60`} stroke={OUTLINE} strokeWidth={18} fill="none" />
            <circle cx={x + 710} cy={-320} r={70} fill="#ffd27a" opacity={0.35} />
            <circle cx={x + 710} cy={-320} r={24} fill="#fff1c9" />
          </g>
        );
      })}
      {/* cada cuadra cruzada se ilumina */}
      {range(6).map((i) => (
        <rect key={i} x={SHOOT_X + i * 850 + 20} y={80} width={800} height={90} rx={45} fill="#ffc14d" opacity={interpolate(lit - i, [0, 0.6], [0, 1], clamp)} />
      ))}

      {/* el tirador, brindando */}
      <g transform={`translate(${SHOOT_X} -616) scale(0.8)`}>
        <Limb d="M-60 450L-75 720" color="#27406b" width={66} />
        <Limb d="M60 450L75 720" color="#27406b" width={66} />
        <Limb d="M105 200 Q290 150 262 -100" color="#2ec4b6" />
        <Person x={0} y={0} shirt="#2ec4b6" arms="none" mouth="grin" />
      </g>

      {/* patio cálido donde va a caer */}
      <g transform={`translate(${TARGET_X} 0)`}>
        <ellipse cy={-190} rx={420} ry={300} fill="#ffb35c" opacity={0.3} filter="url(#blur40)" />
        <path d="M-320 0V-150M-260 0V-150M260 0V-150M320 0V-150M-340 -110H-230M230 -110H340" stroke="#fff4e4" strokeWidth={24} />
        {[
          { x: -200, s: 0.66, shirt: "#ffd166", hair: "#1f1410" },
          { x: 205, s: 0.66, shirt: "#ff6b6b", hair: "#4a2412" },
          { x: 5, s: 0.48, shirt: "#a58cf0", hair: "#b5541c" },
        ].map((p, i) => (
          <g key={p.x} transform={`translate(${p.x} ${-470 * p.s - Math.abs(Math.sin(frame / 8 + i)) * 14}) scale(${p.s})`}>
            <Person x={0} y={0} shirt={p.shirt} hair={p.hair} skin="#c68642" arms="up" mouth="grin" />
          </g>
        ))}
        {range(10).map((i) => (
          <path key={i} d={`M0 0V${-50 - ((frame * 11 + i * 31) % 60)}`} transform={`translate(110 -420) rotate(${i * 36 + frame * 9})`} stroke="#fff2b0" strokeWidth={9} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};
