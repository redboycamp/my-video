import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { CX, HY } from "../components/camera";
import { Neighbors, Shooter } from "../components/Characters";
import { Fireworks } from "../components/Fireworks";
import { Ground } from "../components/Ground";
import { Gunshot } from "../components/Gunshot";
import { MiamiHouses } from "../components/MiamiHouses";
import { Palm } from "../components/Palm";
import { Sky, Skyline } from "../components/Sky";
import { ParkedCar, StreetClock, StringLights } from "../components/StreetProps";

// La frase "At midnight... into the sky." termina en 4,36 s (frame 131).
export const SCENE01_FRAMES = 135;
const SHOT = 92; // estimado sobre "fire a gun"

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PALMS = [34, 25.5, 17.5, 9.5];

export const Scene01Shot: React.FC = () => {
  const frame = useCurrentFrame();
  // La cámara avanza hacia el tirador y, tras el disparo, sube siguiendo la bala.
  const cam = interpolate(frame, [0, SHOT], [0, 2.8], { ...clamp, easing: Easing.out(Easing.sin) });
  const tilt = interpolate(frame, [SHOT + 4, SCENE01_FRAMES], [0, 640], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const kick = (at: number, power: number) => (frame >= at && frame < at + 12 ? ((at + 12 - frame) / 12) * power : 0);
  const shake = kick(0, 14) + kick(SHOT, 40);
  const dx = (random(`x${frame}`) - 0.5) * shake;
  const dy = (random(`y${frame}`) - 0.5) * shake;
  const zoom = 1.04 + interpolate(frame, [0, 10], [0.09, 0], clamp);
  const flash = frame < SHOT ? 0 : interpolate(frame, [SHOT, SHOT + 6], [0.5, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <filter id="blur8" filterUnits="userSpaceOnUse" x={-200} y={-1100} width={1480} height={3220}>
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="blur40" filterUnits="userSpaceOnUse" x={-300} y={-1100} width={1680} height={3320}>
            <feGaussianBlur stdDeviation="40" />
          </filter>
          <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a5a92" />
            <stop offset="0.3" stopColor="#453a70" />
            <stop offset="1" stopColor="#241f48" />
          </linearGradient>
          <radialGradient id="vignette" cx="0.5" cy="0.55" r="0.75">
            <stop offset="0.6" stopColor="#02041a" stopOpacity="0" />
            <stop offset="1" stopColor="#02041a" stopOpacity="0.65" />
          </radialGradient>
        </defs>
        <g transform={`translate(${CX + dx} ${HY + dy + tilt}) scale(${zoom}) translate(${-CX} ${-HY})`}>
          <Sky />
          <Fireworks />
          <Skyline />
          <Ground cam={cam} />
          <MiamiHouses cam={cam} />
          {PALMS.map((z, i) =>
            [-1, 1].map((s) => (
              <Palm key={`${z}${s}`} x={s * 4.3} z={z + (s > 0 ? 1.5 : 0)} h={8.2 + ((i + s + 1) % 3) * 0.7} cam={cam} sway={Math.sin(frame / 18 + i + s) * 3} />
            )),
          )}
          <StringLights cam={cam} />
          <ParkedCar s={1} z={14.5} color="#ffd166" cam={cam} />
          <ParkedCar s={-1} z={17} color="#e5484d" cam={cam} />
          <Neighbors cam={cam} />
          <StreetClock cam={cam} />
          <Shooter cam={cam} shot={SHOT} />
          <Gunshot cam={cam} shot={SHOT} />
        </g>
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {flash > 0 ? <rect width={1080} height={1920} fill="#ffe7b0" opacity={flash} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
