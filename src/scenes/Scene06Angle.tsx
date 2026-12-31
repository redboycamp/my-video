import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { BlockCity, SHOOT_X, TARGET_X } from "../components/BlockCity";
import { Bullet } from "../components/Bullet";
import { range } from "../components/camera";
import { SceneDefs } from "../components/SceneDefs";

// "At an angle, it never stalls. It keeps spinning, nose first, and comes down far faster. Blocks away." (21,40 s a 28,73 s).
export const SCENE06_FRAMES = 220;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PULL = 172; // la cámara se aleja para "Blocks away" (27,49 s)
const APEX = 3600;

// Punto del arco para un avance p (0 = disparo, 1 = patio).
const point = (p: number): [number, number] => [SHOOT_X + (TARGET_X - SHOOT_X) * p, 450 + 4 * APEX * p * (1 - p) - 150 * p];

export const Scene06Angle: React.FC = () => {
  const t = useCurrentFrame();
  // Sube sin frenarse, cae cada vez más rápido y queda a punto de llegar.
  const p = interpolate(t, [0, 40, 100, 135, 172, 219], [0.012, 0.26, 0.52, 0.66, 0.84, 0.93], clamp);
  const [wx, wa] = point(p);
  const [nx, na] = point(p + 0.005);
  const heading = (Math.atan2(nx - wx, na - wa) * 180) / Math.PI; // 0 = arriba, 180 = abajo

  const pull = interpolate(t, [PULL, PULL + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const near = interpolate(t, [0, 24, 100, 140], [1.05, 0.82, 0.82, 0.7], clamp);
  const zoom = near * (1 - pull) + 0.19 * pull;
  const camX = wx * (1 - pull) + 2850 * pull;
  // suelo en pantalla: sigue a la bala y luego encuadra todo el arco
  const groundY = (900 + wa * near) * (1 - pull) + 1420 * pull;
  const sx = (x: number) => 540 + (x - camX) * zoom;
  const sy = (a: number) => groundY - a * zoom;

  const trail = "M" + range(60).map((i) => {
    const [x, a] = point((p * i) / 59);
    return `${sx(x).toFixed(1)} ${sy(a).toFixed(1)}`;
  }).join("L");
  const fast = interpolate(t, [98, 130], [0, 1], clamp) * (1 - pull);
  const shake = fast * 16;
  const dx = (random(`m${t}`) - 0.5) * shake;
  const dy = (random(`n${t}`) - 0.5) * shake;
  const bulletScale = 0.66 * (1 - pull) + 0.2 * pull;
  const lit = interpolate(t, [PULL + 8, PULL + 40], [0, 6], clamp);
  const rings = interpolate(t, [PULL + 22, PULL + 30], [0, 1], clamp);
  const pulse = 1 + Math.sin(t / 3) * 0.1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <defs>
          <linearGradient id="arcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#020314" />
            <stop offset="0.55" stopColor="#1a2270" />
            <stop offset="0.85" stopColor="#4a3491" />
            <stop offset="1" stopColor="#c8679c" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#arcSky)" />
        <g transform={`translate(${dx} ${dy})`}>
          {range(190).map((i) => (
            <circle key={i} cx={(((random(`m6x${i}`) * 1080 - camX * 0.05 * (1 + random(`m6v${i}`))) % 1080) + 1080) % 1080} cy={(((random(`m6y${i}`) * 1920 + wa * 0.08) % 1920) + 1920) % 1920} r={1 + random(`m6r${i}`) * 2.4} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(t / 9 + i))} />
          ))}
          <circle cx={880} cy={260} r={140} fill="#ffe9b8" opacity={0.18} filter="url(#blur40)" />
          <circle cx={880} cy={260} r={70} fill="#fff1c9" />
          <circle cx={856} cy={240} r={15} fill="#e8d5a4" />
          {range(16).map((i) => {
            const x = sx(-400 + i * 430);
            const y = sy(1300 + random(`c6${i}`) * 2300);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${zoom})`} fill="#b9a8e8" opacity={0.28}>
                <ellipse rx={260} ry={70} />
                <ellipse cx={-70} cy={-44} rx={130} ry={72} />
                <ellipse cx={90} cy={-32} rx={120} ry={60} />
              </g>
            );
          })}
          <g transform={`translate(${sx(0)} ${sy(0)}) scale(${zoom})`}>
            <BlockCity lit={lit} />
          </g>

          {/* el arco recorrido */}
          <path d={trail} fill="none" stroke="#ffb347" strokeWidth={22} strokeLinecap="round" filter="url(#blur8)" opacity={0.75} />
          <path d={trail} fill="none" stroke="#fff3c4" strokeWidth={7} strokeLinecap="round" strokeDasharray={pull > 0.5 ? "30 24" : undefined} />

          <g transform={`translate(${sx(wx)} ${sy(wa)}) rotate(${heading}) scale(${bulletScale})`}>
            {/* calor en la punta al caer */}
            <path d="M-190 -170Q0 -620 190 -170Q0 -400 -190 -170Z" fill="#ff7a3d" opacity={fast * (0.6 + 0.3 * Math.sin(t))} filter="url(#blur8)" />
            {/* giro alrededor de su eje */}
            {[0, 1, 2].map((i) => {
              const y = -80 + ((t * 17 + i * 190) % 560);
              return <ellipse key={i} cy={y} rx={185} ry={44} fill="none" stroke="#cfe6ff" strokeWidth={14} strokeDasharray="260 480" strokeDashoffset={-t * 70 - i * 150} opacity={0.7 * (1 - pull)} />;
            })}
            <Bullet t={t} />
          </g>

          {range(30).map((i) => (
            <rect key={i} x={random(`v6x${i}`) * 1080} y={(((random(`v6y${i}`) * 1920 - t * (55 + random(`v6v${i}`) * 45)) % 1920) + 1920) % 1920} width={6} height={80 + random(`v6h${i}`) * 150} rx={3} fill="#cfe6ff" opacity={0.35 * fast} />
          ))}

          {/* de dónde salió y a dónde va */}
          {[{ x: SHOOT_X, c: "#6fe0d0" }, { x: TARGET_X, c: "#ff2d3d" }].map((m) => (
            <circle key={m.x} cx={sx(m.x)} cy={sy(300)} r={95 * (m.x === TARGET_X ? pulse : 1)} fill="none" stroke={m.c} strokeWidth={12} opacity={rings} />
          ))}
        </g>
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
