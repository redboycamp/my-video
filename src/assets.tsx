import React, {useId} from 'react';

export type AssetProps = {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  fill?: string;
};

const INK = '#141414';

const tf = (x: number, y: number, rotation: number, scale: number) =>
  `translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`;

const useSvgId = (name: string) => `${name}-${useId().replace(/:/g, '')}`;

export const BgBlurDef: React.FC<{stdDeviation?: number}> = ({stdDeviation = 5}) => (
  <defs>
    <filter id="bgBlur" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation={stdDeviation} />
    </filter>
  </defs>
);

/** Origen: centro de la cabeza. La cola sale hacia la izquierda y arriba. */
export const GlassDrop: React.FC<AssetProps> = ({
  x = 0, y = 0, scale = 1, rotation = 0, fill = '#8fd8e8',
}) => {
  const id = useSvgId('drop');
  const body =
    'M -70 -72 C -30 -112 72 -104 100 -30 C 126 45 70 108 0 102 ' +
    'C -68 96 -105 38 -122 -8 C -150 -80 -215 -88 -275 -108 ' +
    'C -320 -124 -340 -160 -390 -166 C -338 -176 -310 -140 -268 -126 ' +
    'C -200 -106 -125 -125 -70 -72 Z';
  return (
    <g transform={tf(x, y, rotation, scale)}>
      <defs>
        <radialGradient id={id} cx="62%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
          <stop offset="45%" stopColor={fill} stopOpacity={0.75} />
          <stop offset="100%" stopColor={fill} stopOpacity={0.95} />
        </radialGradient>
      </defs>
      <path d={body} fill={`url(#${id})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 28 -64 Q 76 -44 78 8" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
      <circle cx={72} cy={38} r={8} fill="#fff" />
      <path d="M -70 30 Q -20 88 52 72" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <path d="M -100 -48 Q -170 -108 -250 -115" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** Origen: centro de la superficie superior. */
export const WoodenTable: React.FC<AssetProps> = ({
  x = 0, y = 0, scale = 1, rotation = 0, fill = '#b9773f',
}) => (
  <g transform={tf(x, y, rotation, scale)} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <ellipse cx={0} cy={430} rx={520} ry={55} fill="#000" opacity={0.2} stroke="none" />
    {[-270, 270].map((lx) => (
      <path key={lx} d={`M ${lx - 28} -40 h 56 l -8 340 h -40 Z`} fill="#6e4021" />
    ))}
    {[-430, 430].map((lx) => (
      <path key={lx} d={`M ${lx - 40} 100 h 80 l -14 330 h -52 Z`} fill="#8a522a" />
    ))}
    <path d="M -380 -110 H 380 L 500 100 H -500 Z" fill={fill} />
    <path d="M -500 100 H 500 V 160 H -500 Z" fill="#8a522a" />
    {Array.from({length: 4}, (_, i) => {
      const t = (i + 1) / 5;
      return (
        <path
          key={i}
          d={`M ${-380 + 760 * t} -106 L ${-500 + 1000 * t} 96`}
          stroke="#7a4822"
          strokeWidth={4}
          opacity={0.7}
        />
      );
    })}
    <path d="M -360 -90 H 200" stroke="#ffd9a0" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Origen: centro de la base. Las pinzas sujetan a y = -380. */
export const DropStand: React.FC<AssetProps> = ({
  x = 0, y = 0, scale = 1, rotation = 0, fill = '#7d8a99',
}) => (
  <g transform={tf(x, y, rotation, scale)} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M -180 -35 H 100 L 130 0 H -210 Z" fill={fill} />
    <path d="M -210 0 H 130 V 30 H -210 Z" fill="#4b5563" />
    <rect x={-145} y={-520} width={32} height={500} rx={10} fill={fill} />
    <path d="M -137 -500 V -50" stroke="#fff" strokeWidth={6} opacity={0.5} />
    <rect x={-160} y={-410} width={62} height={60} rx={10} fill="#4b5563" />
    <path d="M -98 -396 H 0 V -364 H -98 Z" fill={fill} />
    {[-1, 1].map((s) => (
      <path
        key={s}
        d={`M 0 ${-380 + s * 16} Q 50 ${-380 + s * 62} 90 ${-380 + s * 24}`}
        fill="none"
        stroke="#d9a441"
        strokeWidth={18}
        strokeLinecap="round"
      />
    ))}
    <circle cx={-129} cy={-380} r={13} fill="#d9a441" />
  </g>
);

/** Origen: centro de la bala. Apunta a la derecha. */
export const Bullet: React.FC<AssetProps> = ({
  x = 0, y = 0, scale = 1, rotation = 0, fill = '#d98c4a',
}) => (
  <g transform={tf(x, y, rotation, scale)} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M 10 -45 C 80 -45 130 -20 140 0 C 130 20 80 45 10 45 Z" fill={fill} />
    <rect x={-120} y={-48} width={135} height={96} rx={8} fill="#e2b847" />
    <rect x={-140} y={-52} width={24} height={104} rx={6} fill="#b88a2a" />
    <path d="M -100 -25 H -5 M 25 -25 Q 70 -25 100 -12" fill="none" stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Matraz Erlenmeyer. Origen: centro de la base. */
export const LabFlask: React.FC<AssetProps> = ({
  x = 0, y = 0, scale = 1, rotation = 0, fill = '#5fd39a',
}) => (
  <g transform={tf(x, y, rotation, scale)} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path
      d="M -45 -300 V -200 L -135 -40 Q -150 0 -105 0 H 105 Q 150 0 135 -40 L 45 -200 V -300 Z"
      fill="#dff4ff"
      fillOpacity={0.45}
    />
    <path d="M -90 -120 Q -45 -140 0 -120 T 90 -120 L 130 -40 Q 144 -8 105 -8 H -105 Q -144 -8 -130 -40 Z" fill={fill} />
    <rect x={-58} y={-318} width={116} height={24} rx={11} fill="#dff4ff" />
    {[[-40, -55, 13], [25, -80, 9], [55, -40, 15]].map(([cx, cy, r]) => (
      <circle key={cx} cx={cx} cy={cy} r={r} fill="#fff" opacity={0.55} stroke="none" />
    ))}
    <path d="M -25 -275 V -195 L -100 -60" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.85} />
  </g>
);
