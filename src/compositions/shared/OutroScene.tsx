import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "./AnimatedText";

export const OutroScene: React.FC<{ channel: string }> = ({ channel }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30], [0.8, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f0c29, #302b63)",
      justifyContent: "center",
      alignItems: "center",
      transform: `scale(${scale})`,
    }}>
      <AnimatedText text="Like & Subscribe" fontSize={56} color="#fff" startAt={5} />
      <div style={{ height: 20 }} />
      <AnimatedText text={`@${channel}`} fontSize={32} color="#89b4fa" startAt={20} weight={400} />
    </AbsoluteFill>
  );
};