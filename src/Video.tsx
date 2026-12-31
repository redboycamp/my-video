import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SCENE01_FRAMES, Scene01Shot } from "./scenes/Scene01Shot";
import { SCENE02_FRAMES, Scene02Forget } from "./scenes/Scene02Forget";
import { SCENE03_FRAMES, Scene03Rise } from "./scenes/Scene03Rise";
import { SCENE04_FRAMES, Scene04Fall } from "./scenes/Scene04Fall";
import { SCENE05_FRAMES, Scene05Drinks } from "./scenes/Scene05Drinks";
import { SCENE06_FRAMES, Scene06Angle } from "./scenes/Scene06Angle";
import { SCENE07_FRAMES, Scene07Miami } from "./scenes/Scene07Miami";
import { SCENE08_FRAMES, Scene08Found } from "./scenes/Scene08Found";
import { SCENE09_FRAMES, Scene09Candles } from "./scenes/Scene09Candles";

// Voz real de ElevenLabs (Liam, Eleven v4), 42,19 s, en public/.
const VOICE = "ElevenLabs_2026-12-30T18_36_22_Liam - Viral Short-Form Storyteller_eleven_v4.mp3";

// Para añadir otra escena: agrégala aquí con sus frames. La voz y la duración se ajustan solas.
const SCENES = [
  { Scene: Scene01Shot, frames: SCENE01_FRAMES },
  { Scene: Scene02Forget, frames: SCENE02_FRAMES },
  { Scene: Scene03Rise, frames: SCENE03_FRAMES },
  { Scene: Scene04Fall, frames: SCENE04_FRAMES },
  { Scene: Scene05Drinks, frames: SCENE05_FRAMES },
  { Scene: Scene06Angle, frames: SCENE06_FRAMES },
  { Scene: Scene07Miami, frames: SCENE07_FRAMES },
  { Scene: Scene08Found, frames: SCENE08_FRAMES },
  { Scene: Scene09Candles, frames: SCENE09_FRAMES },
];

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + s.frames, 0);

export const Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#03051c" }}>
    {/* La composición termina con la última escena, así que la voz se corta ahí. */}
    <Audio src={staticFile(VOICE)} />
    {SCENES.map(({ Scene, frames }, i) => (
      <Sequence key={i} from={SCENES.slice(0, i).reduce((sum, s) => sum + s.frames, 0)} durationInFrames={frames}>
        <Scene />
      </Sequence>
    ))}
  </AbsoluteFill>
);
