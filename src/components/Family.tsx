import React from "react";
import { useCurrentFrame } from "remotion";
import { range } from "./camera";
import { Legs, Limb } from "./Characters";
import { OUTLINE, Person } from "./Person";

const SKIN = "#c68642";

export const SparklerTip: React.FC<{ x: number; y: number; power?: number }> = ({ x, y, power = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${power})`}>
      <circle r={120} fill="#ffd27a" opacity={0.55} filter="url(#blur40)" />
      {range(14).map((i) => (
        <path key={i} d={`M0 0L0 ${-45 - ((frame * 13 + i * 29) % 70)}`} transform={`rotate(${i * 26 + frame * 11})`} stroke="#fff2b0" strokeWidth={8} strokeLinecap="round" />
      ))}
      <circle r={14} fill="#fff" />
    </g>
  );
};

// Papá y mamá celebrando. (0, 0) = suelo entre los pies.
export const Parent: React.FC<{ mom?: boolean; face: number }> = ({ mom = false, face }) => {
  const frame = useCurrentFrame();
  const shirt = mom ? "#ff6b6b" : "#ffd166";
  const hair = mom ? "#2b1a12" : "#1f1410";
  const bob = Math.sin(frame / 7 + (mom ? 2 : 0)) * 12;
  return (
    <g>
      <ellipse rx={190} ry={36} fill="#05031a" opacity={0.45} />
      <g transform={`translate(0 ${-770 + bob})`}>
        <Legs />
        {mom ? <path d="M-150 20Q-175 240 -100 250L100 250Q175 240 150 20Z" fill={hair} stroke={OUTLINE} strokeWidth={10} /> : null}
        <Person x={0} y={0} shirt={shirt} hair={hair} skin={SKIN} arms="none" mouth="grin" />
        {/* brazo libre y brazo con bengala hacia la niña */}
        <Limb d={`M${-face * 105} 200Q${-face * 190} 320 ${-face * 150} 400`} color={shirt} />
        <circle cx={-face * 150} cy={405} r={34} fill={SKIN} stroke={OUTLINE} strokeWidth={10} />
        <Limb d={`M${face * 105} 200Q${face * 250} 200 ${face * 250} ${60 + bob}`} color={shirt} />
        <circle cx={face * 250} cy={55 + bob} r={34} fill={SKIN} stroke={OUTLINE} strokeWidth={10} />
        <path d={`M${face * 250} ${50 + bob}l${face * 30} -110`} stroke="#c9c4de" strokeWidth={9} />
        <SparklerTip x={face * 280} y={-60 + bob} power={0.75} />
      </g>
    </g>
  );
};

// La niña, de espaldas y genérica (sin rostro). (0, 0) = suelo. Dibuja círculos con su bengala.
export const Girl: React.FC = () => {
  const frame = useCurrentFrame();
  const a = frame / 6;
  const hx = 250 + Math.cos(a) * 60;
  const hy = -40 + Math.sin(a) * 60;
  const hop = Math.abs(Math.sin(frame / 8)) * 22;
  return (
    <g>
      <ellipse rx={170} ry={34} fill="#05031a" opacity={0.45} />
      <g transform={`translate(0 ${-640 - hop})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
        {[-1, 1].map((s) => (
          <g key={s}>
            <Limb d={`M${s * 50} 420L${s * 56} 600`} color={SKIN} width={46} />
            <ellipse cx={s * 62} cy={620} rx={46} ry={26} fill="#f4f1ff" />
          </g>
        ))}
        <Limb d="M-85 190Q-190 260 -170 350" color={SKIN} width={42} />
        <path d="M-95 140Q0 100 95 140L170 450Q0 500 -170 450Z" fill="#4fd1c5" />
        <path d="M-118 330Q0 360 118 330" fill="none" stroke="#fff4e4" strokeWidth={22} />
        {/* trazo de luz de la bengala */}
        <path d={"M" + range(16).map((i) => {
          const q = a - i * 0.24;
          return `${250 + Math.cos(q) * 60 + 30} ${-40 + Math.sin(q) * 60 - 100}`;
        }).join("L")} fill="none" stroke="#ffe9a8" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
        <Limb d={`M85 190Q210 170 ${hx} ${hy}`} color={SKIN} width={42} />
        <path d={`M${hx} ${hy}l30 -100`} stroke="#c9c4de" strokeWidth={9} />
        <SparklerTip x={hx + 30} y={hy - 100} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <circle cx={s * 150} cy={-60} r={66} fill="#3b2012" />
            <circle cx={s * 108} cy={-36} r={20} fill="#ff8fa3" />
          </g>
        ))}
        <circle r={140} fill="#3b2012" />
        <path d="M0 -138V60M-60 -80Q-20 -110 0 -138Q20 -110 60 -80" fill="none" stroke="#5a3522" />
      </g>
    </g>
  );
};
