import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const Title: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        color: "#ffcf70",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 80,
        fontSize: 64,
        fontFamily: "sans-serif",
        opacity,
      }}
    >
      {text}
    </AbsoluteFill>
  );
};
