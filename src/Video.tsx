import React from "react";
import { AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile } from "remotion";
import { Scene01Shot } from "./scenes/Scene01Shot";

// Usa la voz real si está en public/; si no, la pista en silencio generada.
const voice = () =>
  getStaticFiles().some((f) => f.name === "narracion.mp3") ? "narracion.mp3" : "narracion.wav";

// Inicio de cada escena en frames: Math.round(ms * 0.03).
export const Video: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050816" }}>
    <Audio src={staticFile(voice())} />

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
