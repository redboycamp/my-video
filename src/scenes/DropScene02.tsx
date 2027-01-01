import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame } from "remotion";
import { Cam, Sparks, shake } from "../components/dropFx";
import { GlassDrop, Shards, tailAt } from "../components/GlassDrop";
import { HitCar } from "../components/HitCar";
import { BENCH_Y, Lab } from "../components/Lab";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";
import { MS, S2, f } from "../dropTiming";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAR = f(MS.car) - S2;
const PINCH = f(MS.pinch) - S2;
const BOOM = f(MS.explode) - S2;
const STRIKE = 12;
const CRASH = CAR + 14;
const DY = BENCH_Y - 250; // centro de la cabeza, apoyada en el yunque

const Hammer: React.FC<{ t: number }> = ({ t }) => {
  const fall = interpolate(t, [2, STRIKE], [-1100, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const back = t < STRIKE ? 0 : spring({ frame: t - STRIKE, fps: 30, config: { damping: 7, mass: 0.8 } });
  return (
    <g transform={`translate(540 ${DY - 360 + fall - back * 330}) rotate(${-back * 24})`} stroke={OUTLINE} strokeWidth={14} strokeLinejoin="round">
      <rect x={-38} y={-620} width={76} height={560} rx={30} fill="#d98b3f" />
      <rect x={-210} y={-90} width={420} height={250} rx={36} fill="#6c7691" />
      <path d="M-165 -45H130" stroke="#c4cce0" strokeWidth={24} strokeLinecap="round" />
    </g>
  );
};

// Dos dedos que pellizcan la cola.
const Fingers: React.FC<{ gap: number }> = ({ gap }) => (
  <g stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round">
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * gap} 0) scale(${s} 1)`}>
        <path d="M0 -38Q0 -74 45 -74L460 -130V90L45 38Q0 34 0 -2Z" fill="#f2b285" />
        <path d="M14 -40Q40 -56 66 -44" fill="none" />
        <path d="M400 -140H700V110H400Z" fill="#2ec4b6" />
      </g>
    ))}
  </g>
);

export const DropScene02: React.FC = () => {
  const t = useCurrentFrame();
  const whip = interpolate(t, [0, 8], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const out = spring({ frame: t - CAR, fps: 30, config: { damping: 14, mass: 0.7 } });
  const [dx, dy] = shake(t, [[STRIKE, 55], [CRASH, 80], [BOOM, 90]]);
  const close = t >= PINCH; // corte seco a la cola

  if (close) {
    const [tx, ty] = tailAt(0.86);
    const k = t - BOOM;
    const gap = interpolate(t, [PINCH, PINCH + 16, BOOM], [230, 20, 12], clamp);
    const z = k < 0 ? 2.3 + (t - PINCH) * 0.012 : interpolate(k, [0, 8], [1.5, 0.72], { ...clamp, easing: Easing.out(Easing.quad) }) - Math.max(0, k - 8) * 0.002;
    const camX = 540 + (k < 0 ? tx : tx * 0.15);
    const camY = DY + (k < 0 ? ty : -120);
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920}>
          <SceneDefs />
          <Cam x={camX} y={camY} z={z} dx={dx} dy={dy} rot={k < 0 ? -6 + (t - PINCH) * 0.2 : 0}>
            <Lab t={t} />
            <g transform={`translate(540 ${DY})`}>
              {k < 0 ? (
                <>
                  <GlassDrop t={t} />
                  <g transform={`translate(${tx} ${ty})`}>
                    <Fingers gap={gap} />
                  </g>
                </>
              ) : (
                <>
                  <circle r={120 + k * 130} fill="none" stroke="#e9ffff" strokeWidth={Math.max(0, 60 - k * 4)} />
                  <Shards k={Math.min(k, 6) + Math.max(0, k - 6) * 0.35} n={320} speed={62} grow={0.25} />
                </>
              )}
            </g>
          </Cam>
          <rect width={1080} height={1920} fill="url(#vignette)" />
          {k >= 0 && k < 2 ? <rect width={1080} height={1920} fill="#fff" /> : null}
        </svg>
      </AbsoluteFill>
    );
  }

  const carY = interpolate(t, [CAR, CRASH], [-1500, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const rebound = t >= CRASH && t < CRASH + 16 ? Math.abs(Math.sin((t - CRASH) / 3)) * (16 - (t - CRASH)) * 5 : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <SceneDefs />
        <Cam x={540} y={DY - 180 - out * 300} z={1.2 - out * 0.5 + t * 0.0012} dx={dx} dy={dy - whip * 900}>
          <Lab t={t} />
          <g transform={`translate(540 ${DY})`}>
            <GlassDrop t={t} />
          </g>
          {t < CAR ? <Hammer t={t} /> : null}
          {t >= CAR ? (
            // coche volcado: el techo se abolla contra la lágrima (ROOF_Y = 1150, x = 500)
            <g transform={`translate(${540 - 500} ${DY - 185 + 1150 + carY - rebound}) scale(1 -1)`}>
              <HitCar hit={t - CRASH} shadow={false} />
            </g>
          ) : null}
          <Sparks k={t - STRIKE} x={540} y={DY - 190} color="#fff3c4" />
          <Sparks k={t - CRASH} x={540} y={DY - 185} color="#9fd0f5" n={80} seed="c" />
        </Cam>
        {/* barrido del whip-pan */}
        {whip > 0.02
          ? Array.from({ length: 22 }, (_, i) => <rect key={i} x={(i * 197) % 1080} y={(i * 331) % 1500} width={14} height={whip * 900} rx={7} fill="#ffe7b0" opacity={whip * 0.6} />)
          : null}
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
