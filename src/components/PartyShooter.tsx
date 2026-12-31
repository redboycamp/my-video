import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Legs, Limb } from "./Characters";
import { OUTLINE, Person } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SKIN = "#f2b285";
const SHIRT = "#2ec4b6";

const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
    <path d="M-40 -55H40L27 55H-27Z" fill="#e5484d" />
    <ellipse cy={-55} rx={40} ry={9} fill="#fff" strokeWidth={7} />
    <circle cx={14} cy={12} r={34} fill={SKIN} />
  </g>
);

// De frente: se ríe, brinda y baja la pistola sin darle importancia.
const Front: React.FC<{ frame: number }> = ({ frame }) => {
  const drop = interpolate(frame, [0, 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const toast = interpolate(frame, [8, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const laugh = Math.sin(frame * 1.3) * 7;
  const gx = interpolate(drop, [0, 1], [262, 170]);
  const gy = interpolate(drop, [0, 1], [-100, 420]);
  const cx = interpolate(toast, [0, 1], [-248, -250]);
  const cy = interpolate(toast, [0, 1], [320, 20]);
  return (
    <g>
      <Legs />
      <g transform={`translate(0 ${laugh})`}>
        <Person x={0} y={0} shirt={SHIRT} arms="none" mouth="grin" look={0.3} />
        <Limb d={`M-108 205 Q-230 ${interpolate(toast, [0, 1], [345, 280])} ${cx + 8} ${cy + 20}`} color={SHIRT} />
        <Cup x={cx} y={cy} />
        <Limb d={`M105 200 Q${interpolate(drop, [0, 1], [290, 215])} ${interpolate(drop, [0, 1], [150, 300])} ${gx} ${gy}`} color={SHIRT} />
        <g transform={`translate(${gx} ${gy}) rotate(${drop * 180})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
          <path d="M-22 -30L30 -40L66 48L24 66Z" fill="#3a3348" />
          <path d="M-28 -28V-182L-18 -196H22L30 -182V-28Z" fill="#6c7691" />
          <circle r={44} fill={SKIN} />
        </g>
      </g>
    </g>
  );
};

// De espaldas: se va a la fiesta, ya olvidado del disparo.
const Back: React.FC<{ frame: number }> = ({ frame }) => {
  const step = Math.sin(frame / 2.6);
  return (
    <g stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((s) => {
        const lift = Math.max(0, step * s) * 70;
        return (
          <g key={s}>
            <Limb d={`M${s * 60} 450 L${s * 72} ${720 - lift}`} color="#27406b" width={66} />
            <ellipse cx={s * 80} cy={742 - lift} rx={52} ry={28} fill="#f4f1ff" />
          </g>
        );
      })}
      <g transform={`translate(0 ${-Math.abs(step) * 22})`}>
        <Limb d={`M105 200 Q205 300 185 ${400 + step * 25}`} color={SHIRT} />
        <circle cx={185} cy={405 + step * 25} r={34} fill={SKIN} />
        <path d="M-130 470L-120 200Q-100 120 0 120Q100 120 120 200L130 470Z" fill={SHIRT} />
        <Limb d="M-108 205 Q-235 250 -225 60" color={SHIRT} />
        <Cup x={-232} y={20} />
        {[-1, 1].map((s) => (
          <circle key={s} cx={s * 136} cy={14} r={28} fill={SKIN} />
        ))}
        <circle r={140} fill="#4a2412" />
        <path d="M-70 -90Q0 -135 80 -80M-95 -20Q0 -60 100 -10" fill="none" stroke="#6b3a1f" />
      </g>
    </g>
  );
};

export const TURN = 26;

// (x, pies) y escala en pantalla: de la posición final de la Escena 1 hasta la puerta de la casa.
export const PartyShooter: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [TURN, 58], [0, 1], { ...clamp, easing: Easing.in(Easing.sin) });
  const x = interpolate(walk, [0, 1], [477, 800]);
  const foot = interpolate(walk, [0, 1], [1891, 1500]);
  const s = interpolate(walk, [0, 1], [0.79, 0.34]);
  const flip = interpolate(frame, [TURN - 4, TURN, TURN + 4], [1, 0.15, 1], clamp);
  return (
    <g>
      <ellipse cx={x} cy={foot} rx={200 * s} ry={45 * s} fill="#05031a" opacity={0.45} />
      <g transform={`translate(${x} ${foot - 770 * s}) scale(${s * flip} ${s})`}>
        {frame < TURN ? <Front frame={frame} /> : <Back frame={frame} />}
      </g>
    </g>
  );
};
