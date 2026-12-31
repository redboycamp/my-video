import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { F, P3, poly, project, range } from "./camera";
import { OUTLINE } from "./Person";

// Reloj de calle que marca las 12 (sin números ni texto).
export const StreetClock: React.FC<{ cam: number }> = ({ cam }) => {
  const frame = useCurrentFrame();
  const x = 2.9;
  const z = 9;
  if (z - cam < 2) return null;
  const k = F / (z - cam) / 100;
  const [bx, by] = project([x, 0, z], cam);
  const [cx, cy] = project([x, 4.3, z], cam);
  const minute = interpolate(frame, [0, 24], [-72, 0], { extrapolateRight: "clamp" });
  const ring = frame >= 24 ? Math.sin(frame * 2) * Math.max(0, 8 - (frame - 24) * 0.3) : 0;
  return (
    <g stroke={OUTLINE} strokeWidth={6 * k} strokeLinecap="round">
      <path d={`M${bx} ${by}L${cx} ${cy}`} strokeWidth={24 * k} />
      <path d={`M${bx - 30 * k} ${by}H${bx + 30 * k}`} strokeWidth={28 * k} />
      <g transform={`translate(${cx} ${cy}) scale(${k}) rotate(${ring})`} strokeWidth={8}>
        <circle r={160} fill="#fff0b8" opacity={0.35} stroke="none" filter="url(#blur40)" />
        <circle r={96} fill="#ffb703" />
        <circle r={76} fill="#fff8e1" />
        {range(12).map((i) => (
          <path key={i} d="M0 -68V-56" transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 5 : 10} />
        ))}
        <path d="M0 0V-38" strokeWidth={13} />
        <path d="M0 0V-60" transform={`rotate(${minute})`} />
        <circle r={9} fill="#e5484d" />
      </g>
    </g>
  );
};

// Coche aparcado junto a la acera.
export const ParkedCar: React.FC<{ s: number; z: number; color: string; cam: number }> = ({ s, z, color, cam }) => {
  if (z - cam < 1.5) return null;
  const x = s * 3.1;
  const at = (dz: number, y: number): P3 => [x, y, z + dz];
  const P = (p: [number, number][]) => poly(p.map(([dz, y]) => at(dz, y)), cam);
  const wheel = (dz: number, r: number): [number, number][] => range(18).map((i) => [dz + Math.cos((i / 18) * Math.PI * 2) * r, 0.36 + Math.sin((i / 18) * Math.PI * 2) * r]);
  return (
    <g stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round">
      <path d={P([[0.9, 1.05], [1.35, 1.65], [2.9, 1.65], [3.5, 1.05]])} fill={color} />
      <path d={P([[1.15, 1.1], [1.47, 1.52], [2.05, 1.52], [2.05, 1.1]])} fill="#bfe3ff" />
      <path d={P([[2.2, 1.1], [2.2, 1.52], [2.8, 1.52], [3.2, 1.1]])} fill="#bfe3ff" />
      <path d={P([[0, 0.4], [0.05, 0.95], [0.9, 1.08], [3.5, 1.08], [4.2, 0.9], [4.25, 0.4]])} fill={color} />
      {[0.8, 3.4].map((dz) => (
        <g key={dz}>
          <path d={P(wheel(dz, 0.38))} fill="#15101f" />
          <path d={P(wheel(dz, 0.18))} fill="#c9c4de" />
        </g>
      ))}
      <path d={P([[0.03, 0.68], [0.04, 0.86], [0.28, 0.86], [0.28, 0.68]])} fill="#ff5a5f" />
    </g>
  );
};

// Guirnaldas de luces cruzando la calle.
export const StringLights: React.FC<{ cam: number }> = ({ cam }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[24, 16].map((z) => {
        const at = (t: number): P3 => [-6 + 12 * t, 6 - 4 * t * (1 - t) * 1.1 + Math.sin(frame / 18 + z) * 0.08, z];
        const k = F / (z - cam) / 100;
        return (
          <g key={z}>
            <path d={"M" + range(25).map((i) => project(at(i / 24), cam).join(" ")).join("L")} stroke="#25162a" strokeWidth={3} fill="none" />
            {range(15).map((i) => {
              const [px, py] = project(at((i + 0.5) / 15), cam);
              const c = ["#ffe27a", "#ff7fa8", "#6fe0d0"][i % 3];
              return (
                <g key={i} transform={`translate(${px} ${py}) scale(${k})`}>
                  <circle cy={18} r={42} fill={c} opacity={0.2 + 0.12 * Math.sin(frame / 5 + i * 1.7)} filter="url(#blur8)" />
                  <circle cy={16} r={14} fill={c} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};
