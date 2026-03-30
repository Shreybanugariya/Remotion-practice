import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

type Props = {
  text: string;
  startAt?: number;
  fontSize?: number;
  color?: string;
  align?: "left" | "center";
  weight?: number;
};

export const AnimatedText: React.FC<Props> = ({
  text,
  startAt = 0,
  fontSize = 48,
  color = "#FFFFFF",
  align = "center",
  weight = 700,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");

  return (
    <div style={{ textAlign: align, display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", gap: "0.3em" }}>
      {words.map((word, i) => {
        const delay = startAt + i * 4;
        const opacity = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateRight: "clamp" });
        const y = interpolate(frame, [delay, delay + 10], [20, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        return (
          <span key={i} style={{ fontSize, fontWeight: weight, color, opacity, transform: `translateY(${y}px)`, display: "inline-block" }}>
            {word}
          </span>
        );
      })}
    </div>
  );
};