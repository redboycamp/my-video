import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame } from "remotion";
import { Bullet } from "../components/Bullet";
import { range } from "../components/camera";
import { Cam, Sparks, shake } from "../components/dropFx";
import { GlassDrop, R } from "../components/GlassDrop";
import { Lab } from "../components/Lab";
import { SceneDefs } from "../components/SceneDefs";
import { MS, f } from "../dropTiming";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const HIT = 12;
const STOP = 3; // hit-stop

// Gancho: la bala entra a toda velocidad, choca con la cabeza y se deshace.
export const DropScene01: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame > HIT ? Math.max(HIT, frame - STOP) : frame; // el tiempo se congela en el impacto
  const k = t - HIT;
  const punch = spring({ frame: frame - f(MS.scratch), fps: 30, config: { damping: 12, mass: 0.6 } });
  const z = 1.06 - interpolate(frame, [0, HIT], [0, 0.04], clamp) + frame * 0.0012 + punch * 0.4;
  const [dx, dy] = shake(frame, [[HIT + STOP, 60], [f(MS.scratch), 18]]);
  const bx = interpolate(t, [0, HIT], [-440, -R - 110], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <SceneDefs />
        <Cam x={540} y={1060} z={z} sy={1060} dx={dx} dy={dy} rot={punch * -3}>
          <Lab t={frame} />
          <g transform={`translate(560 ${1080 + Math.sin(t / 8) * 12})`}>
            <GlassDrop t={t} />
            {k < 2 ? (
              <g transform={`translate(${bx} 30)`}>
                {range(5).map((i) => (
                  <path key={i} d={`M-170 ${-60 + i * 30}h${-420 - (i % 2) * 200}`} stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
                ))}
                <g transform="rotate(90) scale(0.42)">
                  <Bullet t={t} />
                </g>
              </g>
            ) : null}
            <Sparks k={k} x={-R} y={30} n={70} speed={34} />
            <Sparks k={k} x={-R} y={30} n={40} speed={18} color="#c9c4de" seed="m" />
            {k >= 0 && k < 14 ? <circle cx={-R} cy={30} r={40 + k * 45} fill="none" stroke="#fff" strokeWidth={26 - k * 1.8} /> : null}
          </g>
        </Cam>
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {frame >= HIT && frame < HIT + 2 ? <rect width={1080} height={1920} fill="#fff" opacity={0.75} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
