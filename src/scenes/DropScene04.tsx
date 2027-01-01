import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame } from "remotion";
import { Bullet } from "../components/Bullet";
import { range } from "../components/camera";
import { Cam, Sparks, shake } from "../components/dropFx";
import { GlassDrop, R, Shards, tailAt } from "../components/GlassDrop";
import { Lab } from "../components/Lab";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";
import { MS, S4, TOTAL, f } from "../dropTiming";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LEN = TOTAL - S4;
const HIT = 30;
const DIES = f(MS.dies) - S4;
const WAVE = f(MS.wave) - S4;
const BREAK = f(MS.still) - S4 - 8;

// Cámara súper lenta: la bala se desintegra, la onda recorre el cuerpo y parte la cola.
export const DropScene04: React.FC = () => {
  const t = useCurrentFrame();
  const bx = interpolate(t, [0, HIT], [-520, -R - 110], clamp);
  const crush = interpolate(t, [HIT, DIES + 16], [0, 1], clamp);
  const wave = interpolate(t, [WAVE, BREAK], [0, 0.95], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const follow = interpolate(t, [WAVE, WAVE + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const out = spring({ frame: t - BREAK, fps: 30, config: { damping: 16 } });
  const [wx, wy] = tailAt(wave);
  const focus = follow * (1 - out);
  const [dx, dy] = shake(t, [[HIT, 35], [DIES, 20], [BREAK, 90]]);
  const z = 1.25 + t * 0.0016 + focus * 0.7 - out * 0.55;
  const k = t - BREAK;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <SceneDefs />
        <Cam x={560 + wx * focus} y={1060 + wy * focus - (1 - focus) * 60} z={z} dx={dx} dy={dy} rot={-3 + t * 0.03}>
          <Lab t={t * 0.25} />
          <g transform="translate(560 1080)">
            {k < 0 ? (
              <>
                <GlassDrop t={t * 0.3} wave={t >= WAVE ? wave : -1} amp={34} />
                {/* la bala se aplasta y se parte en pedazos */}
                {crush < 1 ? (
                  <g transform={`translate(${bx + crush * 70} 30) scale(${1 - crush * 0.7} ${1 + crush * 0.35})`} opacity={1 - crush}>
                    <g transform="rotate(90) scale(0.42)">
                      <Bullet t={t * 0.2} />
                    </g>
                  </g>
                ) : null}
                {t >= HIT
                  ? range(46).map((i) => {
                      const a = Math.PI * (0.5 + random(`fa${i}`));
                      const d = (t - HIT) * (2 + random(`fv${i}`) * 7);
                      return (
                        <path
                          key={i}
                          transform={`translate(${-R + Math.cos(a) * d} ${30 + Math.sin(a) * d * 1.4}) rotate(${i * 47 + t * 4})`}
                          d="M-18 -8L14 -16L20 12L-10 16Z"
                          fill={i % 3 ? "#e9a23b" : "#c9c4de"}
                          stroke={OUTLINE}
                          strokeWidth={5}
                        />
                      );
                    })
                  : null}
                {/* ondas de choque desde el punto de impacto */}
                {range(3).map((i) => {
                  const q = t - HIT - i * 9;
                  return q >= 0 && q < 30 ? <circle key={i} cx={-R} cy={30} r={30 + q * 16} fill="none" stroke="#fff" strokeWidth={14} opacity={1 - q / 30} /> : null;
                })}
                {t >= WAVE ? (
                  <g transform={`translate(${wx} ${wy})`}>
                    <circle r={150} fill="#fff3c4" opacity={0.5} filter="url(#blur40)" />
                    <circle r={40 + (t % 10) * 8} fill="none" stroke="#fff3c4" strokeWidth={12} opacity={1 - (t % 10) / 10} />
                  </g>
                ) : null}
              </>
            ) : (
              // estallido hacia la cámara; el video corta aquí y el bucle vuelve al frame 0
              <Shards k={k * 0.9} n={340} speed={36} grow={1.1} gravity={0.2} seed="z" />
            )}
          </g>
        </Cam>
        <Sparks k={t - BREAK} x={540} y={900} n={40} color="#fff" speed={40} />
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {k >= 0 && k < 2 ? <rect width={1080} height={1920} fill="#fff" /> : null}
        {t >= LEN - 1 ? <rect width={1080} height={1920} fill="#fff" opacity={0.35} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
