import React from "react";

export const OUTLINE = "#1a0f0a";

type Props = {
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  skin?: string;
  hair?: string;
  look?: number; // pupilas: -1 (abajo) a 1 (arriba)
  mouth?: "smile" | "grin" | "open";
  arms?: "down" | "up" | "none";
};

// Personaje de cabeza redonda con gafas. (x, y) = centro de la cabeza.
export const Person: React.FC<Props> = ({
  x, y, scale = 1, shirt, skin = "#f2b285", hair = "#4a2412",
  look = 0, mouth = "smile", arms = "down",
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
    {arms !== "none" && [-1, 1].map((s) => (
      <g key={s}>
        <path d={arms === "up" ? `M ${s * 100} 190 Q ${s * 210} 90 ${s * 190} -60` : `M ${s * 110} 190 Q ${s * 175} 290 ${s * 150} 390`} fill="none" stroke={OUTLINE} strokeWidth={62} />
        <path d={arms === "up" ? `M ${s * 100} 190 Q ${s * 210} 90 ${s * 190} -60` : `M ${s * 110} 190 Q ${s * 175} 290 ${s * 150} 390`} fill="none" stroke={shirt} strokeWidth={42} />
        <circle cx={s * (arms === "up" ? 190 : 150)} cy={arms === "up" ? -75 : 400} r={34} fill={skin} />
      </g>
    ))}
    <path d="M -130 470 L -120 200 Q -100 120 0 120 Q 100 120 120 200 L 130 470 Z" fill={shirt} />
    <path d="M 40 130 Q 100 140 120 200 L 130 470 L 60 470 Z" fill="#000" opacity={0.18} stroke="none" />
    <circle r={140} fill={skin} />
    <path d="M 70 -115 A 135 135 0 0 1 70 115 A 170 170 0 0 0 70 -115 Z" fill="#000" opacity={0.14} stroke="none" />
    <path d="M -138 -20 Q -150 -165 0 -160 Q 150 -165 138 -20 Q 95 -105 20 -92 Q -70 -70 -138 -20 Z" fill={hair} />
    {[-55, 55].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={0} r={46} fill="#fff" />
        <circle cx={cx} cy={-look * 18} r={17} fill={OUTLINE} stroke="none" />
        <circle cx={cx + 6} cy={-look * 18 - 6} r={6} fill="#fff" stroke="none" />
      </g>
    ))}
    <path d="M -9 -5 Q 0 -18 9 -5 M -101 -5 L -138 -18 M 101 -5 L 138 -18" fill="none" />
    {mouth === "smile" && <path d="M -40 72 Q 0 108 40 72" fill="none" />}
    {mouth === "grin" && <path d="M -55 66 Q 0 140 55 66 Z" fill="#fff" />}
    {mouth === "open" && <ellipse cx={0} cy={88} rx={30} ry={36} fill="#7a1f1f" />}
  </g>
);
