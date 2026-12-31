import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Bullet } from "../components/Bullet";
import { range } from "../components/camera";
import { Ground } from "../components/Ground";
import { HitCar, ROOF_Y } from "../components/HitCar";
import { MiamiHouses } from "../components/MiamiHouses";
import { Palm } from "../components/Palm";
import { SceneDefs } from "../components/SceneDefs";
import { Sky, Skyline } from "../components/Sky";

// "Straight up, it stalls and tumbles. It can still hurt you. Badly." (13,47 s a 18,20 s).
export const SCENE04_FRAMES = 142;
const CUT = 94; // corte a la calle, durante "It can still hurt you"
const HIT = 116; // "Badly." (17,32 s)

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Altura relativa: frena (0-38), flota (38-52) y se desploma.
const altitude = (t: number) => {
  if (t < 38) return 900 * (1 - Math.pow(1 - t / 38, 2));
  if (t < 52) return 900 + Math.sin(((t - 38) / 14) * Math.PI) * 18;
  return 900 - Math.pow(t - 52, 2) * 1.6;
};

// Arriba: la bala se detiene, da vueltas y cae.
const Stall: React.FC<{ t: number }> = ({ t }) => {
  const alt = altitude(t);
  const speed = altitude(t + 1) - alt;
  const spin = interpolate(t, [36, 68], [0, 540], { ...clamp, easing: Easing.in(Easing.quad) }) + Math.max(0, t - 68) * 27;
  const zoom = interpolate(t, [20, 50, 70], [1, 1.22, 1], clamp);
  const by = interpolate(t, [0, 38, 52, CUT], [1150, 760, 740, 1000], clamp);
  const dive = interpolate(t, [62, CUT], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <g>
      <rect width={1080} height={1920} fill="url(#apexSky)" />
      {range(180).map((i) => (
        <circle key={i} cx={random(`ax${i}`) * 1080} cy={((random(`ay${i}`) * 1920 + alt * (0.2 + random(`av${i}`) * 0.3)) % 1920 + 1920) % 1920} r={1 + random(`ar${i}`) * 2.6} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t / 9 + i))} />
      ))}
      <circle cx={860} cy={300 + alt * 0.08} r={190} fill="url(#puff4)" />
      <circle cx={860} cy={300 + alt * 0.08} r={96} fill="#fff1c9" />
      <circle cx={826} cy={272 + alt * 0.08} r={22} fill="#e8d5a4" />
      <circle cx={894} cy={336 + alt * 0.08} r={14} fill="#e8d5a4" />
      {range(8).map((i) => {
        const y = (((i * 420 + alt * 1.1) % 3000) + 3000) % 3000 - 500;
        return (
          <g key={i} transform={`translate(${random(`ac${i}`) * 1080} ${y})`}>
            <ellipse rx={330} ry={90} fill="url(#puff4)" />
            <ellipse cx={-90} cy={-42} rx={180} ry={95} fill="url(#puff4)" />
            <ellipse cx={110} cy={-30} rx={160} ry={80} fill="url(#puff4)" />
          </g>
        );
      })}
      {/* la ciudad vuelve a subir hacia la cámara */}
      {dive > 0 ? (
        <g transform={`translate(540 ${2250 - dive * 520}) scale(${2 + dive * 2.2}) translate(-556 -1160)`}>
          <Skyline />
        </g>
      ) : null}
      {range(30).map((i) => {
        const len = Math.min(220, Math.abs(speed) * (2 + random(`al${i}`) * 4));
        return <rect key={i} x={random(`ap${i}`) * 1080} y={((random(`aq${i}`) * 1920 + alt * 2.6) % 1920 + 1920) % 1920} width={5} height={len} rx={2.5} fill="#cfe6ff" opacity={Math.min(0.45, Math.abs(speed) / 60)} />;
      })}
      {/* arcos de giro */}
      {t > 42 && t < CUT
        ? [0, 1].map((i) => (
            <path key={i} d="M-250 0A250 250 0 0 1 0 -250" transform={`translate(540 ${by}) rotate(${spin - 40 + i * 180})`} fill="none" stroke="#cfe6ff" strokeWidth={14} strokeLinecap="round" opacity={interpolate(t, [42, 56], [0, 0.6], clamp)} />
          ))
        : null}
      <g transform={`translate(${540 + (t > 38 ? Math.sin(t / 4) * 26 : 0)} ${by}) rotate(${spin}) scale(${0.8 * zoom})`}>
        <Bullet t={t < 38 ? t : 38} />
      </g>
    </g>
  );
};

// Abajo: un coche aparcado, silbido y golpe.
const Impact: React.FC<{ t: number }> = ({ t }) => {
  const hit = t - HIT;
  const zoom = interpolate(t, [CUT, HIT, HIT + 4, SCENE04_FRAMES], [1, 1.06, 1.14, 1.3], clamp);
  const fall = interpolate(t, [HIT - 10, HIT], [0, 1], clamp);
  const headY = -300 + (ROOF_Y + 300) * fall;
  const fade = interpolate(hit, [0, 22], [1, 0], clamp);
  const cam = 2.8;
  return (
    <g transform={`translate(500 ${ROOF_Y}) scale(${zoom}) translate(-500 ${-ROOF_Y})`}>
      <Sky />
      <Skyline />
      <Ground cam={cam} />
      <MiamiHouses cam={cam} />
      {[9.5, 17.5, 25.5].map((z) =>
        [-1, 1].map((s) => <Palm key={`${z}${s}`} x={s * 4.3} z={z} h={8.6} cam={cam} sway={Math.sin(t / 18 + s) * 3} />),
      )}
      <HitCar hit={hit} />
      {fall > 0 && hit < 6 ? (
        <g opacity={hit < 0 ? 1 : 1 - hit / 6} strokeLinecap="round">
          <path d={`M500 ${headY - 700}V${headY}`} stroke="#ffb347" strokeWidth={34} filter="url(#blur8)" />
          <path d={`M500 ${headY - 500}V${headY}`} stroke="#fff3c4" strokeWidth={9} />
          <circle cx={500} cy={headY} r={17} fill="#fff" />
        </g>
      ) : null}
      {hit >= 0 ? (
        <g transform={`translate(500 ${ROOF_Y + 90})`}>
          <circle r={Math.max(0, 260 - hit * 22)} fill="#ffd27a" filter="url(#blur40)" />
          {hit < 7 ? (
            <path d={"M" + range(24).map((i) => {
              const a = (i / 24) * Math.PI * 2;
              const r = (i % 2 ? 60 : 230) * (1 - hit / 11);
              return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
            }).join("L") + "Z"} fill="#fff2b0" stroke="#1a0f0a" strokeWidth={8} />
          ) : null}
          <ellipse rx={80 + hit * 34} ry={26 + hit * 10} fill="none" stroke="#ffe9a8" strokeWidth={9} opacity={fade} />
          {range(40).map((i) => {
            const a = -Math.PI * (0.06 + 0.88 * random(`hs${i}`));
            const v = 16 + random(`hv${i}`) * 30;
            const px = (q: number) => Math.cos(a) * v * q;
            const py = (q: number) => Math.sin(a) * v * q + 1.3 * q * q;
            return <path key={i} d={`M${px(Math.max(0, hit - 2))} ${py(Math.max(0, hit - 2))}L${px(hit + 0.7)} ${py(hit + 0.7)}`} stroke={i % 3 === 0 ? "#bfe3ff" : i % 3 === 1 ? "#ffc14d" : "#fff"} strokeWidth={i % 3 === 0 ? 13 : 8} strokeLinecap="round" opacity={fade} />;
          })}
        </g>
      ) : null}
    </g>
  );
};

export const Scene04Fall: React.FC = () => {
  const t = useCurrentFrame();
  const hit = t - HIT;
  const shake = hit >= 0 && hit < 16 ? (16 - hit) * 4 : 0;
  const dx = (random(`h${t}`) - 0.5) * shake;
  const dy = (random(`i${t}`) - 0.5) * shake;
  const flash = hit >= 0 ? interpolate(hit, [0, 6], [0.75, 0], clamp) : t >= CUT ? interpolate(t, [CUT, CUT + 5], [0.5, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <defs>
          <linearGradient id="apexSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#010210" />
            <stop offset="0.6" stopColor="#121a63" />
            <stop offset="1" stopColor="#4a3491" />
          </linearGradient>
          <radialGradient id="puff4">
            <stop offset="0" stopColor="#d9ccff" stopOpacity="0.7" />
            <stop offset="0.6" stopColor="#a794e0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#8a78c8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(${dx} ${dy})`}>{t < CUT ? <Stall t={t} /> : <Impact t={t} />}</g>
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {flash > 0 ? <rect width={1080} height={1920} fill="#fff3d0" opacity={flash} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
