import React from "react";
import { Composition } from "remotion";
import { TOTAL } from "./dropTiming";
import { DropVideo } from "./DropVideo";
import { TOTAL_FRAMES, Video } from "./Video";

export const Root: React.FC = () => (
  <>
    {/* "Main" es la que renderiza el workflow: video 2, la lágrima del príncipe Ruperto */}
    <Composition id="Main" component={DropVideo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    {/* Video 1: la bala */}
    <Composition id="Bullet" component={Video} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
