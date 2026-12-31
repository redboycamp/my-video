import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={1266}
    fps={30}
    width={1080}
    height={1920}
  />
);
