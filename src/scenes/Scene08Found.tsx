import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { range } from "../components/camera";
import { Girl, Parent, SparklerTip } from "../components/Family";
import { OUTLINE } from "../components/Person";
import { Patio } from "../components/Patio";
import { SceneDefs } from "../components/SceneDefs";
import { Sky, Skyline } from "../components/Sky";

// "At 1:30 a.m., police say, a stray bullet found her." (34,17 s a 37,77 s).
export const SCENE08_FRAMES = 108;
const PATIO = 32; // del reloj al patio
const FALL = 74; // corte al suelo: sin impacto, solo la bengala
const LAND = 84;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CONFETTI = ["#ffd166", "#ff7fa8", "#6fe0d0", "#a58cf0", "#fff"];

// Reloj de pared que llega a la 1:30 (sin números).
const Clock: React.FC<{ t: number }> = ({ t }) => {
  const k = interpolate(t, [0, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const hour = -20 + 65 * k; // 45° = 1:30
  const minute = -180 + 360 * k;
  return (
    <g>
      <rect width={1080} height={1920} fill="#2a1d4a" />
      {range(12).map((i) => (
        <rect key={i} x={i * 96} width={46} height={1920} fill="#34255c" />
      ))}
      <circle cx={540} cy={900} r={620} fill="#ffb35c" opacity={0.2} filter="url(#blur40)" />
      <g transform={`translate(540 900) scale(${1 + t * 0.004})`} stroke={OUTLINE} strokeLinecap="round">
        <circle r={400} fill="#4fd1c5" strokeWidth={20} />
        <circle r={340} fill="#fff8e1" strokeWidth={16} />
        {range(12).map((i) => (
          <path key={i} d={`M0 -305V${i % 3 ? -275 : -245}`} transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 16 : 30} />
        ))}
        <path d="M0 0V-180" strokeWidth={42} transform={`rotate(${hour})`} />
        <path d="M0 0V-280" strokeWidth={26} transform={`rotate(${minute})`} />
        <circle r={34} fill="#e5484d" strokeWidth={12} />
      </g>
    </g>
  );
};

// El patio más tarde y más oscuro; una estela fina baja del cielo.
const Yard: React.FC<{ t: number }> = ({ t }) => {
  const zoom = interpolate(t, [PATIO, FALL], [1.04, 1.24], clamp);
  const p = interpolate(t, [PATIO + 6, FALL], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const x = 700 - p * 170;
  const y = -100 + p * 1000;
  return (
    <g>
      <g transform={`translate(540 1450) scale(${zoom}) translate(-540 -1450)`}>
        <Sky />
        <g transform="translate(540 1000) scale(1.9) translate(-556 -1160)">
          <Skyline />
        </g>
        <rect x={-200} y={1000} width={1480} height={500} fill="#1d1a52" />
        <Patio />
        <g transform="translate(225 1650) scale(0.6)">
          <Parent face={1} />
        </g>
        <g transform="translate(855 1630) scale(0.57)">
          <Parent mom face={-1} />
        </g>
        <g transform="translate(520 1850) scale(0.68)">
          <Girl />
        </g>
      </g>
      <rect width={1080} height={1920} fill="#060a2e" opacity={0.38} />
      {p > 0 ? (
        <g strokeLinecap="round">
          <path d={`M${x + 70} ${y - 420}L${x} ${y}`} stroke="#ffb347" strokeWidth={22} filter="url(#blur8)" />
          <path d={`M${x + 52} ${y - 310}L${x} ${y}`} stroke="#fff3c4" strokeWidth={7} />
          <circle cx={x} cy={y} r={10} fill="#fff" />
        </g>
      ) : null}
    </g>
  );
};

// Primer plano del suelo: la bengala cae, chisporrotea y se apaga.
const Floor: React.FC<{ t: number }> = ({ t }) => {
  const fall = interpolate(t, [FALL, LAND], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const k = t - LAND;
  const bounce = k >= 0 && k < 10 ? Math.sin((k / 10) * Math.PI) * 60 : 0;
  const y = 300 + fall * 1000 - bounce;
  const angle = -70 + fall * 82;
  const life = interpolate(t, [LAND, LAND + 18], [1, 0], clamp);
  const zoom = interpolate(t, [FALL, SCENE08_FRAMES], [1, 1.12], clamp);
  return (
    <g transform={`translate(540 1300) scale(${zoom}) translate(-540 -1300)`}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#4a3150" />
      <g stroke="#31203c" strokeWidth={12} fill="none">
        {[480, 700, 980, 1340, 1800].map((v) => (
          <path key={v} d={`M-200 ${v}H1280`} />
        ))}
        {range(9).map((i) => (
          <path key={i} d={`M${540 + (i - 4) * 180} 300L${540 + (i - 4) * 520} 2100`} />
        ))}
      </g>
      {range(45).map((i) => {
        const cx = random(`fx${i}`) * 1080;
        const cy = 650 + random(`fy${i}`) * 1200;
        return <rect key={i} x={cx} y={cy} width={34} height={18} rx={4} fill={CONFETTI[i % 5]} opacity={0.75} transform={`rotate(${random(`fr${i}`) * 180} ${cx} ${cy})`} />;
      })}
      <circle cx={680} cy={1300} r={420} fill="#ffb347" opacity={0.45 * life} filter="url(#blur40)" />
      <ellipse cx={540} cy={1340} rx={300 * fall} ry={30} fill="#05031a" opacity={0.5} />
      <g transform={`translate(540 ${y}) rotate(${angle})`}>
        <path d="M-280 0H230" stroke={OUTLINE} strokeWidth={34} strokeLinecap="round" />
        <path d="M-280 0H230" stroke="#c9c4de" strokeWidth={16} strokeLinecap="round" />
        <path d="M30 0H230" stroke="#6c6470" strokeWidth={30} strokeLinecap="round" />
        {life > 0.02 ? <SparklerTip x={230} y={0} power={1.9 * life} /> : <circle cx={230} cy={0} r={16} fill="#ff5a2d" opacity={interpolate(t, [LAND + 18, SCENE08_FRAMES], [1, 0.25], clamp)} />}
      </g>
      {/* hilo de humo al apagarse */}
      {k > 14
        ? range(9).map((i) => {
            const q = Math.max(0, k - 14 - i * 1.6);
            return q > 0 ? <circle key={i} cx={765 + Math.sin(q / 4 + i) * (10 + q * 2)} cy={1348 - q * 26} r={14 + q * 2.4} fill="#cfc6e6" opacity={Math.max(0, 0.4 - q / 60)} filter="url(#blur8)" /> : null;
          })
        : null}
    </g>
  );
};

export const Scene08Found: React.FC = () => {
  const t = useCurrentFrame();
  const cold = interpolate(t, [LAND, SCENE08_FRAMES], [0, 0.55], clamp);
  const blink = interpolate(t, [PATIO, PATIO + 6], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SceneDefs />
        {t < PATIO ? <Clock t={t} /> : t < FALL ? <Yard t={t} /> : <Floor t={t} />}
        {t >= PATIO && t < FALL ? <rect width={1080} height={1920} fill="#03051c" opacity={blink} /> : null}
        <rect width={1080} height={1920} fill="#0a1030" opacity={cold} />
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
