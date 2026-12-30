import React from "react";
import { AbsoluteFill } from "remotion";
import { Title } from "./components/Title";

export type VideoProps = {
  title: string;
};

export const Video: React.FC<VideoProps> = ({ title }) => (
  <AbsoluteFill style={{ backgroundColor: "#050816" }}>
    <Title text={title} />
  </AbsoluteFill>
);
