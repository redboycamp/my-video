import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene01Shot } from "./scenes/Scene01Shot";

// Voz real de ElevenLabs (Liam, Eleven v4), 42,19 s, en public/.
const VOICE = "ElevenLabs_2026-12-30T18_36_22_Liam - Viral Short-Form Storyteller_eleven_v4.mp3";

// Inicio de cada escena en frames: Math.round(ms * 0.03).
export const Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050816" }}>
    <Audio src={staticFile(VOICE)} />

    <Sequence from={0} durationInFrames={143}>
      <Scene01Shot />
    </Sequence>

    <Sequence from={143} durationInFrames={102}>{null}</Sequence>
    <Sequence from={245} durationInFrames={164}>{null}</Sequence>
    <Sequence from={409} durationInFrames={137}>{null}</Sequence>
    <Sequence from={546} durationInFrames={96}>{null}</Sequence>
    <Sequence from={642} durationInFrames={220}>{null}</Sequence>
    <Sequence from={862} durationInFrames={163}>{null}</Sequence>
    <Sequence from={1025} durationInFrames={108}>{null}</Sequence>
    <Sequence from={1133} durationInFrames={133}>{null}</Sequence>
  </AbsoluteFill>
);
