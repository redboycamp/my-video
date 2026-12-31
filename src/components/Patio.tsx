import React from "react";
import { random, useCurrentFrame } from "remotion";
import { range } from "./camera";
import { OUTLINE } from "./Person";

const HORIZON = 1330;

// Patio trasero: casa, ventanas cálidas, guirnaldas, valla, baldosas y mesa.
export const Patio: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g stroke={OUTLINE} strokeWidth={10} strokeLinejoin="round">
      {/* casa art déco */}
      <path d={`M60 ${HORIZON}V850H330V780H750V850H1020V${HORIZON}Z`} fill="#ff8fa3" />
      <path d="M40 850H330M310 780H770M750 850H1040" stroke="#fff4e4" strokeWidth={30} />
      <circle cx={540} cy={850} r={42} fill="#ffd772" />
      {[130, 780].map((x) => (
        <g key={x}>
          <rect x={x - 90} y={920} width={360} height={360} fill="#ffb35c" opacity={0.3} stroke="none" filter="url(#blur40)" />
          <rect x={x} y={960} width={180} height={230} fill="#ffd772" />
          <path d={`M${x + 90} 960v230M${x} 1070h180`} stroke="#fff4e4" />
          <path d={`M${x - 24} 945H${x + 204}L${x + 184} 905H${x - 4}Z`} fill="#4fd1c5" />
        </g>
      ))}
      <path d={`M430 ${HORIZON}V1000Q540 930 650 1000V${HORIZON}Z`} fill="#173f5f" />
      <circle cx={610} cy={1150} r={14} fill="#ffd772" />
      {/* valla */}
      {range(22).map((i) => {
        const x = -20 + i * 52;
        if (x > 250 && x < 800) return null;
        return <path key={i} d={`M${x} ${HORIZON + 40}V1200L${x + 18} 1175L${x + 36} 1200V${HORIZON + 40}Z`} fill="#fff4e4" strokeWidth={7} />;
      })}
      {/* suelo */}
      <rect x={-200} y={HORIZON} width={1480} height={800} fill="#8a5a78" />
      <g stroke="#5f3b60" strokeWidth={8} fill="none">
        {[1350, 1390, 1450, 1540, 1670, 1840].map((y) => (
          <path key={y} d={`M-200 ${y}H1280`} />
        ))}
        {range(17).map((i) => (
          <path key={i} d={`M${540 + (i - 8) * 90} ${HORIZON}L${540 + (i - 8) * 290} 2000`} />
        ))}
      </g>
      {/* guirnaldas */}
      {[{ y: 680, sag: 150 }, { y: 830, sag: 90 }].map(({ y, sag }) => (
        <g key={y}>
          <path d={`M-20 ${y}Q540 ${y + sag * 2} 1100 ${y}`} fill="none" strokeWidth={5} />
          {range(12).map((i) => {
            const q = (i + 0.5) / 12;
            const x = -20 + 1120 * q;
            const cy = y + 4 * sag * q * (1 - q) + 22;
            const c = ["#ffe27a", "#ff7fa8", "#6fe0d0"][i % 3];
            return (
              <g key={i} stroke="none">
                <circle cx={x} cy={cy} r={48} fill={c} opacity={0.3 + 0.15 * Math.sin(frame / 5 + i * 1.7)} filter="url(#blur8)" />
                <circle cx={x} cy={cy} r={17} fill={c} />
              </g>
            );
          })}
        </g>
      ))}
      {/* mesa con pastel y vasos */}
      <path d="M-20 1500H240V1540H-20Z" fill="#d18a4f" />
      <path d="M30 1540V1700M200 1540V1700" strokeWidth={22} />
      <path d="M45 1500V1420H165V1500Z" fill="#fff4e4" />
      <path d="M45 1445q20 30 40 0t40 0t40 0" fill="none" stroke="#ff7fa8" />
      {[75, 105, 135].map((x) => (
        <g key={x}>
          <path d={`M${x} 1420v-40`} stroke="#4fd1c5" />
          <circle cx={x} cy={1366} r={11 + random(`v${x}${Math.floor(frame / 3)}`) * 3} fill="#ffd166" stroke="none" />
        </g>
      ))}
      <path d="M190 1455H232L224 1500H198Z" fill="#e5484d" strokeWidth={7} />
    </g>
  );
};
