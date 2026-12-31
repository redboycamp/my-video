import React from "react";
import { OUTLINE } from "./Person";

const BODY = "M-120 260V-40Q-116 -260 0 -340Q116 -260 120 -40V260Z";

// Bala de latón con estrías que giran. (0, 0) = centro; punta hacia arriba.
export const Bullet: React.FC<{ t: number }> = ({ t }) => {
  const spin = (t * 37) % 240;
  return (
    <g>
      <defs>
        <linearGradient id="bulletBrass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a4312" />
          <stop offset="0.35" stopColor="#ffd97a" />
          <stop offset="0.6" stopColor="#e9a23b" />
          <stop offset="1" stopColor="#6b3810" />
        </linearGradient>
        <clipPath id="bulletClip">
          <path d={BODY} />
        </clipPath>
      </defs>
      <ellipse rx={230} ry={420} fill="#ffd27a" opacity={0.35} filter="url(#blur40)" />
      <path d={BODY} fill="url(#bulletBrass)" stroke={OUTLINE} strokeWidth={18} strokeLinejoin="round" />
      <g clipPath="url(#bulletClip)">
        {[0, 1, 2].map((i) => {
          const x = ((spin + i * 80) % 240) - 120;
          return <path key={i} d={`M${x - 30} 230L${x + 30} 40`} stroke="#7a4312" strokeWidth={16} strokeLinecap="round" opacity={0.75} />;
        })}
        <path d="M-120 60H120" stroke={OUTLINE} strokeWidth={11} />
        <path d="M-120 225H120V270H-120Z" fill="#8a5018" />
      </g>
      <path d="M-70 30V-60Q-64 -190 -14 -262" fill="none" stroke="#fff6d8" strokeWidth={22} strokeLinecap="round" />
    </g>
  );
};
