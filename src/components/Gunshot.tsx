import React from "react";
import { Easing, interpolate, random, useCurrentFrame } from "remotion";
import { F, project, range } from "./camera";
import { MUZZLE, SHOOTER_FOOT_Y, SHOOTER_HEIGHT, SHOOTER_X, SHOOTER_Z } from "./Characters";
import { OUTLINE } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Fogonazo, humo y bala que sube (la cámara la sigue).
export const Gunshot: React.FC<{ cam: number; shot: number }> = ({ cam, shot }) => {
  const frame = useCurrentFrame();
  const t = frame - shot;
  if (t < 0) return null;
  const s = (F * SHOOTER_HEIGHT) / (SHOOTER_Z - cam) / 920;
  const [px] = project([SHOOTER_X, 0, SHOOTER_Z], cam);
  const mx = px + MUZZLE.x * s;
  const my = SHOOTER_FOOT_Y + (MUZZLE.y - 770) * s;
  const rise = interpolate(t, [0, 42], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const by = my - rise * (my + 250);
  const bx = mx - rise * 60;
  return (
    <g>
      <path d={`M${mx} ${my}L${bx} ${by}`} stroke="#ffb347" strokeWidth={18} filter="url(#blur8)" strokeLinecap="round" opacity={0.7} />
      <path d={`M${mx} ${my}L${bx} ${by}`} stroke="#fff3c4" strokeWidth={5} strokeLinecap="round" />
      {range(8).map((i) => (
        <circle key={i} cx={mx + (random(`m${i}`) - 0.5) * (30 + t * 4)} cy={my - i * 16 - t * 2} r={14 + i * 3 + t * 0.9} fill="#cfc6e6" opacity={Math.max(0, 0.55 - t / 80)} filter="url(#blur8)" />
      ))}
      {t < 9 ? (
        <g transform={`translate(${mx} ${my})`} opacity={1 - t / 9}>
          <circle r={230} fill="#ff9d2e" filter="url(#blur40)" />
          <path d={"M" + range(20).map((i) => {
            const a = (i / 20) * Math.PI * 2;
            const r = (i % 2 ? 40 : 150) * (1 - t / 14);
            return `${Math.cos(a) * r} ${Math.sin(a) * r}`;
          }).join("L") + "Z"} fill="#fff2b0" stroke={OUTLINE} strokeWidth={6} />
        </g>
      ) : null}
      <g transform={`translate(${bx} ${by}) rotate(-4) scale(${0.65 + rise * 0.15})`} stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round">
        <circle r={45} fill="#ffd27a" opacity={0.6} stroke="none" filter="url(#blur40)" />
        <path d="M-12 36V-8Q-11 -36 0 -56Q11 -36 12 -8V36Z" fill="#e9a23b" />
        <path d="M-12 18H12V36H-12Z" fill="#b8742a" />
        <path d="M-5 12V-14Q-4 -30 0 -42" fill="none" stroke="#fff0c2" strokeWidth={4} />
      </g>
    </g>
  );
};
