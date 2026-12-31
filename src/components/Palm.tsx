import React from "react";
import { F, project, range } from "./camera";

export const Palm: React.FC<{ x: number; z: number; h: number; cam: number; sway: number }> = ({ x, z, h, cam, sway }) => {
  if (z - cam < 2) return null;
  const k = F / (z - cam);
  const [bx, by] = project([x, 0, z], cam);
  const [tx, ty] = project([x * 0.93, h, z], cam);
  const bend = x > 0 ? -0.25 * k : 0.25 * k;
  return (
    <g>
      <path d={`M${bx - 0.2 * k} ${by} Q${tx + bend} ${(by + ty) / 2} ${tx - 0.1 * k} ${ty} L${tx + 0.1 * k} ${ty} Q${tx + bend + 0.3 * k} ${(by + ty) / 2} ${bx + 0.2 * k} ${by}Z`} fill="#7a4a3c" />
      <g transform={`translate(${tx} ${ty}) scale(${k / 55}) rotate(${sway})`}>
        {[-175, -140, -105, -70, -35, 0, 25, 155].map((a, i) => {
          const r = (a * Math.PI) / 180;
          const ex = Math.cos(r) * 110;
          const ey = Math.sin(r) * 60 + 45;
          const mx = Math.cos(r) * 60;
          const my = Math.sin(r) * 70 - 20;
          return (
            <g key={a}>
              <path d={`M0 0 Q${mx} ${my - 18} ${ex} ${ey} Q${mx} ${my + 22} 0 9Z`} fill={i % 2 ? "#1f6650" : "#14493a"} />
              <path d={`M0 2 Q${mx} ${my} ${ex} ${ey}`} stroke="#3a9170" strokeWidth={3} fill="none" />
            </g>
          );
        })}
        {range(3).map((i) => (
          <circle key={i} cx={(i - 1) * 11} cy={10} r={9} fill="#5a3522" />
        ))}
      </g>
    </g>
  );
};
