import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";

// "A 9 millimeter can climb about 4,000 feet. That's almost three Empire State Buildings!" (8,16 s a 13,63 s).
export const SCENE03_FRAMES = 164;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BX = 380; // columna de la bala
const GROUND = 1800; // la bala sale desde abajo
const TOP = 540; // su punta queda justo debajo de la cima de la pila
const STACK_X = 800;
const TIER = 550; // cada torre: 3 × 550 px, como 3 Empire State
const FEET_1000 = 379; // 1 000 pies a esta escala

// Torre tipo Empire State: base ancha, escalonada y con aguja.
const Tower: React.FC<{ base: number; seed: string }> = ({ base, seed }) => {
  const h = TIER;
  const w = 220;
  const x = STACK_X;
  const lit = range(40).filter((i) => random(`${seed}${i}`) > 0.4);
  return (
    <g stroke={OUTLINE} strokeWidth={8} strokeLinejoin="round">
      <rect x={x - w / 2} y={base - h * 0.62} width={w} height={h * 0.62} fill="#6c6aa8" />
      <rect x={x - w * 0.32} y={base - h * 0.84} width={w * 0.64} height={h * 0.22} fill="#7d7bb8" />
      <rect x={x - w * 0.14} y={base - h * 0.9} width={w * 0.28} height={h * 0.06} fill="#8d8bc6" />
      <path d={`M${x - 10} ${base - h * 0.9} L${x} ${base - h * 0.98} L${x + 10} ${base - h * 0.9} Z`} fill="#c9c4e8" />
      {lit.map((i) => (
        <rect key={i} x={x - w / 2 + 18 + (i % 5) * 38} y={base - h * 0.6 + 14 + Math.floor(i / 5) * 40} width={14} height={20} fill="#ffd27a" stroke="none" />
      ))}
    </g>
  );
};

// La bala vista de frente: punta arriba, latón brillante.
const Bullet: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t / 5) * 1.5}) scale(0.62)`} stroke={OUTLINE} strokeWidth={14} strokeLinejoin="round">
    <path d="M-120 260V-40Q-116 -260 0 -340Q116 -260 120 -40V260Z" fill="url(#brassC)" />
    <path d="M-120 225H120V270H-120Z" fill="#8a5018" stroke="none" />
    <path d="M-70 30V-60Q-64 -190 -14 -262" fill="none" stroke="#fff6d8" strokeWidth={20} strokeLinecap="round" />
  </g>
);

export const Scene03Rise: React.FC = () => {
  const t = useCurrentFrame();
  const rise = interpolate(t, [0, 150], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const hover = t > 150 ? Math.sin((t - 150) / 4) * 3 : 0;
  const y = interpolate(rise, [0, 1], [GROUND, TOP]) + hover;
  const bx = BX + Math.sin(t / 6) * 5;
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <defs>
          <linearGradient id="nightC" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#020314" />
            <stop offset="0.55" stopColor="#1a1f6e" />
            <stop offset="1" stopColor="#6a3d8f" />
          </linearGradient>
          <linearGradient id="brassC" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7a4312" />
            <stop offset="0.35" stopColor="#ffd97a" />
            <stop offset="0.6" stopColor="#e9a23b" />
            <stop offset="1" stopColor="#6b3810" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#nightC)" />
        {range(160).map((i) => (
          <circle
            key={i}
            cx={random(`s3x${i}`) * 1080}
            cy={(random(`s3y${i}`) * 1920 + t * (2 + random(`s3v${i}`) * 5)) % 1920}
            r={1 + random(`s3r${i}`) * 2.2}
            fill="#fff"
            opacity={0.35 + 0.5 * Math.abs(Math.sin(t / 9 + i))}
          />
        ))}

        {/* escala de altura: cada marca es 1 000 pies */}
        {[1, 2, 3, 4].map((k) => (
          <path key={k} d={`M${STACK_X - 160} ${1900 - FEET_1000 * k}H${STACK_X - 110}`} stroke="#ffe9a8" strokeWidth={6} strokeLinecap="round" />
        ))}

        {/* pila de tres Empire State */}
        <Tower base={1900} seed="a" />
        <Tower base={1350} seed="b" />
        <Tower base={800} seed="c" />

        {/* suelo de la calle */}
        <rect x={-20} y={1840} width={1120} height={100} fill="#2a1d4a" />
        {range(9).map((i) => (
          <circle key={i} cx={60 + i * 120} cy={1840} r={10} fill="#ffd27a" filter="url(#blur8)" />
        ))}

        {/* estela de humo y fuego bajo la bala */}
        <path d={`M${bx} ${y + 170}L${bx} ${y + 900}`} stroke="#ffb347" strokeWidth={26} strokeLinecap="round" filter="url(#blur8)" opacity={0.7} />
        <path d={`M${bx} ${y + 170}L${bx} ${y + 700}`} stroke="#fff3c4" strokeWidth={6} strokeLinecap="round" />
        <Bullet x={bx} y={y} t={t} />

        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
