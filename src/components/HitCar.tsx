import React from "react";
import { interpolate, random } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ROOF_Y = 1150; // donde pega la bala (x = 500)

const Wheel: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 1630)`}>
    <circle r={112} fill="#15101f" />
    <circle r={62} fill="#c9c4de" />
    {range(6).map((i) => (
      <path key={i} d="M0 -18V-52" transform={`rotate(${i * 60})`} strokeWidth={12} />
    ))}
    <circle r={16} fill="#6c7691" />
  </g>
);

// Coche amarillo de perfil en primer plano. `hit`: frames desde el impacto (negativo = intacto).
export const HitCar: React.FC<{ hit: number; shadow?: boolean }> = ({ hit, shadow = true }) => {
  const dent = interpolate(hit, [0, 3, 8], [0, 120, 92], clamp);
  const bounce = hit >= 0 && hit < 18 ? Math.sin(hit * 1.1) * (18 - hit) * 2.2 : 0;
  const alarm = hit >= 6 && Math.floor(hit / 4) % 2 === 0;
  const crack = interpolate(hit, [0, 5], [0, 1], clamp);
  return (
    <g stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round">
      {shadow ? <ellipse cx={540} cy={1745} rx={520} ry={48} fill="#05031a" opacity={0.55} stroke="none" /> : null}
      <g transform={`translate(0 ${bounce})`}>
        {/* cabina y techo (se hunde) */}
        <path d={`M230 1370L335 1175Q350 1150 385 1150Q500 ${1150 + dent * 2} 640 1150H700Q735 1150 755 1175L880 1370Z`} fill="#ffd166" />
        <path d={`M285 1350L370 1205Q385 1190 405 1192Q450 ${1195 + dent} 520 ${1195 + dent * 0.9}V1350Z`} fill="#9fd0f5" />
        <path d={`M550 1350V${1195 + dent * 0.8}Q610 1190 690 1192Q712 1194 725 1215L815 1350Z`} fill="#9fd0f5" />
        <path d="M320 1330L385 1220M580 1320L640 1220" stroke="#fff" strokeWidth={16} opacity={0.7} />
        {/* grietas */}
        {crack > 0
          ? [[450, 1270, "a"], [630, 1265, "b"]].map(([cx, cy, s]) => (
              <g key={s as string} stroke="#fff" strokeWidth={5} fill="none">
                {range(9).map((i) => {
                  const a = (i / 9) * Math.PI * 2 + random(`${s}a${i}`) * 0.5;
                  const r = (40 + random(`${s}r${i}`) * 75) * crack;
                  return <path key={i} d={`M${cx} ${cy}L${Number(cx) + Math.cos(a) * r * 0.5 + 9} ${Number(cy) + Math.sin(a) * r * 0.45}L${Number(cx) + Math.cos(a) * r} ${Number(cy) + Math.sin(a) * r * 0.85}`} />;
                })}
              </g>
            ))
          : null}
        {/* carrocería */}
        <path d="M80 1600V1450Q90 1385 180 1370H890Q990 1385 1005 1470V1600Q1000 1630 970 1630H115Q85 1630 80 1600Z" fill="#ffd166" />
        <path d="M95 1520H995" stroke="#e8ab3c" strokeWidth={34} />
        <path d="M540 1380V1600M470 1430H505M600 1430H635" fill="none" />
        <rect x={935} y={1430} width={62} height={48} rx={16} fill={alarm ? "#fff" : "#ffb347"} />
        <rect x={86} y={1430} width={52} height={48} rx={14} fill={alarm ? "#ff2d3d" : "#c8362b"} />
        {alarm ? (
          <g stroke="none">
            <circle cx={970} cy={1455} r={140} fill="#ffb347" opacity={0.6} filter="url(#blur40)" />
            <circle cx={110} cy={1455} r={140} fill="#ff2d3d" opacity={0.6} filter="url(#blur40)" />
          </g>
        ) : null}
        {/* abolladura */}
        {hit >= 0 ? (
          <g fill="none">
            <ellipse cx={500} cy={1150 + dent} rx={46} ry={14} fill="#3a2a22" />
            <path d={`M455 ${1150 + dent}l-48 -18M545 ${1150 + dent}l52 -22M470 ${1162 + dent}l-30 24M535 ${1162 + dent}l34 22`} strokeWidth={8} />
          </g>
        ) : null}
      </g>
      <Wheel x={270} />
      <Wheel x={810} />
    </g>
  );
};
