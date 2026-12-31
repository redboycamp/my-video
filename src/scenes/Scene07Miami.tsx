import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { Girl, Parent } from "../components/Family";
import { Fireworks } from "../components/Fireworks";
import { Palm } from "../components/Palm";
import { Patio } from "../components/Patio";
import { SceneDefs } from "../components/SceneDefs";
import { Sky, Skyline } from "../components/Sky";

// "Miami, New Year's 2025. A girl was celebrating outside with her family." (28,73 s a 34,17 s).
export const SCENE07_FRAMES = 163;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CONFETTI = ["#ffd166", "#ff7fa8", "#6fe0d0", "#a58cf0", "#fff"];

export const Scene07Miami: React.FC = () => {
  const t = useCurrentFrame();
  // Primero la ciudad; la cámara baja al patio y se acerca despacio a la niña.
  const down = interpolate(t, [8, 62], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const lift = 720 * (1 - down);
  const zoom = interpolate(t, [0, 62, SCENE07_FRAMES], [1, 1.02, 1.2], clamp);
  const glint = interpolate(t, [138, SCENE07_FRAMES], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <g transform={`translate(540 1450) scale(${zoom}) translate(-540 -1450)`}>
          <g transform={`translate(0 ${lift * 0.45})`}>
            <Sky />
            <Sequence from={-12} layout="none">
              <Fireworks />
            </Sequence>
            <Sequence from={70} layout="none">
              <Fireworks />
            </Sequence>
          </g>
          <g transform={`translate(0 ${lift * 0.8})`}>
            <g transform="translate(540 1000) scale(1.9) translate(-556 -1160)">
              <Skyline />
            </g>
            <rect x={-200} y={1000} width={1480} height={500} fill="#1d1a52" />
          </g>
          <g transform={`translate(0 ${lift * 1.25})`}>
            {[-1, 1].map((s) => (
              <Palm key={s} x={s * 4.6} z={10} h={10.5} cam={0} sway={Math.sin(t / 18 + s) * 3} />
            ))}
            <Patio />
            <g transform="translate(225 1650) scale(0.6)">
              <Parent face={1} />
            </g>
            <g transform="translate(855 1630) scale(0.57)">
              <Parent mom face={-1} />
            </g>
            <g transform="translate(520 1850) scale(0.68)">
              <Girl />
            </g>
          </g>
          {range(60).map((i) => {
            const y = ((random(`ky${i}`) * 2100 + t * (6 + random(`kv${i}`) * 8)) % 2100) - 120;
            const x = random(`kx${i}`) * 1080;
            return <rect key={i} x={x + Math.sin(t / 6 + i) * 18} y={y} width={15} height={24} rx={3} fill={CONFETTI[i % 5]} transform={`rotate(${t * 9 + i * 47} ${x} ${y})`} />;
          })}
        </g>
        {/* un destello lejano empieza a bajar */}
        {glint > 0 ? (
          <g strokeLinecap="round">
            <path d={`M${800 - glint * 60} ${-40 + glint * 330}l24 -130`} stroke="#ffb347" strokeWidth={16} filter="url(#blur8)" />
            <path d={`M${800 - glint * 60} ${-40 + glint * 330}l18 -98`} stroke="#fff3c4" strokeWidth={5} />
            <circle cx={800 - glint * 60} cy={-40 + glint * 330} r={8} fill="#fff" />
          </g>
        ) : null}
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
