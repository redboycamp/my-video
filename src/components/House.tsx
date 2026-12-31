import React from "react";
import { OUTLINE } from "./Person";

// Fachada con ventanas cálidas, guirnalda de luces y suelo del patio.
export const House: React.FC = () => (
  <g stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
    <rect x={-20} y={850} width={1120} height={750} fill="#c4553b" />
    <path d="M -40 860 L 250 640 L 540 860 L 830 660 L 1120 860 Z" fill="#7a2e2a" />
    {[90, 420, 750].map((x) => (
      <g key={x}>
        <rect x={x} y={950} width={240} height={300} fill="#ffcf5c" />
        <path d={`M ${x} 950 q 70 110 0 300 Z M ${x + 240} 950 q -70 110 0 300 Z`} fill="#e8763a" />
        <path d={`M ${x + 120} 950 v 300 M ${x} 1100 h 240`} fill="none" />
        <rect x={x - 20} y={1250} width={280} height={36} fill="#f4a261" />
      </g>
    ))}
    <path d="M -10 890 Q 270 990 540 890 Q 810 990 1090 890" fill="none" />
    {Array.from({ length: 13 }, (_, i) => {
      const x = 40 + i * 83;
      const t = (x % 540) / 540;
      return <circle key={i} cx={x} cy={902 + 4 * t * (1 - t) * 50} r={18} fill={["#ffd23f", "#ff5a5f", "#3ddc97", "#4cc9f0"][i % 4]} strokeWidth={6} />;
    })}
    <rect x={-20} y={1590} width={1120} height={350} fill="#8a5a3b" />
    <path d="M -20 1700 H 1100 M -20 1820 H 1100" fill="none" />
  </g>
);
