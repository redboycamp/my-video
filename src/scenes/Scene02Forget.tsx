import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { BulletFlight } from "../components/BulletFlight";
import { range } from "../components/camera";
import { Neighbors } from "../components/Characters";
import { Fireworks } from "../components/Fireworks";
import { Ground } from "../components/Ground";
import { MiamiHouses } from "../components/MiamiHouses";
import { Palm } from "../components/Palm";
import { PartyShooter } from "../components/PartyShooter";
import { SceneDefs } from "../components/SceneDefs";
import { Sky, Skyline } from "../components/Sky";
import { ParkedCar, StreetClock, StringLights } from "../components/StreetProps";

// "Then they'll forget all about it. The bullet won't." (4,50 s a 8,00 s).
export const SCENE02_FRAMES = 105;
const CUT = 58; // corte a la bala, antes de "The bullet won't" (6,70 s)

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PALMS = [34, 25.5, 17.5, 9.5];
const CAM = 2.8; // donde terminó la cámara en la Escena 1
const CONFETTI = ["#ffd166", "#ff7fa8", "#6fe0d0", "#a58cf0", "#fff"];

const Street: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = CAM + interpolate(frame, [0, CUT], [0, 0.5], clamp);
  const zoom = interpolate(frame, [0, CUT], [1.04, 1.12], clamp);
  return (
    <g transform={`translate(540 1160) scale(${zoom}) translate(-540 -1160)`}>
      <Sky />
      <Sequence from={-55} layout="none">
        <Fireworks />
      </Sequence>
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
      {/* desfasado para que el reloj ya marque las 12 */}
      <Sequence from={-100} layout="none">
        <StreetClock cam={cam} />
      </Sequence>
      <PartyShooter />
      {range(70).map((i) => {
        const y = ((random(`ky${i}`) * 2100 + frame * (8 + random(`kv${i}`) * 9)) % 2100) - 120;
        return (
          <rect key={i} x={random(`kx${i}`) * 1080 + Math.sin(frame / 6 + i) * 18} y={y} width={16} height={26} rx={3} fill={CONFETTI[i % 5]} transform={`rotate(${frame * 9 + i * 47} ${random(`kx${i}`) * 1080} ${y})`} />
        );
      })}
    </g>
  );
};

export const Scene02Forget: React.FC = () => {
  const frame = useCurrentFrame();
  const flash = frame < CUT ? 0 : interpolate(frame, [CUT, CUT + 7], [0.7, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        {frame < CUT ? (
          <Street />
        ) : (
          <Sequence from={CUT} layout="none">
            <BulletFlight />
          </Sequence>
        )}
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {flash > 0 ? <rect width={1080} height={1920} fill="#fff3d0" opacity={flash} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
