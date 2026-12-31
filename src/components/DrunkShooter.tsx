import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { range } from "./camera";
import { Limb } from "./Characters";
import { OUTLINE, Person } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SKIN = "#f2b285";
const SHIRT = "#2ec4b6";
export const FIRE = 80; // dispara torcido

// Ángulo del arma en grados (0 = recto al cielo): cada vez más errático, acaba en 48.
const aimAt = (t: number) =>
  interpolate(t, [0, 30, 40, 50, 60, 70, 78], [0, 4, -24, 34, -30, 56, 48], clamp);

// El mismo vecino, después de seis tragos. (0, 0) = centro de la cabeza.
export const DrunkShooter: React.FC = () => {
  const t = useCurrentFrame();
  const drunk = interpolate(t, [0, 45], [0.2, 1], clamp);
  const sway = Math.sin(t / 6.5) * 11 * drunk;
  const aim = aimAt(t);
  const recoil = t >= FIRE ? interpolate(t, [FIRE, FIRE + 3, FIRE + 12], [0, 55, 10], clamp) : 0;
  const rad = (aim * Math.PI) / 180;
  const hx = 230 + Math.sin(rad) * 170 - Math.sin(rad) * recoil;
  const hy = -70 + (1 - Math.cos(rad)) * 140 + Math.cos(rad) * recoil;
  const lid = interpolate(t, [6, 40], [0.15, 0.55], clamp);
  return (
    <g transform={`rotate(${sway} 0 700)`}>
      <Person x={0} y={0} shirt={SHIRT} arms="none" mouth={t >= FIRE ? "open" : "grin"} look={-0.2} />
      {/* párpados caídos, mejillas y nariz rojas */}
      {[-55, 55].map((cx, i) => {
        const h = 92 * Math.min(0.8, lid + i * 0.12);
        return (
          <g key={cx}>
            <clipPath id={`lid${i}`}>
              <circle cx={cx} cy={0} r={42} />
            </clipPath>
            <g clipPath={`url(#lid${i})`}>
              <rect x={cx - 50} y={-46} width={100} height={h} fill={SKIN} />
              <path d={`M${cx - 50} ${-46 + h}h100`} stroke={OUTLINE} strokeWidth={10} />
            </g>
            <circle cx={cx} cy={0} r={46} fill="none" stroke={OUTLINE} strokeWidth={10} />
            <ellipse cx={cx * 1.7} cy={56} rx={28} ry={18} fill="#ff5a5f" opacity={0.65 * drunk} />
          </g>
        );
      })}
      <ellipse cx={0} cy={40} rx={20} ry={16} fill="#ff7b6b" stroke={OUTLINE} strokeWidth={7} />
      {/* vaso en la otra mano, derramándose */}
      <Limb d="M-108 205 Q-250 300 -235 150" color={SHIRT} />
      <g transform={`translate(-240 105) rotate(${-sway * 3})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
        <path d="M-40 -55H40L27 55H-27Z" fill="#e5484d" />
        <ellipse cy={-55} rx={40} ry={9} fill="#ffd166" strokeWidth={7} />
        <circle cx={12} cy={15} r={34} fill={SKIN} />
      </g>
      {range(6).map((i) => {
        const k = (t + i * 5) % 22;
        return <ellipse key={i} cx={-280 - k * 3 - i * 6} cy={40 + k * k * 0.9} rx={9} ry={14} fill="#ffd166" opacity={drunk * (1 - k / 22)} />;
      })}
      {/* brazo con pistola */}
      <Limb d={`M105 200 Q290 ${170 + aim} ${hx} ${hy}`} color={SHIRT} />
      <g transform={`translate(${hx} ${hy}) rotate(${aim})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
        {/* línea de tiro que baila */}
        <path d="M0 -240V-900" stroke="#ff5a5f" strokeWidth={14} strokeDasharray="34 34" strokeLinecap="round" opacity={t < FIRE ? interpolate(t, [28, 40], [0, 0.9], clamp) : 0} />
        <path d="M-22 -30L30 -40L66 48L24 66Z" fill="#3a3348" />
        <path d="M30 -82Q74 -74 62 -34L34 -30" fill="none" />
        <path d="M-28 -28V-182L-18 -196H22L30 -182V-28Z" fill="#6c7691" />
        <path d="M-15 -180V-96" fill="none" stroke="#c4cce0" strokeWidth={9} strokeLinecap="round" />
        <rect x={-9} y={-213} width={18} height={17} fill="#2b2d42" strokeWidth={6} />
        <circle r={44} fill={SKIN} />
        <path d="M-36 -8H10M-38 14H8" fill="none" />
        {t >= FIRE ? (
          <g>
            {t < FIRE + 8 ? (
              <path
                transform="translate(0 -270)"
                d={"M" + range(20).map((i) => {
                  const a = (i / 20) * Math.PI * 2;
                  const r = (i % 2 ? 45 : 160) * (1 - (t - FIRE) / 13);
                  return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
                }).join("L") + "Z"}
                fill="#fff2b0"
              />
            ) : null}
            <path d={`M0 -220V${-220 - (t - FIRE) * 150}`} stroke="#ffb347" strokeWidth={30} strokeLinecap="round" filter="url(#blur8)" />
            <path d={`M0 -220V${-220 - (t - FIRE) * 150}`} stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
      {/* estrellitas de mareo */}
      {range(4).map((i) => {
        const a = t / 6 + (i * Math.PI) / 2;
        return (
          <path
            key={i}
            transform={`translate(${Math.cos(a) * 190} ${-195 + Math.sin(a) * 45}) scale(${0.8 + 0.25 * Math.sin(a)})`}
            d="M0 -30L9 -9L30 0L9 9L0 30L-9 9L-30 0L-9 -9Z"
            fill="#ffd166"
            stroke={OUTLINE}
            strokeWidth={6}
            opacity={interpolate(t, [20, 34], [0, 1], clamp)}
          />
        );
      })}
    </g>
  );
};
