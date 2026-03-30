import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

type Props = {
  lines: { code: string; highlight?: boolean }[];
  highlightLine?: number;   // 0-indexed, which line to "glow"
  startAt?: number;
  language?: string;
};

const COLORS: Record<string, string> = {
  keyword: "#c678dd",   // purple — if, for, def, function
  string: "#98c379",    // green — "hello"
  comment: "#5c6370",   // gray — // comment
  number: "#d19a66",    // orange — 42
  fn: "#61afef",        // blue — function names
  default: "#abb2bf",   // light gray
};

function tokenize(code: string) {
  // Very basic tokenizer for display purposes
  const tokens: { text: string; color: string }[] = [];
  const regex = /(\/\/.*|#.*|"[^"]*"|'[^']*'|\b(?:def|function|const|let|var|if|else|for|while|return|import|from|class|in|range|len|print|console|log|true|false|null|None|True|False)\b|\b\d+\b|\w+|[^\w\s]|\s+)/g;
  let match;
  while ((match = regex.exec(code)) !== null) {
    const t = match[0];
    let color = COLORS.default;
    if (/^(\/\/|#)/.test(t)) color = COLORS.comment;
    else if (/^["']/.test(t)) color = COLORS.string;
    else if (/^(def|function|const|let|var|if|else|for|while|return|import|from|class|in)$/.test(t)) color = COLORS.keyword;
    else if (/^(range|len|print|console|log|true|false|null|None|True|False)$/.test(t)) color = COLORS.fn;
    else if (/^\d+$/.test(t)) color = COLORS.number;
    tokens.push({ text: t, color });
  }
  return tokens;
}

export const CodeBlock: React.FC<Props> = ({ lines, highlightLine, startAt = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{
      background: "#1e1e2e",
      borderRadius: 16,
      padding: "24px 32px",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      fontSize: 22,
      lineHeight: 1.8,
      boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      border: "1px solid #313244",
      minWidth: 700,
    }}>
      {/* Window dots */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#f38ba8" }} />
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#f9e2af" }} />
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#a6e3a1" }} />
      </div>

      {lines.map((line, i) => {
        const lineDelay = startAt + i * 8;
        const opacity = interpolate(frame, [lineDelay, lineDelay + 6], [0, 1], { extrapolateRight: "clamp" });
        const x = interpolate(frame, [lineDelay, lineDelay + 6], [-30, 0], { extrapolateRight: "clamp" });
        const isHighlighted = highlightLine === i;
        const glowOpacity = isHighlighted
          ? interpolate(frame, [lineDelay + 10, lineDelay + 20], [0, 1], { extrapolateRight: "clamp" })
          : 0;

        const tokens = tokenize(line.code);
        return (
          <div key={i} style={{
            opacity,
            transform: `translateX(${x}px)`,
            background: isHighlighted ? `rgba(137,180,250,${glowOpacity * 0.12})` : "transparent",
            borderLeft: isHighlighted ? `3px solid rgba(137,180,250,${glowOpacity})` : "3px solid transparent",
            padding: "2px 12px",
            borderRadius: 4,
            whiteSpace: "pre",
          }}>
            <span style={{ color: "#585b70", marginRight: 16, userSelect: "none" }}>
              {String(i + 1).padStart(2, " ")}
            </span>
            {tokens.map((token, j) => (
              <span key={j} style={{ color: token.color }}>{token.text}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
};