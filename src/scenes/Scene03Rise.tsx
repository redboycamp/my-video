import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { Bullet } from "../components/Bullet";
import { range } from "../components/camera";
import { ESB_HEIGHT, EmpireState } from "../components/EmpireState";
import { Fireworks } from "../components/Fireworks";
import { SceneDefs } from "../components/SceneDefs";
import { Skyline } from "../components/Sky";

// "A 9 millimeter can climb about 4,000 feet. That's almost three Empire State Buildings!" (8,00 s a 13,47 s).
export const SCENE03_FRAMES = 164;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const REVEAL = 90; // la cámara se aleja justo antes de "That's almost three..." (11,23 s)
const DROPS = [97, 113, 129]; // cae una torre por golpe
const CROWNS = ["#ff7fa8", "#6fe0d0", "#ffc94d"];
const APEX = 2250; // centro de la bala: su punta llega a 4 000 pies, algo bajo las 3 torres (4 362)

export const Scene03Rise: React.FC = () => {
  const t = useCurrentFrame();
  const climb = interpolate(t, [0, 150], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const alt = 150 + (APEX - 150) * climb + Math.sin(t / 5) * 4;
  const pull = interpolate(t, [REVEAL, REVEAL + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

  // Cámara: primero pegada a la bala, luego un plano completo desde el suelo.
  const zoom = 1 - pull * 0.42;
  const baseY = interpolate(pull, [0, 1], [Math.max(1760, 1000 + alt), 1800]);
  const sx = (wx: number) => 540 + wx * zoom;
  const sy = (a: number) => baseY - a * zoom;
  const bulletX = -240 * pull + Math.sin(t / 7) * 10;
  const bx = sx(bulletX);
  const by = sy(alt);
  const bulletScale = 0.72 - pull * 0.32;

  const shake = DROPS.reduce((sum, d) => {
    const k = t - (d + 9);
    return sum + (k >= 0 && k < 10 ? (10 - k) * 3 : 0);
  }, t < 8 ? (8 - t) * 2 : 0);
  const dx = (random(`e${t}`) - 0.5) * shake;
  const dy = (random(`f${t}`) - 0.5) * shake;
  const reach = interpolate(t, [144, 154], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        <defs>
          <linearGradient id="climbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#020314" />
            <stop offset="0.55" stopColor="#1a2270" />
            <stop offset="0.85" stopColor="#4a3491" />
            <stop offset="1" stopColor="#c8679c" />
          </linearGradient>
          <radialGradient id="puff">
            <stop offset="0" stopColor="#d9ccff" stopOpacity="0.75" />
            <stop offset="0.6" stopColor="#a794e0" stopOpacity="0.4" />
            <stop offset="1" stopColor="#8a78c8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#climbSky)" />
        <g transform={`translate(${dx} ${dy})`}>
          {range(170).map((i) => (
            <circle
              key={i}
              cx={random(`s3x${i}`) * 1080}
              cy={(random(`s3y${i}`) * 1920 + alt * (0.12 + random(`s3v${i}`) * 0.2)) % 1920}
              r={1 + random(`s3r${i}`) * 2.4}
              fill="#fff"
              opacity={0.3 + 0.5 * Math.abs(Math.sin(t / 9 + i))}
            />
          ))}
          <circle cx={900} cy={190 + alt * 0.03} r={160} fill="url(#puff)" />
          <circle cx={900} cy={190 + alt * 0.03} r={64} fill="#fff1c9" />
          <circle cx={878} cy={172 + alt * 0.03} r={14} fill="#e8d5a4" />

          {/* fuegos artificiales a media altura */}
          <g transform={`translate(${sx(0)} ${sy(850)}) scale(${zoom}) translate(-540 -400)`}>
            <Sequence from={-20} layout="none">
              <Fireworks />
            </Sequence>
          </g>

          {/* Miami: dos capas de ciudad y la calle */}
          <g transform={`translate(${sx(0)} ${sy(0)}) scale(${zoom * 3.3} ${zoom * 1.7}) translate(-556 -1195)`} opacity={0.6}>
            <Skyline />
          </g>
          <g transform={`translate(${sx(150)} ${sy(-20)}) scale(${-zoom * 3.1} ${zoom * 1.05}) translate(-556 -1195)`}>
            <Skyline />
          </g>
          <rect x={-40} y={sy(0)} width={1160} height={Math.max(0, 1980 - sy(0))} fill="#1d1a52" />
          {range(16).map((i) => (
            <circle key={i} cx={i * 74} cy={sy(0) + 8} r={9} fill="#ffd27a" filter="url(#blur8)" />
          ))}

          {/* las tres torres apiladas */}
          {DROPS.map((drop, i) => {
            if (t < drop) return null;
            const fall = interpolate(t, [drop, drop + 9], [1, 0], { ...clamp, easing: Easing.in(Easing.quad) });
            const k = t - (drop + 9);
            const squash = k >= 0 && k < 12 ? Math.sin((k / 12) * Math.PI) * 0.08 : 0;
            return (
              <g key={i} transform={`translate(${sx(190)} ${sy(i * ESB_HEIGHT + fall * 2400)}) scale(${zoom * (1 + squash)} ${zoom * (1 - squash)})`}>
                <EmpireState crown={CROWNS[i]} seed={`esb${i}`} />
                {k >= 0 && k < 16
                  ? range(14).map((p) => (
                      <circle
                        key={p}
                        cx={(p / 13 - 0.5) * (520 + k * 26)}
                        cy={-random(`d${i}${p}`) * k * 6}
                        r={28 + k * 3}
                        fill="url(#puff)"
                        opacity={1 - k / 16}
                      />
                    ))
                  : null}
              </g>
            );
          })}

          {/* nubes que la bala atraviesa */}
          {range(9).map((i) => {
            const a = 520 + i * 250;
            const x = sx((random(`cx${i}`) - 0.5) * 1500 + Math.sin(t / 30 + i) * 40);
            const y = sy(a);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${zoom})`} opacity={0.75 - pull * 0.45}>
                <ellipse rx={300} ry={90} fill="url(#puff)" />
                <ellipse cx={-90} cy={-40} rx={170} ry={90} fill="url(#puff)" />
                <ellipse cx={100} cy={-28} rx={150} ry={75} fill="url(#puff)" />
              </g>
            );
          })}

          {/* altura alcanzada: línea de la punta de la bala a las torres */}
          <path d={`M${bx + 70} ${by - 340 * bulletScale}h${(sx(190) - bx - 40) * reach}`} stroke="#fff3c4" strokeWidth={9} strokeDasharray="26 20" strokeLinecap="round" opacity={reach} />

          {/* estela desde la calle */}
          <path d={`M${bx} ${by + 180 * bulletScale}L${sx(bulletX * 0.3)} ${sy(0)}`} stroke="#ffb347" strokeWidth={24} filter="url(#blur8)" opacity={0.6} strokeLinecap="round" />
          <path d={`M${bx} ${by + 180 * bulletScale}L${sx(bulletX * 0.3)} ${sy(0)}`} stroke="#fff3c4" strokeWidth={5} />

          <g transform={`translate(${bx} ${by}) rotate(${Math.sin(t / 3) * 2}) scale(${bulletScale})`}>
            <Bullet t={t} />
          </g>

          {/* líneas de velocidad mientras la cámara la sigue */}
          {range(26).map((i) => (
            <rect
              key={i}
              x={random(`lx${i}`) * 1080}
              y={(random(`ly${i}`) * 1920 + t * (38 + random(`lv${i}`) * 30)) % 1920}
              width={5}
              height={60 + random(`lh${i}`) * 110}
              rx={2.5}
              fill="#cfe6ff"
              opacity={0.3 * (1 - pull)}
            />
          ))}
        </g>
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
