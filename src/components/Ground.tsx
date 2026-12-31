import React from "react";
import { random } from "remotion";
import { F, P3, poly, project, range } from "./camera";

const flat = (x0: number, x1: number, y: number, z0: number, z1: number): P3[] => [
  [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1],
];

// Asfalto, línea central, aceras y césped hacia el punto de fuga.
export const Ground: React.FC<{ cam: number }> = ({ cam }) => (
  <g>
    <path d={poly(flat(-30, 30, 0, 0, 60), cam)} fill="#184a42" />
    <path d={poly(flat(-3.4, 3.4, 0, 0, 60), cam)} fill="url(#asphalt)" />
    {range(420).map((i) => {
      const x = random(`gx${i}`) * 6.6 - 3.3;
      const z = 2 + random(`gz${i}`) * 26;
      if (z - cam < 1.5) return null;
      const [px, py] = project([x, 0, z], cam);
      return <ellipse key={i} cx={px} cy={py} rx={(F * 0.035) / (z - cam)} ry={(F * 0.012) / (z - cam)} fill={i % 2 ? "#8f86b8" : "#171233"} opacity={0.55} />;
    })}
    {range(20).map((i) => (
      <path key={i} d={poly(flat(-0.08, 0.08, 0.01, i * 2.6 + 1, i * 2.6 + 2.3), cam)} fill="#ffd166" />
    ))}
    {[-1, 1].map((s) => (
      <g key={s}>
        {range(36).map((n) => {
          const z = (35 - n) * 1.4;
          return (
            <g key={n}>
              <path d={poly(flat(s * 3.55, s * 5, 0.1, z + 0.04, z + 1.37), cam)} fill={n % 2 ? "#a89bb8" : "#978bab"} />
              <path d={poly(flat(s * 3.4, s * 3.58, 0.11, z, z + 1.36), cam)} fill="#e4d6e6" />
            </g>
          );
        })}
      </g>
    ))}
    {[[-2.3, 6.5], [2.4, 8.5], [-1.1, 11], [1.6, 14], [-2.6, 17]].map(([x, z], i) => {
      if (z - cam < 2) return null;
      const [px, py] = project([x, 0.05, z], cam);
      return (
        <g key={i} transform={`translate(${px} ${py}) scale(${F / (z - cam) / 100})`}>
          {/* sombra de contacto, sin inclinar */}
          <ellipse cx={6} cy={11} rx={34} ry={9} fill="#05021a" opacity={0.6} />
          <g transform={`rotate(${i % 2 ? 24 : random(`fc${i}`) * 40 - 20})`}>
            <path d="M-20 -14H20L14 8H-14Z" fill={i % 2 ? "#e5484d" : "#2f80ed"} />
            <ellipse cy={-14} rx={20} ry={5} fill="#fff" />
          </g>
        </g>
      );
    })}
  </g>
);
