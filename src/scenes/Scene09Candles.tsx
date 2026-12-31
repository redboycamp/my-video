import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { Fireworks } from "../components/Fireworks";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";

// "She got ten birthdays. Someone's 'Happy New Year'… took the rest." (37,77 s a 42,19 s).
export const SCENE09_FRAMES = 133;
const OUT = 104; // "took the rest": se apagan las velas

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Diez velas en dos filas. [x, base]
const CANDLES: [number, number][] = [
  ...range(5).map((i): [number, number] => [380 + i * 80, 1085]),
  ...range(5).map((i): [number, number] => [340 + i * 100, 1150]),
];

const Candle: React.FC<{ t: number; x: number; y: number; i: number }> = ({ t, x, y, i }) => {
  const lit = 3 + i * 3.6; // se encienden una a una: se pueden contar
  const out = OUT + i * 1.2;
  const size = t < out ? interpolate(t, [lit, lit + 4], [0, 1], clamp) : 0;
  const flick = Math.sin(t * 0.9 + i * 2) * 5 + (random(`c${i}${Math.floor(t / 2)}`) - 0.5) * 6;
  const smoke = t - out;
  return (
    <g>
      <rect x={x - 14} y={y - 150} width={28} height={150} rx={8} fill={["#4fd1c5", "#ff7fa8", "#a58cf0"][i % 3]} stroke={OUTLINE} strokeWidth={8} />
      <path d={`M${x - 14} ${y - 110}l28 -24M${x - 14} ${y - 55}l28 -24`} stroke="#fff4e4" strokeWidth={8} />
      <path d={`M${x} ${y - 152}v-18`} stroke={OUTLINE} strokeWidth={7} />
      {size > 0 ? (
        <g transform={`translate(${x} ${y - 170}) scale(${size})`}>
          <circle cy={-30} r={70} fill="#ffb347" opacity={0.4} filter="url(#blur40)" />
          <path d={`M0 8C-30 -10 -18 -40 ${flick} -78C18 -40 30 -10 0 8Z`} fill="#ff9a3c" />
          <path d={`M0 4C-14 -6 -10 -24 ${flick * 0.5} -44C10 -24 14 -6 0 4Z`} fill="#fff2b0" />
        </g>
      ) : null}
      {smoke > 0
        ? range(12).map((k) => {
            const q = smoke - k * 2;
            return q > 0 ? <circle key={k} cx={x + Math.sin(q / 5 + i) * (4 + q * 1.3)} cy={y - 175 - q * 11} r={8 + q * 0.9} fill="#d8d0f0" opacity={Math.max(0, 0.34 - q / 130)} filter="url(#blur8)" /> : null;
          })
        : null}
    </g>
  );
};

export const Scene09Candles: React.FC = () => {
  const t = useCurrentFrame();
  const light = interpolate(t, [0, 38, OUT, OUT + 14], [0.15, 1, 1, 0], clamp);
  const zoom = interpolate(t, [0, OUT, SCENE09_FRAMES], [1.14, 1, 1.05], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <clipPath id="ventana">
          <rect x={190} y={170} width={700} height={620} rx={24} />
        </clipPath>
        <g transform={`translate(540 1100) scale(${zoom}) translate(-540 -1100)`}>
          {/* pared */}
          <rect x={-100} y={-100} width={1280} height={2100} fill="#3a2860" />
          {range(14).map((i) => (
            <rect key={i} x={-60 + i * 92} y={-100} width={40} height={2100} fill="#432f6c" />
          ))}
          {/* ventana con fuegos a lo lejos */}
          <g clipPath="url(#ventana)">
            <rect x={190} y={170} width={700} height={620} fill="#0b0f38" />
            <g transform="translate(190 170) scale(0.65)">
              <Sequence from={-20} layout="none">
                <Fireworks />
              </Sequence>
              <Sequence from={58} layout="none">
                <Fireworks />
              </Sequence>
            </g>
            {range(9).map((i) => (
              <rect key={i} x={190 + i * 80} y={790 - 90 - random(`e${i}`) * 110} width={74} height={220} fill="#1d1a52" />
            ))}
          </g>
          <g stroke={OUTLINE} strokeWidth={12} fill="none">
            <rect x={190} y={170} width={700} height={620} rx={24} />
            <path d="M540 170V790M190 480H890" />
            <path d="M160 800H920V840H160Z" fill="#d18a4f" />
          </g>
          {/* cortinas */}
          {[-1, 1].map((s) => (
            <path key={s} d={`M${540 + s * 470} 120Q${540 + s * 330} 450 ${540 + s * 420} 870H${540 + s * 560}V120Z`} fill="#c4496b" stroke={OUTLINE} strokeWidth={10} />
          ))}
          <circle cx={540} cy={980} r={560} fill="#ffb35c" opacity={0.32 * light} filter="url(#blur40)" />
          {/* mesa */}
          <g stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round">
            <path d="M-100 1500H1180V2100H-100Z" fill="#8a4f3a" />
            <path d="M-100 1440H1180V1520H-100Z" fill="#d18a4f" />
            {/* plato y pastel */}
            <ellipse cx={540} cy={1455} rx={400} ry={55} fill="#c9c4de" />
            <path d="M230 1140V1420Q540 1520 850 1420V1140Z" fill="#ffd9e4" />
            <ellipse cx={540} cy={1125} rx={310} ry={80} fill="#fff4e4" />
            <path d="M230 1140Q270 1260 310 1170Q350 1300 400 1190Q450 1270 500 1200Q550 1320 610 1200Q660 1270 710 1190Q750 1300 790 1170Q830 1240 850 1140Q760 1215 540 1208Q320 1215 230 1140Z" fill="#ff7fa8" />
            <path d="M232 1340Q540 1440 848 1340" fill="none" stroke="#4fd1c5" strokeWidth={26} />
            {/* gorrito de fiesta */}
            <path d="M880 1470L960 1280L1050 1470Q965 1500 880 1470Z" fill="#4fd1c5" />
            <circle cx={960} cy={1275} r={26} fill="#ffd166" />
          </g>
          {CANDLES.map(([x, y], i) => (
            <Candle key={i} t={t} x={x} y={y} i={i} />
          ))}
        </g>
        {/* la habitación queda a oscuras */}
        <rect width={1080} height={1920} fill="#050a26" opacity={0.42 * (1 - light)} />
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
