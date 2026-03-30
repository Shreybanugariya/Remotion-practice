import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { AnimatedText } from "./AnimatedText";

type Props = {
  title: string;
  subtitle: string;
  category: "coding" | "geopolitics";
  duration: number; // in frames
};

const GRADIENTS = {
  coding: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  geopolitics: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
};
const ACCENTS = { coding: "#89b4fa", geopolitics: "#f9a825" };

export const IntroScene: React.FC<Props> = ({ title, subtitle, category, duration }) => {
  const frame = useCurrentFrame();
  const accent = ACCENTS[category];
  const lineWidth = interpolate(frame, [20, 50], [0, 200], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: GRADIENTS[category], justifyContent: "center", alignItems: "center", opacity: fadeOut }}>
      {/* Decorative circles */}
      {[...Array(5)].map((_, i) => {
        const s = interpolate(frame, [i * 5, i * 5 + 30], [0, 1], { extrapolateRight: "clamp" });
        return (
          <div key={i} style={{
            position: "absolute",
            width: 300 + i * 100,
            height: 300 + i * 100,
            borderRadius: "50%",
            border: `1px solid rgba(255,255,255,${0.03 + i * 0.01})`,
            transform: `scale(${s})`,
          }} />
        );
      })}
      {/* Category badge */}
      <div style={{
        background: accent,
        color: "#000",
        padding: "6px 24px",
        borderRadius: 20,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: 2,
        textTransform: "uppercase",
        marginBottom: 24,
        opacity: interpolate(frame, [5, 15], [0, 1], { extrapolateRight: "clamp" }),
      }}>
        {category === "coding" ? "⚡ CODING" : "🌍 GEOPOLITICS"}
      </div>
      <AnimatedText text={title} fontSize={64} color="#fff" startAt={10} />
      <div style={{ height: 16 }} />
      <div style={{ width: lineWidth, height: 3, background: accent, borderRadius: 2 }} />
      <div style={{ height: 16 }} />
      <AnimatedText text={subtitle} fontSize={28} color="rgba(255,255,255,0.7)" startAt={25} weight={400} />
    </AbsoluteFill>
  );
};