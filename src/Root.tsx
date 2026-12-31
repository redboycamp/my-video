import React from "react";
import { Composition } from "remotion";
import { TOTAL_FRAMES, Video } from "./Video";

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
);
