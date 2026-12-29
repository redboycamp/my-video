import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const opacidad = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050816",
        color: "#ffcf70",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 64,
        fontFamily: "sans-serif",
        opacity: opacidad,
      }}
    >
      Prueba lista
    </AbsoluteFill>
  );
};
