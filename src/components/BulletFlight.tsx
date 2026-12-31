import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";
import { Skyline } from "./Sky";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// La cámara sube pegada a la bala: la ciudad queda abajo y las nubes pasan de largo.
export const BulletFlight: React.FC = () => {
  const t = useCurrentFrame();
  const city = interpolate(t, [0, 50], [0, 1], clamp);
  const zoom = interpolate(t, [0, 50], [1, 1.35], clamp);
  const spin = (t * 37) % 240;
  const wobble = Math.sin(t / 3) * 2.5;
  return (
    <g>
      <defs>
        <linearGradient id="high" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#020314" />
          <stop offset="0.6" stopColor="#14196a" />
          <stop offset="1" stopColor="#8a478f" />
        </linearGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a4312" />
          <stop offset="0.35" stopColor="#ffd97a" />
          <stop offset="0.6" stopColor="#e9a23b" />
          <stop offset="1" stopColor="#6b3810" />
        </linearGradient>
        <clipPath id="slug">
          <path d="M-120 260V-40Q-116 -260 0 -340Q116 -260 120 -40V260Z" />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#high)" />
      {range(130).map((i) => {
        const speed = 3 + random(`vs${i}`) * 9;
        return <rect key={i} x={random(`vx${i}`) * 1080} y={(random(`vy${i}`) * 1920 + t * speed) % 1920} width={3} height={3 + speed * 3} rx={1.5} fill="#fff" opacity={0.35 + random(`vo${i}`) * 0.5} />;
      })}
      {/* la ciudad se aleja */}
      <g transform={`translate(540 ${1830 + city * 260}) scale(${1.7 - city * 0.7}) translate(-540 -1160)`}>
        <Skyline />
        <rect x={-300} y={1190} width={1680} height={400} fill="#1d1a52" />
      </g>
      {range(7).map((i) => {
        const y = ((random(`cy${i}`) * 2400 + t * (26 + i * 5)) % 2400) - 240;
        const x = random(`cx${i}`) * 1080;
        return (
          <g key={i} transform={`translate(${x} ${y})`} fill="#b9a8e8" opacity={0.3} filter="url(#blur8)">
            <ellipse rx={190} ry={48} />
            <ellipse cx={-60} cy={-30} rx={90} ry={48} />
            <ellipse cx={55} cy={-22} rx={80} ry={40} />
          </g>
        );
      })}
      <g transform={`translate(${540 + Math.sin(t / 7) * 14} ${820 - t * 1.6}) rotate(${wobble}) scale(${zoom})`}>
        <path d="M-70 270Q0 620 -8 1400H8Q0 620 70 270Z" fill="#ffb347" opacity={0.75} filter="url(#blur40)" />
        <path d="M-14 265L0 1300L14 265Z" fill="#fff3c4" />
        <ellipse rx={230} ry={420} fill="#ffd27a" opacity={0.28} filter="url(#blur40)" />
        <path d="M-120 260V-40Q-116 -260 0 -340Q116 -260 120 -40V260Z" fill="url(#brass)" stroke={OUTLINE} strokeWidth={14} strokeLinejoin="round" />
        {/* estrías que giran */}
        <g clipPath="url(#slug)">
          {range(3).map((i) => {
            const x = ((spin + i * 80) % 240) - 120;
            return <path key={i} d={`M${x - 30} 230L${x + 30} 40`} stroke="#7a4312" strokeWidth={14} strokeLinecap="round" opacity={0.75} />;
          })}
          <path d="M-120 60H120" stroke={OUTLINE} strokeWidth={9} />
          <path d="M-120 225H120V270H-120Z" fill="#8a5018" />
        </g>
        <path d="M-70 30V-60Q-64 -190 -14 -262" fill="none" stroke="#fff6d8" strokeWidth={20} strokeLinecap="round" />
        {/* aire cortado en la punta */}
        {[0, 1].map((i) => (
          <path key={i} d={`M${-170 - i * 60} ${-150 + i * 80}Q0 ${-520 - i * 40} ${170 + i * 60} ${-150 + i * 80}`} fill="none" stroke="#cfe6ff" strokeWidth={9 - i * 3} strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t / 2 + i)} />
        ))}
      </g>
    </g>
  );
};
