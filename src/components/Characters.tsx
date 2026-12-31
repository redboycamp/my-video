import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { F, project, range } from "./camera";
import { OUTLINE, Person } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Limb: React.FC<{ d: string; color: string; width?: number }> = ({ d, color, width = 54 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={OUTLINE} strokeWidth={width + 20} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
);

// Piernas bajo el torso de Person (los pies quedan en y = 760).
export const Legs: React.FC = () => (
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
const Standing: React.FC<{ x: number; z: number; height: number; cam: number; hop?: number; footY?: number; children: React.ReactNode }> = ({ x, z, height, cam, hop = 0, footY, children }) => {
  if (z - cam < 1.5) return null;
  const s = (F * height) / (z - cam) / 920;
  const [px, ground] = project([x, 0, z], cam);
  const py = footY ?? ground;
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
    { x: 3.2, z: 11.5, shirt: "#ff6b6b", hair: "#1f1410", skin: "#c68642", p: 0 },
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
export const SHOOTER_HEIGHT = 3.4;
// Los pies del tirador quedan en el borde inferior del lienzo (compensa el zoom de 1.04).
export const SHOOTER_FOOT_Y = 1891;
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
    <Standing x={SHOOTER_X} z={SHOOTER_Z} height={SHOOTER_HEIGHT} cam={cam} footY={SHOOTER_FOOT_Y}>
      <Legs />
      <Person x={0} y={0} shirt="#2ec4b6" arms="none" mouth={frame >= shot ? "open" : "grin"} look={up} />
      {/* brazo con vaso */}
      <Limb d="M-108 205 Q-185 345 -242 322" color="#2ec4b6" />
      <path d="M-300 262H-220L-233 372H-287Z" fill="#e5484d" stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round" />
      <ellipse cx={-260} cy={262} rx={40} ry={9} fill="#fff" stroke={OUTLINE} strokeWidth={7} />
      <circle cx={-248} cy={325} r={34} fill="#f2b285" stroke={OUTLINE} strokeWidth={10} />
      <path d="M-270 312H-236M-272 332H-238" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
      {/* brazo con pistola */}
      <Limb d={`M105 200 Q${interpolate(up, [0, 1], [190, 290])} ${interpolate(up, [0, 1], [310, 150])} ${hx} ${hy}`} color="#2ec4b6" />
      <g transform={`translate(${hx} ${hy}) rotate(${interpolate(up, [0, 1], [170, 0])})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
        {/* empuñadura, guardamonte, corredera y miras */}
        <path d="M-22 -30L30 -40L66 48L24 66Z" fill="#3a3348" />
        <path d="M30 -82Q74 -74 62 -34L34 -30" fill="none" />
        <path d="M34 -70Q48 -56 38 -44" fill="none" strokeWidth={7} />
        <path d="M-28 -28V-182L-18 -196H22L30 -182V-28Z" fill="#6c7691" />
        <path d="M-15 -180V-96" fill="none" stroke="#c4cce0" strokeWidth={9} strokeLinecap="round" />
        <path d="M2 -182V-112H30" fill="none" strokeWidth={6} />
        <path d="M-2 -76L26 -84M-2 -58L26 -66M-2 -40L26 -48" fill="none" strokeWidth={6} />
        <rect x={-9} y={-213} width={18} height={17} fill="#2b2d42" strokeWidth={6} />
        <circle r={44} fill="#f2b285" />
        <path d="M-36 -8H10M-38 14H8" fill="none" />
      </g>
    </Standing>
  );
};
