// src/compositions/geopolitics/StraitOfHormuz.tsx
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, spring, useVideoConfig, Easing } from "remotion";
import { IntroScene } from "../shared/IntroScene";
import { AnimatedText } from "../shared/AnimatedText";
import { OutroScene } from "../shared/OutroScene";

const FPS = 30;

// ── Animated Stat Counter ──────────────────────────────
const StatCounter: React.FC<{
  value: number;
  suffix: string;
  label: string;
  startAt: number;
  color: string;
}> = ({ value, suffix, label, startAt, color }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startAt, startAt + 40], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const displayVal = Math.round(value * progress);
  const opacity = interpolate(frame, [startAt, startAt + 10], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [startAt, startAt + 15], [0.8, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{ textAlign: "center", opacity, transform: `scale(${scale})` }}>
      <div style={{ fontSize: 64, fontWeight: 800, color, fontVariantNumeric: "tabular-nums" }}>
        {displayVal.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>{label}</div>
    </div>
  );
};

// ── Map Scene (simplified SVG) ────────────────────────
const MapScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated shipping lane (dotted path)
  const dashOffset = frame * 2;
  const straitGlow = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp" });
  const labelOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0a0e27, #0d1b3e, #0a1628)",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <AnimatedText text="The World's Most Important Chokepoint" fontSize={36} color="#fff" startAt={0} />
      <div style={{ height: 30 }} />
      <svg viewBox="0 0 800 450" width={750} style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))" }}>
        {/* Ocean background */}
        <rect width="800" height="450" fill="#0a1628" rx="16" />

        {/* Persian Gulf (simplified) */}
        <path
          d="M 100,150 Q 250,80 400,120 Q 500,140 560,200 Q 580,250 550,280 Q 500,320 400,330 Q 250,340 150,280 Z"
          fill="#1a3a5c"
          stroke="#2a5a8c"
          strokeWidth="1"
          opacity={interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" })}
        />

        {/* Gulf of Oman */}
        <path
          d="M 560,200 Q 650,180 750,200 Q 780,250 750,300 Q 650,320 550,280"
          fill="#1a3a5c"
          stroke="#2a5a8c"
          strokeWidth="1"
          opacity={interpolate(frame, [8, 23], [0, 1], { extrapolateRight: "clamp" })}
        />

        {/* The Strait — highlighted chokepoint */}
        <ellipse
          cx="570" cy="240" rx="40" ry="55"
          fill={`rgba(249, 168, 37, ${straitGlow * 0.3})`}
          stroke="#f9a825"
          strokeWidth="2"
          strokeDasharray="6,4"
          opacity={straitGlow}
        />

        {/* Pulsing glow */}
        <ellipse
          cx="570" cy="240" rx={40 + Math.sin(frame * 0.15) * 8} ry={55 + Math.sin(frame * 0.15) * 8}
          fill="none"
          stroke={`rgba(249, 168, 37, ${0.3 * straitGlow})`}
          strokeWidth="1"
        />

        {/* Shipping route arrows */}
        <path
          d="M 300,220 Q 400,200 500,220 Q 550,230 600,240 Q 650,245 720,250"
          fill="none"
          stroke="#f9a825"
          strokeWidth="3"
          strokeDasharray="12,8"
          strokeDashoffset={-dashOffset}
          opacity={straitGlow * 0.8}
          markerEnd="url(#arrowhead)"
        />
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#f9a825" />
          </marker>
        </defs>

        {/* Country labels */}
        <g opacity={labelOpacity}>
          <text x="300" y="180" fill="#89b4fa" fontSize="18" fontWeight="600" textAnchor="middle">IRAN</text>
          <text x="350" y="310" fill="#89b4fa" fontSize="16" fontWeight="600" textAnchor="middle">SAUDI ARABIA</text>
          <text x="480" y="360" fill="#89b4fa" fontSize="14" fontWeight="600" textAnchor="middle">UAE</text>
          <text x="520" y="310" fill="#89b4fa" fontSize="12" fontWeight="500" textAnchor="middle">OMAN</text>
          <text x="200" y="230" fill="rgba(255,255,255,0.4)" fontSize="13" textAnchor="middle">Persian Gulf</text>
          <text x="680" y="290" fill="rgba(255,255,255,0.4)" fontSize="13" textAnchor="middle">Gulf of Oman</text>
        </g>

        {/* Strait label */}
        <g opacity={interpolate(frame, [40, 55], [0, 1], { extrapolateRight: "clamp" })}>
          <text x="570" y="170" fill="#f9a825" fontSize="14" fontWeight="700" textAnchor="middle">STRAIT OF</text>
          <text x="570" y="188" fill="#f9a825" fontSize="14" fontWeight="700" textAnchor="middle">HORMUZ</text>
        </g>

        {/* Oil tanker icon (simplified) */}
        <g transform={`translate(${interpolate(frame, [30, 120], [280, 650], { extrapolateRight: "clamp" })}, 215)`} opacity={straitGlow}>
          <rect x="-20" y="-6" width="40" height="12" rx="4" fill="#cdd6f4" />
          <rect x="-16" y="-10" width="8" height="6" rx="1" fill="#89b4fa" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ── Stats Dashboard Scene ─────────────────────────────
const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0a0e27, #0d1b3e)",
      justifyContent: "center",
      alignItems: "center",
      gap: 50,
    }}>
      <AnimatedText text="Why It Matters — By the Numbers" fontSize={40} color="#fff" startAt={0} />
      <div style={{ display: "flex", gap: 80 }}>
        <StatCounter value={21} suffix="%" label="of global oil passes through here" startAt={15} color="#f9a825" />
        <StatCounter value={20} suffix="M" label="barrels per day" startAt={25} color="#f38ba8" />
        <StatCounter value={33} suffix="km" label="width at narrowest point" startAt={35} color="#89b4fa" />
      </div>
    </AbsoluteFill>
  );
};

// ── Timeline Scene ────────────────────────────────────
const EVENTS = [
  { year: "1980", text: "Iran-Iraq War — tanker attacks begin", color: "#f38ba8" },
  { year: "1988", text: "US Navy shoots down Iran Air 655", color: "#fab387" },
  { year: "2019", text: "Iran seizes British oil tanker", color: "#f9e2af" },
  { year: "2024", text: "Houthi attacks disrupt shipping routes", color: "#a6e3a1" },
];

const TimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0a0e27, #0d1b3e)",
      justifyContent: "center",
      alignItems: "center",
      padding: 80,
    }}>
      <AnimatedText text="A History of Tension" fontSize={40} color="#fff" startAt={0} />
      <div style={{ height: 40 }} />
      <div style={{ position: "relative", width: 700 }}>
        {/* Vertical line */}
        <div style={{
          position: "absolute",
          left: 80,
          top: 0,
          bottom: 0,
          width: 3,
          background: "rgba(255,255,255,0.1)",
          borderRadius: 2,
        }} />

        {EVENTS.map((evt, i) => {
          const delay = 15 + i * 20;
          const opacity = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateRight: "clamp" });
          const x = interpolate(frame, [delay, delay + 12], [-30, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

          return (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              marginBottom: 32,
              opacity,
              transform: `translateX(${x}px)`,
            }}>
              {/* Year badge */}
              <div style={{
                minWidth: 70,
                textAlign: "right",
                fontSize: 20,
                fontWeight: 700,
                color: evt.color,
              }}>
                {evt.year}
              </div>
              {/* Dot on timeline */}
              <div style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: evt.color,
                boxShadow: `0 0 12px ${evt.color}60`,
                flexShrink: 0,
              }} />
              {/* Description */}
              <div style={{
                fontSize: 22,
                color: "#cdd6f4",
                fontWeight: 500,
              }}>
                {evt.text}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── "What If It Closes?" Impact Scene ─────────────────
const ImpactScene: React.FC = () => {
  const frame = useCurrentFrame();
  const impacts = [
    { icon: "⛽", text: "Oil prices spike 30–50% overnight", delay: 10 },
    { icon: "📈", text: "Global inflation surges immediately", delay: 25 },
    { icon: "🏭", text: "Asian economies hit hardest — 80% of flow goes East", delay: 40 },
    { icon: "⚔️", text: "Military intervention becomes almost certain", delay: 55 },
  ];

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #1a0a0a, #2d0a0a, #1a0a0a)",
      justifyContent: "center",
      alignItems: "center",
      padding: 80,
    }}>
      <AnimatedText text="What If the Strait Closes?" fontSize={44} color="#f38ba8" startAt={0} />
      <div style={{ height: 40 }} />
      {impacts.map((item, i) => {
        const opacity = interpolate(frame, [item.delay, item.delay + 10], [0, 1], { extrapolateRight: "clamp" });
        const x = interpolate(frame, [item.delay, item.delay + 10], [40, 0], { extrapolateRight: "clamp" });
        return (
          <div key={i} style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 24,
            opacity,
            transform: `translateX(${x}px)`,
          }}>
            <span style={{ fontSize: 36 }}>{item.icon}</span>
            <span style={{ fontSize: 24, color: "#cdd6f4", fontWeight: 500 }}>{item.text}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ── Main Composition ──────────────────────────────────
export const StraitOfHormuzVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Intro (0–3s) */}
      <Sequence from={0} durationInFrames={FPS * 3}>
        <IntroScene
          title="The Strait of Hormuz"
          subtitle="The chokepoint that controls global oil"
          category="geopolitics"
          duration={FPS * 3}
        />
      </Sequence>

      {/* Map visualization (3–14s) */}
      <Sequence from={FPS * 3} durationInFrames={FPS * 11}>
        <MapScene />
      </Sequence>

      {/* Stats (14–24s) */}
      <Sequence from={FPS * 14} durationInFrames={FPS * 10}>
        <StatsScene />
      </Sequence>

      {/* Timeline (24–38s) */}
      <Sequence from={FPS * 24} durationInFrames={FPS * 14}>
        <TimelineScene />
      </Sequence>

      {/* Impact / What If (38–52s) */}
      <Sequence from={FPS * 38} durationInFrames={FPS * 14}>
        <ImpactScene />
      </Sequence>

      {/* Outro (52–60s) */}
      <Sequence from={FPS * 52} durationInFrames={FPS * 8}>
        <OutroScene channel="YourChannel" />
      </Sequence>
    </AbsoluteFill>
  );
};