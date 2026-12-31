import React from "react";

// Filtros y degradados que usan los componentes de la calle.
export const SceneDefs: React.FC = () => (
  <defs>
    <filter id="blur8" filterUnits="userSpaceOnUse" x={-200} y={-1100} width={1480} height={3220}>
      <feGaussianBlur stdDeviation="8" />
    </filter>
    <filter id="blur40" filterUnits="userSpaceOnUse" x={-300} y={-1100} width={1680} height={3320}>
      <feGaussianBlur stdDeviation="40" />
    </filter>
    <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8a5a92" />
      <stop offset="0.3" stopColor="#453a70" />
      <stop offset="1" stopColor="#241f48" />
    </linearGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.55" r="0.75">
      <stop offset="0.6" stopColor="#02041a" stopOpacity="0" />
      <stop offset="1" stopColor="#02041a" stopOpacity="0.65" />
    </radialGradient>
  </defs>
);
