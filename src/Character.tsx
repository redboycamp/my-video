import React, {useId} from 'react';

export type Pose = 'two-fingers' | 'scratch-head' | 'cover-ears' | 'shrug' | 'wink';

export type CharacterProps = {
  pose: Pose;
  x?: number;
  y?: number;
  scale?: number;
  leanDeg?: number;
  progress?: number;
};

type Arm = {ex: number; ey: number; hx: number; hy: number; rot: number; two: number};
type State = {
  l: Arm;
  r: Arm;
  lift: number;
  browL: {y: number; r: number};
  browR: {y: number; r: number};
  eyeL: number;
  eyeR: number;
  smile: number;
};

const INK = '#141414';
const SKIN = '#f2c49b';
const RED = '#d62f34';
const HAIR = '#3a2418';

const restL: Arm = {ex: -225, ey: -225, hx: -225, hy: -140, rot: 180, two: 0};
const restR: Arm = {ex: 225, ey: -225, hx: 225, hy: -140, rot: 180, two: 0};
const REST: State = {
  l: restL, r: restR, lift: 0,
  browL: {y: 0, r: 0}, browR: {y: 0, r: 0},
  eyeL: 1, eyeR: 1, smile: 14,
};

const victory: Arm = {ex: 270, ey: -270, hx: 255, hy: -405, rot: 8, two: 1};

const POSES: Record<Pose, State> = {
  'two-fingers': {...REST, r: victory, smile: 30},
  wink: {...REST, r: victory, eyeL: 0, browL: {y: 8, r: -6}, browR: {y: -10, r: -4}, smile: 40},
  'scratch-head': {
    ...REST,
    r: {ex: 285, ey: -450, hx: 120, hy: -575, rot: -65, two: 0},
    browL: {y: 10, r: 14}, browR: {y: -22, r: -12}, eyeL: 0.75, smile: -8,
  },
  'cover-ears': {
    ...REST,
    l: {ex: -285, ey: -300, hx: -172, hy: -445, rot: 15, two: 0},
    r: {ex: 285, ey: -300, hx: 172, hy: -445, rot: -15, two: 0},
    lift: 15, browL: {y: 8, r: -16}, browR: {y: 8, r: 16}, eyeL: 0, eyeR: 0, smile: -20,
  },
  shrug: {
    ...REST,
    l: {ex: -250, ey: -260, hx: -305, hy: -360, rot: -70, two: 0},
    r: {ex: 250, ey: -260, hx: 305, hy: -360, rot: 70, two: 0},
    lift: 45, browL: {y: -22, r: -8}, browR: {y: -22, r: 8}, smile: -6,
  },
};

const mix = <T,>(a: T, b: T, t: number): T => {
  if (typeof a === 'number') return (a + ((b as number) - a) * t) as T;
  return Object.fromEntries(
    Object.entries(a as object).map(([k, v]) => [k, mix(v, (b as Record<string, unknown>)[k], t)]),
  ) as T;
};

const Limb: React.FC<{d: string; color: string; width: number}> = ({d, color, width}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={width + 16} />
    <path d={d} stroke={color} strokeWidth={width} />
  </g>
);

const ArmView: React.FC<{arm: Arm; side: -1 | 1; lift: number}> = ({arm, side, lift}) => (
  <g>
    <Limb d={`M ${side * 148} ${-295 - lift} L ${arm.ex} ${arm.ey} L ${arm.hx} ${arm.hy}`} color={RED} width={38} />
    <g transform={`translate(${arm.hx}, ${arm.hy}) rotate(${arm.rot})`}>
      {arm.two > 0.05 &&
        [-1, 1].map((s) => (
          <Limb key={s} d={`M ${s * 11} -15 L ${s * (11 + 20 * arm.two)} ${-15 - 70 * arm.two}`} color={SKIN} width={19} />
        ))}
      <Limb d={`M ${-side * 22} 4 L ${-side * 38} -20`} color={SKIN} width={17} />
      <circle r={36} fill={SKIN} stroke={INK} strokeWidth={8} />
    </g>
  </g>
);

const Eye: React.FC<{cx: number; open: number}> = ({cx, open}) =>
  open < 0.25 ? (
    <path d={`M ${cx - 24} -448 Q ${cx} -470 ${cx + 24} -448`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
  ) : (
    <g>
      <ellipse cx={cx} cy={-455} rx={17} ry={24 * open} fill={INK} />
      <circle cx={cx + 6} cy={-455 - 9 * open} r={5} fill="#fff" />
    </g>
  );

/** Origen: entre los pies. Altura aproximada: 640 px a scale = 1. */
export const Character: React.FC<CharacterProps> = ({
  pose, x = 0, y = 0, scale = 1, leanDeg = 0, progress = 1,
}) => {
  const clip = `body-${useId().replace(/:/g, '')}`;
  const s = mix(REST, POSES[pose], Math.min(1, Math.max(0, progress)));
  const body = <ellipse cx={0} cy={-350} rx={170} ry={250} />;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${leanDeg}) scale(${scale})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <Limb d={`M ${d * 65} -140 L ${d * 70} -25`} color="#8f1d24" width={40} />
          <ellipse cx={d * 88} cy={-16} rx={52} ry={24} fill="#2b2b30" stroke={INK} strokeWidth={8} />
        </g>
      ))}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 162} cy={-445} rx={24} ry={33} fill={SKIN} stroke={INK} strokeWidth={8} />
      ))}
      <defs>
        <clipPath id={clip}>{body}</clipPath>
      </defs>
      <g fill={SKIN}>{body}</g>
      <g clipPath={`url(#${clip})`}>
        <path
          d={`M -200 ${-315 - s.lift} Q 0 ${-255 - s.lift * 0.4} 200 ${-315 - s.lift} V 0 H -200 Z`}
          fill={RED}
          stroke={INK}
          strokeWidth={8}
        />
        <path d="M 0 -270 V -100" stroke="#8f1d24" strokeWidth={8} />
      </g>
      <g fill="none" stroke={INK} strokeWidth={10}>{body}</g>

      <path
        d="M -48 -585 L -55 -625 L -28 -614 L -18 -652 L 6 -626 L 27 -655 L 34 -620 L 60 -628 L 48 -585 Q 25 -548 0 -545 Q -30 -550 -48 -585 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
      />

      <Eye cx={-58} open={s.eyeL} />
      <Eye cx={58} open={s.eyeR} />
      {([[-58, s.browL], [58, s.browR]] as const).map(([cx, b]) => (
        <path
          key={cx}
          d={`M ${cx - 33} 0 Q ${cx} -12 ${cx + 33} 0`}
          transform={`translate(0, ${-500 + b.y}) rotate(${b.r}, ${cx}, 0)`}
          fill="none"
          stroke={INK}
          strokeWidth={12}
          strokeLinecap="round"
        />
      ))}
      <path d={`M -38 -378 Q 0 ${-378 + s.smile} 38 -378`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />

      <ArmView arm={s.l} side={-1} lift={s.lift} />
      <ArmView arm={s.r} side={1} lift={s.lift} />
    </g>
  );
};
