import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { Cam, Sparks, shake } from "../components/dropFx";
import { GlassDrop, R, Shards, tailAt } from "../components/GlassDrop";
import { Lab } from "../components/Lab";
import { OUTLINE } from "../components/Person";
import { SceneDefs } from "../components/SceneDefs";
import { MS, S3, f } from "../dropTiming";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const POUR = f(MS.molten) - S3;
const SKIN = f(MS.skin) - S3;
const CORE = f(MS.core) - S3;
const FORCES = f(MS.forces) - S3;
const NICK = f(MS.nick) - S3;
const CRACK = f(MS.crack) - S3;
const SPLASH = POUR + 24;
const WATER = 900;

// Flecha gruesa que apunta hacia +x.
const ARROW = "M-80 -22H10V-52L80 0L10 52V22H-80Z";

const Forces: React.FC<{ t: number; from: number; radius: number; dir: 1 | -1; color: string }> = ({ t, from, radius, dir, color }) => {
  const p = spring({ frame: t - from, fps: 30, config: { damping: 11, mass: 0.5 } });
  if (t < from) return null;
  const pulse = ((t - from) % 18) / 18;
  return (
    <g fill={color} stroke={OUTLINE} strokeWidth={9} strokeLinejoin="round">
      {range(8).map((i) => {
        const a = (i / 8) * 360 + (dir > 0 ? 22 : 0);
        const r = radius - dir * pulse * 45;
        return (
          <g key={i} transform={`rotate(${a}) translate(${r} 0) rotate(${dir > 0 ? 180 : 0}) scale(${p * (dir > 0 ? 0.9 : 0.62)})`}>
            <path d={ARROW} />
          </g>
        );
      })}
    </g>
  );
};

// Grieta que baja por la cola y se ramifica por la cabeza. p va de 0 a 1.
const Crack: React.FC<{ p: number }> = ({ p }) => {
  const main = range(25).map((i) => {
    const s = 0.9 - (i / 24) * 0.9;
    const [x, y] = tailAt(s);
    return [x + (random(`ck${i}`) - 0.5) * 44, y] as const;
  });
  const shown = main.slice(0, Math.max(2, Math.ceil(Math.min(1, p * 1.5) * main.length)));
  const q = interpolate(p, [0.6, 1], [0, 1], clamp);
  const branches = range(14).map((i) => {
    const a = (i / 14) * Math.PI * 2;
    return `M0 0L${Math.cos(a) * R * 0.5 * q} ${Math.sin(a + 0.3) * R * 0.5 * q}L${Math.cos(a + 0.12) * R * q} ${Math.sin(a + 0.12) * R * q}`;
  });
  const d = "M" + shown.map(([x, y]) => `${x} ${y}`).join("L") + (q > 0 ? branches.join("") : "");
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#7ff2ff" strokeWidth={30} filter="url(#blur8)" />
      <path d={d} stroke="#fff" strokeWidth={9} />
    </g>
  );
};

export const DropScene03: React.FC = () => {
  const t = useCurrentFrame();
  const [dx, dy] = shake(t, [[SPLASH, 50], [SKIN, 20], [CORE, 20], [FORCES, 25], [NICK + 8, 45], [CRACK + 10, 70]]);

  // 1. Las esquirlas se funden hacia atrás.
  if (t < POUR) {
    const k = interpolate(t, [0, POUR - 4], [14, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
    const hot = interpolate(t, [POUR - 12, POUR], [0, 1], clamp);
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920}>
          <SceneDefs />
          <Cam x={540} y={900} z={0.75 + t * 0.012} dx={dx} dy={dy} rot={k * 1.5}>
            <Lab t={t} />
            <g transform="translate(540 1000)">{k > 0.3 ? <Shards k={k} n={260} speed={62} gravity={0} /> : <GlassDrop t={t} molten={hot} />}</g>
          </Cam>
          <rect width={1080} height={1920} fill="url(#vignette)" />
        </svg>
      </AbsoluteFill>
    );
  }

  const zoomTail = t >= NICK;
  const fall = interpolate(t, [POUR, SPLASH], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const sink = interpolate(t, [SPLASH, SPLASH + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const y = t < SPLASH ? 180 + fall * (WATER - 180) : WATER + sink * 330 + Math.sin(t / 9) * 10;
  const molten = t < CORE ? interpolate(t, [SPLASH, SKIN + 20], [1, 0.55], clamp) : interpolate(t, [CORE, FORCES], [0.55, 0], clamp);
  const frost = interpolate(t, [SKIN, SKIN + 16], [0, 1], clamp);
  const inside = spring({ frame: t - CORE, fps: 30, config: { damping: 14 } });

  // 2. Cámara: sigue la caída, golpe de zoom en cada frase y acercamiento extremo a la cola.
  const bump = [SKIN, CORE, FORCES].reduce((s, at) => s + spring({ frame: t - at, fps: 30, config: { damping: 12, mass: 0.6 } }) * 0.14, 0);
  const [tx, ty] = tailAt(0.9);
  const tailZ = spring({ frame: t - NICK, fps: 30, config: { damping: 15 } });
  const back = spring({ frame: t - CRACK - 4, fps: 30, config: { damping: 14 } });
  const focus = zoomTail ? tailZ * (1 - back) : 0;
  const camX = 540 + tx * focus;
  const camY = (t < SPLASH ? y : y - 120) + ty * focus + 120 * focus;
  const z = 0.82 + bump + (t - POUR) * 0.0004 + focus * 2;
  const snap = t >= NICK + 8;
  const burst = t - (CRACK + 26);
  const crackP = interpolate(t, [NICK + 8, CRACK + 22], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1d4d" }}>
      <svg width={1080} height={1920}>
        <SceneDefs />
        <defs>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4fd5e8" />
            <stop offset="0.25" stopColor="#1773b8" />
            <stop offset="1" stopColor="#0a1d5c" />
          </linearGradient>
        </defs>
        <Cam x={camX} y={camY} z={z} dx={dx} dy={dy}>
          <Lab t={t} />
          <rect x={-700} y={WATER} width={2480} height={2400} fill="url(#water)" />
          {/* hielo flotando */}
          {range(6).map((i) => (
            <g key={i} transform={`translate(${-60 + i * 240} ${WATER + Math.sin(t / 10 + i) * 14}) rotate(${Math.sin(t / 14 + i) * 9 + i * 13})`}>
              <rect x={-55} y={-45} width={110} height={90} rx={18} fill="#dff8ff" stroke={OUTLINE} strokeWidth={9} />
              <path d="M-35 -22H10" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
            </g>
          ))}
          {/* burbujas */}
          {range(60).map((i) => {
            const span = 900;
            const up = (random(`by${i}`) * span + t * (6 + random(`bv${i}`) * 10)) % span;
            const bx = 540 + (random(`bx${i}`) - 0.5) * (500 + up * 0.8) + Math.sin(t / 6 + i) * 18;
            return t < SPLASH ? null : <circle key={i} cx={bx} cy={Math.max(WATER + 20, y + 250 - up)} r={6 + random(`br${i}`) * 22} fill="#e9ffff" fillOpacity={0.25} stroke="#e9ffff" strokeWidth={5} />;
          })}
          <g transform={`translate(540 ${y})`}>
            {burst >= 0 ? (
              <Shards k={burst * 0.8} n={300} speed={55} grow={0.3} seed="x" />
            ) : (
              <>
                <GlassDrop t={t} molten={molten} tail={snap ? 0.9 : 1} />
                {/* piel helada y núcleo que tira hacia el centro */}
                <circle r={R - 14} fill="none" stroke="#bdf3ff" strokeWidth={28} opacity={frost * 0.9} />
                <circle r={R * 0.55 * inside * (1 + Math.sin(t / 3) * 0.05)} fill="#ff8a2a" stroke="#ffd25e" strokeWidth={14} opacity={t >= CORE ? 0.95 : 0} />
                <Forces t={t} from={CORE} radius={R * 0.62} dir={-1 as const} color="#ffd25e" />
                <Forces t={t} from={FORCES} radius={R + 105} dir={1} color="#3d8bff" />
                {snap ? (
                  <g transform={`translate(${tailAt(0.94)[0] + (t - NICK - 8) * 5} ${tailAt(0.94)[1] + (t - NICK - 8) ** 2 * 0.25}) rotate(${(t - NICK - 8) * 9})`}>
                    <path d="M-16 20L0 -34L14 16Z" fill="#8fe6ee" stroke={OUTLINE} strokeWidth={7} />
                  </g>
                ) : null}
                {snap ? <Crack p={crackP} /> : null}
                <Sparks k={t - NICK - 8} x={tx} y={ty} n={24} speed={9} color="#fff" />
              </>
            )}
          </g>
          <Sparks k={t - SPLASH} x={540} y={WATER} n={70} color="#bff4ff" speed={22} seed="w" />
        </Cam>
        <rect width={1080} height={1920} fill="url(#vignette)" />
        {burst >= 0 && burst < 2 ? <rect width={1080} height={1920} fill="#fff" /> : null}
      </svg>
    </AbsoluteFill>
  );
};
