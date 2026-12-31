import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { DrunkShooter, FIRE } from "../components/DrunkShooter";
import { Fireworks } from "../components/Fireworks";
import { Ground } from "../components/Ground";
import { MiamiHouses } from "../components/MiamiHouses";
import { Palm } from "../components/Palm";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";
import { Sky, Skyline } from "../components/Sky";
import { StringLights } from "../components/StreetProps";

// "But after six drinks, nobody shoots straight." (18,20 s a 21,40 s).
export const SCENE05_FRAMES = 96;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM = 2.8;
const DRINKS = [3, 9, 15, 21, 27, 33]; // un vaso por golpe hasta "six drinks"

export const Scene05Drinks: React.FC = () => {
  const t = useCurrentFrame();
  const roll = Math.sin(t / 11) * interpolate(t, [0, 45], [0.5, 4.5], clamp);
  const zoom = interpolate(t, [0, 36, FIRE, SCENE05_FRAMES], [1.28, 1.12, 1.1, 1.2], clamp);
  const hit = DRINKS.reduce((s, d) => s + (t >= d + 5 && t < d + 10 ? (d + 10 - t) * 2 : 0), 0);
  const shake = hit + (t >= FIRE && t < FIRE + 12 ? (FIRE + 12 - t) * 4 : 0);
  const dx = (random(`j${t}`) - 0.5) * shake;
  const dy = (random(`k${t}`) - 0.5) * shake;
  const flash = t < FIRE ? 0 : interpolate(t, [FIRE, FIRE + 7], [0.65, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <g transform={`translate(${dx} ${dy}) translate(540 1100) rotate(${roll}) scale(${zoom}) translate(-540 -1100)`}>
          <Sky />
          <Sequence from={-30} layout="none">
            <Fireworks />
          </Sequence>
          <Skyline />
          <Ground cam={CAM} />
          <MiamiHouses cam={CAM} />
          {[9.5, 17.5, 25.5].map((z) =>
            [-1, 1].map((s) => <Palm key={`${z}${s}`} x={s * 4.3} z={z} h={8.6} cam={CAM} sway={Math.sin(t / 18 + s) * 3} />),
          )}
          <StringLights cam={CAM} />
          <rect x={-200} y={-300} width={1480} height={2500} fill="#0b0730" opacity={0.3} />
        </g>
        <g transform={`translate(${dx} ${dy})`}>
          <g transform="translate(500 960) scale(0.98)">
            <DrunkShooter />
          </g>
          {/* mesa de la fiesta */}
          <g stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round">
            <path d="M-20 1600H1100V1665H-20Z" fill="#d18a4f" />
            <path d="M-20 1665H1100V1940H-20Z" fill="#8a4b2f" />
            <path d="M-20 1752H1100M-20 1840H1100" fill="none" strokeWidth={8} opacity={0.6} />
          </g>
          {/* los seis vasos caen uno a uno */}
          {DRINKS.map((d, i) => {
            if (t < d) return null;
            const fall = interpolate(t, [d, d + 5], [1, 0], { ...clamp, easing: Easing.in(Easing.quad) });
            const k = t - (d + 5);
            const squash = k >= 0 && k < 9 ? Math.sin((k / 9) * Math.PI) * 0.18 : 0;
            const tip = i === 5 ? interpolate(t, [58, 66], [0, 96], { ...clamp, easing: Easing.in(Easing.quad) }) : 0;
            return (
              <g key={d} transform={`translate(${105 + i * 174} ${1622 - fall * 1100}) rotate(${tip} 55 0) scale(${1 + squash} ${1 - squash})`}>
                <ellipse cy={4} rx={76} ry={16} fill="#05031a" opacity={0.45} />
                <g stroke={OUTLINE} strokeWidth={11} strokeLinejoin="round">
                  <path d="M-72 -190H72L52 0H-52Z" fill="#e5484d" />
                  <ellipse cy={-190} rx={72} ry={17} fill="#fff" />
                  <ellipse cy={-190} rx={54} ry={10} fill="#ffb703" strokeWidth={6} />
                  <path d="M-64 -140H64M-58 -76H58" fill="none" strokeWidth={6} opacity={0.5} />
                </g>
                <path d="M-48 -160L-36 -30" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.55} />
                {k >= 0 && k < 10
                  ? range(7).map((p) => (
                      <circle key={p} cx={(p - 3) * (16 + k * 6)} cy={-205 - k * (14 - Math.abs(p - 3) * 2) + k * k * 0.9} r={9} fill="#ffd166" opacity={1 - k / 10} />
                    ))
                  : null}
              </g>
            );
          })}
        </g>
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {flash > 0 ? <rect width={1080} height={1920} fill="#fff3d0" opacity={flash} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
