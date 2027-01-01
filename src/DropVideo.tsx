import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { MS, S2, S3, S4, TOTAL, VOICE, f } from "./dropTiming";
import { DropScene01, HIT } from "./scenes/DropScene01";
import { DropScene02 } from "./scenes/DropScene02";
import { DropScene03 } from "./scenes/DropScene03";
import { DropScene04 } from "./scenes/DropScene04";

const SCENES = [
  { Scene: DropScene01, from: 0, to: S2 },
  { Scene: DropScene02, from: S2, to: S3 },
  { Scene: DropScene03, from: S3, to: S4 },
  { Scene: DropScene04, from: S4, to: TOTAL },
];

// [frame, archivo en public/sfx/, volumen]. Todos anclados a la tabla de tiempos.
const SFX: [number, string, number][] = [
  [0, "whoosh", 0.9],
  [HIT, "impact", 1],
  [HIT + 3, "ricochet", 0.7],
  [f(MS.scratch), "ting", 0.7],
  [S2, "whoosh", 0.9],
  [S2 + 12, "clang", 1],
  [f(MS.car), "whoosh", 0.8],
  [f(MS.car) + 14, "crash", 1],
  [f(MS.pinch), "creak", 0.8],
  [f(MS.explode), "shatter", 1],
  [f(MS.explode), "boom", 0.9],
  [S3, "reverse", 0.8],
  [f(MS.molten), "whoosh", 0.6],
  [f(MS.molten) + 24, "splash", 1],
  [f(MS.skin), "ting", 0.8],
  [f(MS.core), "hit", 0.8],
  [f(MS.forces), "hit", 0.9],
  [f(MS.nick) + 8, "creak", 1],
  [f(MS.nick) + 8, "ting", 0.9],
  [f(MS.crack), "crack", 1],
  [f(MS.crack) + 26, "shatter", 1],
  [S4, "reverse", 0.7],
  [S4 + 30, "impact", 0.9],
  [f(MS.dies), "ricochet", 0.6],
  [f(MS.wave), "rumble", 0.9],
  [f(MS.still) - 8, "shatter", 1],
  [f(MS.still) - 8, "boom", 1],
];

export const DropVideo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1a0a30" }}>
    {VOICE ? <Audio src={staticFile(VOICE)} /> : null}
    {SFX.map(([from, name, volume], i) => (
      <Sequence key={`a${i}`} from={from}>
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume * 0.7} />
      </Sequence>
    ))}
    {SCENES.map(({ Scene, from, to }, i) => (
      <Sequence key={i} from={from} durationInFrames={to - from}>
        <Scene />
      </Sequence>
    ))}
  </AbsoluteFill>
);
