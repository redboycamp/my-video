import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { F, project, range } from "./camera";
import { OUTLINE, Person } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Limb: React.FC<{ d: string; color: string; width?: number }> = ({ d, color, width = 54 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={OUTLINE} strokeWidth={width + 20} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
);

// Piernas bajo el torso de Person (los pies quedan en y = 760).
const Legs: React.FC = () => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <Limb d={`M${s * 60} 450 L${s * 75} 720`} color="#27406b" width={66} />
        <ellipse cx={s * 92} cy={742} rx={62} ry={28} fill="#f4f1ff" stroke={OUTLINE} strokeWidth={10} />
      </g>
    ))}
  </g>
);

// Coloca a un personaje de pie en el mundo; (0, 0) interno = centro de la cabeza.
const Standing: React.FC<{ x: number; z: number; height: number; cam: number; hop?: number; children: React.ReactNode }> = ({ x, z, height, cam, hop = 0, children }) => {
  if (z - cam < 1.5) return null;
  const s = (F * height) / (z - cam) / 920;
  const [px, py] = project([x, 0, z], cam);
  return (
    <g>
      <ellipse cx={px} cy={py} rx={200 * s} ry={45 * s} fill="#05031a" opacity={0.45} />
      <g transform={`translate(${px} ${py - (770 + hop) * s}) scale(${s})`}>{children}</g>
    </g>
  );
};

const Sparkler: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={90} fill="#ffd27a" opacity={0.55} filter="url(#blur40)" />
      {range(12).map((i) => (
        <path key={i} d={`M0 0L0 ${-40 - ((frame * 13 + i * 29) % 55)}`} transform={`rotate(${i * 30 + frame * 11})`} stroke="#fff2b0" strokeWidth={6} strokeLinecap="round" />
      ))}
    </g>
  );
};

// Vecinos celebrando a los lados.
export const Neighbors: React.FC<{ cam: number }> = ({ cam }) => {
  const frame = useCurrentFrame();
  const hop = (p: number) => Math.abs(Math.sin(frame / 5 + p)) * 55;
  const people = [
    { x: 3.9, z: 11.5, shirt: "#ff6b6b", hair: "#1f1410", skin: "#c68642", p: 0 },
    { x: -4.2, z: 10, shirt: "#ffd166", hair: "#b5541c", skin: "#f2b285", p: 1.7 },
    { x: -3.7, z: 14, shirt: "#8ecae6", hair: "#2b1a12", skin: "#8d5524", p: 3.1 },
  ];
  return (
    <g>
      {people.sort((a, b) => b.z - a.z).map((n) => (
        <Standing key={n.z} x={n.x} z={n.z} height={2.2} cam={cam} hop={hop(n.p)}>
          <Legs />
          <Person x={0} y={0} shirt={n.shirt} hair={n.hair} skin={n.skin} arms="up" mouth="grin" />
          <Sparkler x={n.x > 0 ? -195 : 195} y={-105} />
        </Standing>
      ))}
    </g>
  );
};

export const SHOOTER_X = -0.45;
export const SHOOTER_Z = 7.2;
export const SHOOTER_HEIGHT = 2.7;
// Boca del cañón en coordenadas locales del personaje.
export const MUZZLE = { x: 262, y: -300 };

// El vecino que dispara al cielo.
export const Shooter: React.FC<{ cam: number; shot: number }> = ({ cam, shot }) => {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [shot - 36, shot - 10], [0, 1], clamp);
  const up = lift * lift * (3 - 2 * lift);
  const recoil = frame >= shot ? interpolate(frame, [shot, shot + 3, shot + 18], [0, 48, 0], clamp) : 0;
  const hx = interpolate(up, [0, 1], [215, 262]);
  const hy = interpolate(up, [0, 1], [390, -100]) + recoil;
  return (
    <Standing x={SHOOTER_X} z={SHOOTER_Z} height={SHOOTER_HEIGHT} cam={cam}>
      <Legs />
      <Person x={0} y={0} shirt="#2ec4b6" arms="none" mouth={frame >= shot ? "open" : "grin"} look={up} />
      {/* brazo con vaso */}
      <Limb d="M-108 205 Q-215 280 -175 330" color="#2ec4b6" />
      <path d="M-215 285H-135L-148 390H-202Z" fill="#e5484d" stroke={OUTLINE} strokeWidth={10} />
      <circle cx={-172} cy={345} r={34} fill="#f2b285" stroke={OUTLINE} strokeWidth={10} />
      {/* brazo con pistola */}
      <Limb d={`M105 200 Q${interpolate(up, [0, 1], [190, 290])} ${interpolate(up, [0, 1], [310, 150])} ${hx} ${hy}`} color="#2ec4b6" />
      <g transform={`translate(${hx} ${hy}) rotate(${interpolate(up, [0, 1], [170, 0])})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
        <path d="M-30 -20V-185H30V-55L58 -45L48 -5Z" fill="#59627d" />
        <rect x={-14} y={-205} width={28} height={22} fill="#2b2d42" />
        <circle r={44} fill="#f2b285" />
        <path d="M-36 -8H10M-38 14H8" fill="none" />
      </g>
    </Standing>
  );
};
