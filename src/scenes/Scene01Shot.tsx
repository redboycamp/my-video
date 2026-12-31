import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { House } from "../components/House";
import { NightSky } from "../components/NightSky";
import { OUTLINE, Person } from "../components/Person";

// Frames locales de la escena 1 (dura 143). SHOT es estimado: cae sobre "fire a gun".
const CUT = 36;
const SHOT = 90;
const BURSTS = [0, 6, 14, 26, 40, 58, 76, 100, 118, 130];

const Clock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 9 } });
  // La manecilla larga llega a las 12 en el frame 12.
  const minute = interpolate(frame, [0, 12], [-90, 0], { extrapolateRight: "clamp" });
  const ring = frame >= 12 ? Math.sin(frame * 2.2) * Math.max(0, 10 - (frame - 12) * 0.45) : 0;
  return (
    <g transform={`translate(540 640) scale(${0.7 + 0.3 * pop}) rotate(${ring})`} stroke={OUTLINE} strokeLinecap="round">
      <circle r={390} fill="#ffb703" strokeWidth={18} />
      <circle r={320} fill="#fff6dc" strokeWidth={14} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={0} y1={-285} x2={0} y2={i % 3 === 0 ? -215 : -250} strokeWidth={i % 3 === 0 ? 30 : 16} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-160} strokeWidth={40} />
      <line x1={0} y1={0} x2={0} y2={-255} strokeWidth={24} transform={`rotate(${minute})`} />
      <circle r={36} fill="#e63946" strokeWidth={12} />
    </g>
  );
};

// Mano con pistola apuntando hacia arriba. (0, 0) = empuñadura.
const GunHand: React.FC<{ recoil: number }> = ({ recoil }) => (
  <g transform={`translate(0 ${recoil})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
    <path d="M -35 30 L -38 -175 L 38 -175 L 38 -40 L 75 -30 L 62 40 Z" fill="#5c677d" />
    <path d="M 8 -170 L 34 -170 L 34 -45 L 8 -45 Z" fill="#000" opacity={0.25} stroke="none" />
    <rect x={-18} y={-198} width={36} height={26} fill="#2b2d42" />
    <circle cx={0} cy={25} r={58} fill="#f2b285" />
    <path d="M -50 10 H 10 M -54 38 H 6" fill="none" />
  </g>
);

const Shooter: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = interpolate(frame, [CUT + 4, SHOT - 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - lift, 3);
  const handX = interpolate(eased, [0, 1], [760, 800]);
  const handY = interpolate(eased, [0, 1], [1500, 640]);
  const recoil = frame >= SHOT ? interpolate(frame, [SHOT, SHOT + 3, SHOT + 16], [0, 70, 0], { extrapolateRight: "clamp" }) : 0;
  const arm = `M 560 1290 Q 800 ${interpolate(eased, [0, 1], [1420, 1180])} ${handX} ${handY + 50 + recoil}`;
  return (
    <g>
      <Person x={450} y={1110} scale={1.25} shirt="#2a9d8f" mouth={frame >= SHOT ? "open" : "grin"} look={eased} arms="none" />
      <path d={arm} fill="none" stroke={OUTLINE} strokeWidth={100} strokeLinecap="round" />
      <path d={arm} fill="none" stroke="#2a9d8f" strokeWidth={78} strokeLinecap="round" />
      <g transform={`translate(${handX} ${handY})`}>
        <GunHand recoil={recoil} />
      </g>
    </g>
  );
};

const Flash: React.FC = () => {
  const t = useCurrentFrame() - SHOT;
  if (t < 0 || t > 12) return null;
  const star = (r1: number, r2: number) =>
    Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const r = i % 2 ? r2 : r1;
      return `${800 + Math.cos(a) * r},${420 + Math.sin(a) * r}`;
    }).join(" ");
  const s = interpolate(t, [0, 3, 12], [0.6, 1.5, 0.3], { extrapolateRight: "clamp" });
  return (
    <g>
      <rect width={1080} height={1920} fill="#fff8d6" opacity={interpolate(t, [0, 1, 7], [1, 0.9, 0], { extrapolateRight: "clamp" })} />
      <polygon points={star(620 * s, 250 * s)} fill="#ff8c1a" stroke={OUTLINE} strokeWidth={14} />
      <polygon points={star(360 * s, 160 * s)} fill="#ffe14d" />
      <circle cx={800} cy={420} r={100 * s} fill="#fff" />
    </g>
  );
};

const BulletAndSmoke: React.FC = () => {
  const t = useCurrentFrame() - SHOT;
  if (t < 0) return null;
  const y = 440 - t * 18;
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} cx={800 + Math.sin(i * 2 + t / 9) * 34} cy={420 - i * 42 - t * 1.5} r={30 + i * 7 + t * 0.6} fill="#d9d4e7" opacity={Math.max(0, 0.85 - t / 60)} stroke={OUTLINE} strokeWidth={6} />
      ))}
      <path d={`M 800 ${y + 60} V ${y + 330}`} stroke="#ffe14d" strokeWidth={20} strokeLinecap="round" opacity={0.85} />
      <path d={`M 772 ${y + 55} V ${y} Q 772 ${y - 50} 800 ${y - 70} Q 828 ${y - 50} 828 ${y} V ${y + 55} Z`} fill="#e9a23b" stroke={OUTLINE} strokeWidth={9} />
    </g>
  );
};

export const Scene01Shot: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame >= SHOT && frame < SHOT + 14 ? (SHOT + 14 - frame) * 2.6 : frame < 8 ? (8 - frame) * 2 : 0;
  const dx = (random(`x${frame}`) - 0.5) * shake * 2;
  const dy = (random(`y${frame}`) - 0.5) * shake * 2;
  const zoom =
    frame < CUT
      ? interpolate(frame, [0, CUT], [1.0, 1.16])
      : interpolate(frame, [CUT, SHOT - 1, SHOT, 143], [1.0, 1.14, 1.0, 1.06]);
  const jump = (phase: number) => Math.abs(Math.sin(frame / 6 + phase)) * 28;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1d1650" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${540 + dx} ${960 + dy}) scale(${zoom * 1.03}) translate(-540 -960)`}>
          <NightSky bursts={BURSTS} />
          {frame < CUT ? (
            <g>
              <House />
              <Clock />
            </g>
          ) : (
            <g>
              <House />
              <Person x={130} y={1370 - jump(0)} scale={0.68} shirt="#e63946" hair="#1f1410" skin="#c68642" mouth="grin" arms="up" />
              <Person x={955} y={1390 - jump(1.6)} scale={0.66} shirt="#ffb703" hair="#b5541c" mouth="open" arms="up" />
              <Shooter />
              <Flash />
              <BulletAndSmoke />
            </g>
          )}
        </g>
      </svg>

      <Audio src={staticFile("sfx/party.wav")} volume={0.22} />
      <Audio src={staticFile("sfx/boom.wav")} volume={0.6} />
      <Sequence from={12}>
        <Audio src={staticFile("sfx/bell.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={SHOT}>
        <Audio src={staticFile("sfx/gunshot.wav")} volume={0.8} />
      </Sequence>
    </AbsoluteFill>
  );
};
