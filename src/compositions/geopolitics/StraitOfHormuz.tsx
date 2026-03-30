// src/compositions/geopolitics/StraitOfHormuz.tsx
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Easing,
  staticFile,
} from "remotion";
import { IntroScene } from "../shared/IntroScene";
import { AnimatedText } from "../shared/AnimatedText";
import { OutroScene } from "../shared/OutroScene";

const FPS = 30;

// Audio duration: 112.352625s → ceil(112.352625 × 30) = 3371 frames
export const TOTAL_FRAMES = Math.ceil(112.352625 * FPS); // 3371

// Scene boundaries — all durations expressed via FPS so timings are readable
const S = {
  intro:      { from: FPS *   0, dur: FPS *   5 }, // 0–5s
  geography:  { from: FPS *   5, dur: FPS *  22 }, // 5–27s
  stats:      { from: FPS *  27, dur: FPS *  15 }, // 27–42s
  dependence: { from: FPS *  42, dur: FPS *  15 }, // 42–57s
  leverage:   { from: FPS *  57, dur: FPS *  13 }, // 57–70s
  timeline:   { from: FPS *  70, dur: FPS *  17 }, // 70–87s
  impact:     { from: FPS *  87, dur: FPS *  13 }, // 87–100s
  takeaway:   { from: FPS * 100, dur: TOTAL_FRAMES - FPS * 100 }, // 100–112.35s
};

// ── Reusable fade-in wrapper ─────────────────────────
const FadeIn: React.FC<{
  children: React.ReactNode;
  startAt?: number;
  duration?: number;
  direction?: "up" | "left" | "right" | "none";
  style?: React.CSSProperties;
}> = ({ children, startAt = 0, duration = 15, direction = "up", style }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startAt, startAt + duration], [0, 1], {
    extrapolateRight: "clamp",
  });
  let transform = "";
  if (direction === "up") {
    const y = interpolate(frame, [startAt, startAt + duration], [24, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    transform = `translateY(${y}px)`;
  } else if (direction === "left") {
    const x = interpolate(frame, [startAt, startAt + duration], [-30, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    transform = `translateX(${x}px)`;
  } else if (direction === "right") {
    const x = interpolate(frame, [startAt, startAt + duration], [30, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    transform = `translateX(${x}px)`;
  }
  return <div style={{ opacity, transform, ...style }}>{children}</div>;
};

// ── Scene 1: Geography Map ──────────────────────────
const GeographyScene: React.FC = () => {
  const frame = useCurrentFrame();

  const dashOffset = -(frame * 1.5);
  const straitPulse = Math.sin(frame * 0.12) * 0.3 + 0.7;
  const straitGlow = interpolate(frame, [25, 45], [0, 1], { extrapolateRight: "clamp" });
  const labelsOpacity = interpolate(frame, [35, 50], [0, 1], { extrapolateRight: "clamp" });
  const routeOpacity = interpolate(frame, [45, 60], [0, 1], { extrapolateRight: "clamp" });
  const tankerX = interpolate(frame, [50, 350], [260, 680], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #050d1a 0%, #0a1628 50%, #071020 100%)",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <FadeIn startAt={0} duration={18}>
        <div style={{ fontSize: 38, fontWeight: 700, color: "#ffffff", textAlign: "center", letterSpacing: -0.5 }}>
          Where Is the Strait of Hormuz?
        </div>
      </FadeIn>

      <FadeIn startAt={12} duration={15}>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.55)", textAlign: "center" }}>
          33 km wide at its narrowest — between Iran and Oman
        </div>
      </FadeIn>

      <svg viewBox="0 0 820 420" width={820} style={{ filter: "drop-shadow(0 12px 40px rgba(0,0,0,0.6))" }}>
        <rect width="820" height="420" fill="#071828" rx="20" />
        {[...Array(30)].map((_, i) => (
          <circle key={i} cx={30 + (i % 6) * 130} cy={60 + Math.floor(i / 6) * 72} r={1.5} fill="rgba(255,255,255,0.05)" />
        ))}

        {/* Arabian Peninsula */}
        <path d="M 80,260 L 120,180 L 200,150 L 320,140 L 420,160 L 480,200 L 500,260 L 480,310 L 380,350 L 220,360 L 100,330 Z"
          fill="#1a2d1a" stroke="#2a4a2a" strokeWidth="1.5"
          opacity={interpolate(frame, [5, 22], [0, 1], { extrapolateRight: "clamp" })} />

        {/* Iran */}
        <path d="M 200,60 L 350,40 L 500,55 L 600,90 L 640,130 L 620,160 L 570,175 L 500,165 L 400,150 L 280,145 L 180,130 Z"
          fill="#2d1a1a" stroke="#4a2a2a" strokeWidth="1.5"
          opacity={interpolate(frame, [8, 25], [0, 1], { extrapolateRight: "clamp" })} />

        {/* Oman */}
        <path d="M 620,160 L 680,150 L 740,180 L 760,230 L 740,290 L 680,320 L 620,300 L 600,250 L 610,200 Z"
          fill="#1a1a2d" stroke="#2a2a4a" strokeWidth="1.5"
          opacity={interpolate(frame, [10, 27], [0, 1], { extrapolateRight: "clamp" })} />

        {/* UAE */}
        <path d="M 500,200 L 560,195 L 610,215 L 600,250 L 540,265 L 490,250 Z"
          fill="#1a1a2d" stroke="#2a2a4a" strokeWidth="1"
          opacity={interpolate(frame, [12, 29], [0, 1], { extrapolateRight: "clamp" })} />

        {/* Persian Gulf */}
        <path d="M 200,150 Q 280,145 400,150 Q 480,160 500,200 Q 510,240 490,270 Q 440,310 340,320 Q 230,325 160,290 Q 100,255 120,200 Q 140,165 200,150"
          fill="#0d2840" stroke="#1a4a70" strokeWidth="1.5"
          opacity={interpolate(frame, [10, 27], [0, 1], { extrapolateRight: "clamp" })} />

        {/* Gulf of Oman */}
        <path d="M 560,175 Q 620,165 680,160 Q 730,165 760,200 Q 770,240 750,275 Q 710,300 660,295 Q 610,285 590,260 Q 570,230 560,200 Z"
          fill="#0d2840" stroke="#1a4a70" strokeWidth="1.5"
          opacity={interpolate(frame, [13, 30], [0, 1], { extrapolateRight: "clamp" })} />

        {/* Strait highlight */}
        <ellipse cx="545" cy="190" rx="35" ry="28"
          fill={`rgba(249,168,37,${straitGlow * 0.25})`}
          stroke="#f9a825" strokeWidth="2" strokeDasharray="5,3" opacity={straitGlow} />
        <ellipse cx="545" cy="190" rx={35 + straitPulse * 10} ry={28 + straitPulse * 8}
          fill="none" stroke={`rgba(249,168,37,${0.2 * straitGlow})`} strokeWidth="1.5" />

        {/* Shipping lanes */}
        <path d="M 280,230 Q 360,210 440,200 Q 490,195 535,188"
          fill="none" stroke="#f9a825" strokeWidth="2.5" strokeDasharray="10,7"
          strokeDashoffset={dashOffset} opacity={routeOpacity * 0.9} />
        <path d="M 535,192 Q 580,198 620,210 Q 670,225 710,240"
          fill="none" stroke="#89b4fa" strokeWidth="2.5" strokeDasharray="10,7"
          strokeDashoffset={-dashOffset} opacity={routeOpacity * 0.9} />

        {/* Moving tanker */}
        <g transform={`translate(${tankerX}, 225)`} opacity={routeOpacity}>
          <rect x="-22" y="-6" width="44" height="12" rx="5" fill="#cdd6f4" />
          <rect x="-14" y="-11" width="10" height="7" rx="1.5" fill="#89b4fa" />
          <rect x="0" y="-10" width="8" height="6" rx="1" fill="#89b4fa" />
        </g>

        {/* Country labels */}
        <g opacity={labelsOpacity}>
          <text x="390" y="100" fill="#f38ba8" fontSize="17" fontWeight="700" textAnchor="middle">IRAN</text>
          <text x="300" y="260" fill="#a6e3a1" fontSize="15" fontWeight="600" textAnchor="middle">SAUDI ARABIA</text>
          <text x="560" y="240" fill="#89b4fa" fontSize="14" fontWeight="600" textAnchor="middle">OMAN</text>
          <text x="545" y="270" fill="#cba6f7" fontSize="12" fontWeight="500" textAnchor="middle">UAE</text>
          <text x="330" y="195" fill="rgba(255,255,255,0.35)" fontSize="13" textAnchor="middle">Persian Gulf</text>
          <text x="670" y="235" fill="rgba(255,255,255,0.35)" fontSize="13" textAnchor="middle">Gulf of Oman</text>
        </g>

        {/* Strait label */}
        <g opacity={interpolate(frame, [45, 62], [0, 1], { extrapolateRight: "clamp" })}>
          <rect x="485" y="145" width="120" height="36" rx="6" fill="rgba(249,168,37,0.15)" />
          <text x="545" y="162" fill="#f9a825" fontSize="12" fontWeight="800" textAnchor="middle">STRAIT OF</text>
          <text x="545" y="177" fill="#f9a825" fontSize="12" fontWeight="800" textAnchor="middle">HORMUZ ▼</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ── Scene 2: Key Statistics ─────────────────────────
const StatCard: React.FC<{
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  startAt: number;
  color: string;
}> = ({ value, suffix, label, sublabel, startAt, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [startAt, startAt + 60], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const displayVal = Math.round(value * progress);
  const cardScale = spring({ frame: frame - startAt, fps, config: { stiffness: 120, damping: 14 } });
  const opacity = interpolate(frame, [startAt, startAt + 10], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div style={{
      opacity, transform: `scale(${cardScale})`,
      background: "rgba(255,255,255,0.05)", border: `1px solid ${color}40`,
      borderTop: `3px solid ${color}`, borderRadius: 16,
      padding: "28px 36px", textAlign: "center", minWidth: 220,
      boxShadow: `0 8px 32px ${color}20`,
    }}>
      <div style={{ fontSize: 68, fontWeight: 800, color, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
        {displayVal.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: 18, color: "#ffffff", fontWeight: 600, marginTop: 10 }}>{label}</div>
      <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{sublabel}</div>
    </div>
  );
};

const StatsScene: React.FC = () => (
  <AbsoluteFill style={{
    background: "linear-gradient(160deg, #050d1a 0%, #0a1628 100%)",
    justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 50,
  }}>
    <FadeIn startAt={0} duration={18}>
      <div style={{ fontSize: 40, fontWeight: 700, color: "#fff", textAlign: "center" }}>
        Why It Matters — By the Numbers
      </div>
    </FadeIn>
    <div style={{ display: "flex", gap: 40 }}>
      <StatCard value={21} suffix="%" label="of global oil" sublabel="passes through here daily" startAt={18} color="#f9a825" />
      <StatCard value={20} suffix="M" label="barrels per day" sublabel="at peak flow" startAt={40} color="#f38ba8" />
      <StatCard value={33} suffix="km" label="narrowest width" sublabel="only 3.2 km usable shipping lane" startAt={62} color="#89b4fa" />
      <StatCard value={80} suffix="%" label="flows to Asia" sublabel="Japan, China, India, South Korea" startAt={84} color="#a6e3a1" />
    </div>
  </AbsoluteFill>
);

// ── Scene 3: Who Depends on It? ─────────────────────
const DEPENDENT_NATIONS = [
  { country: "Japan",       pct: 87, color: "#f38ba8", flag: "🇯🇵" },
  { country: "South Korea", pct: 87, color: "#fab387", flag: "🇰🇷" },
  { country: "India",       pct: 65, color: "#f9e2af", flag: "🇮🇳" },
  { country: "China",       pct: 47, color: "#a6e3a1", flag: "🇨🇳" },
  { country: "USA",         pct: 12, color: "#89b4fa", flag: "🇺🇸" },
];

const DependenceScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(160deg, #050d1a 0%, #0a1628 100%)",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      gap: 36, padding: "60px 120px",
    }}>
      <FadeIn startAt={0} duration={18}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#fff", textAlign: "center" }}>
          Who Depends on This Strait?
        </div>
      </FadeIn>
      <FadeIn startAt={12} duration={15}>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
          Share of each nation's oil imports transiting the Strait of Hormuz
        </div>
      </FadeIn>

      <div style={{ width: "100%", maxWidth: 780, display: "flex", flexDirection: "column", gap: 20 }}>
        {DEPENDENT_NATIONS.map((nation, i) => {
          const delay = 20 + i * 20;
          const barWidth = interpolate(frame, [delay, delay + 50], [0, nation.pct], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          const opacity = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateRight: "clamp" });
          return (
            <div key={nation.country} style={{ opacity }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 26 }}>{nation.flag}</span>
                  <span style={{ fontSize: 20, color: "#cdd6f4", fontWeight: 600 }}>{nation.country}</span>
                </div>
                <span style={{ fontSize: 22, color: nation.color, fontWeight: 700 }}>{Math.round(barWidth)}%</span>
              </div>
              <div style={{ height: 14, background: "rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${barWidth}%`,
                  background: `linear-gradient(90deg, ${nation.color}aa, ${nation.color})`,
                  borderRadius: 8, boxShadow: `0 0 12px ${nation.color}60`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 4: Iran's Leverage ─────────────────────────
const LeverageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const points = [
    { icon: "🛡️", title: "Legal Grey Zone",      text: "International law bars full closure — but harassment, mining, and seizures are all viable threats", delay: 15 },
    { icon: "⚓",  title: "Military Proximity",   text: "Iran's Revolutionary Guard Corps (IRGC) patrols the northern shore with fast boats and missiles", delay: 50 },
    { icon: "💰",  title: "Economic Weapon",      text: "Iran can raise insurance costs 300–400% simply by increasing incident frequency — no closure needed", delay: 85 },
  ];
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(160deg, #1a0808 0%, #2d1010 50%, #0a0d1a 100%)",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      gap: 40, padding: "60px 100px",
    }}>
      <FadeIn startAt={0} duration={18}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#f38ba8", textAlign: "center" }}>
          Iran's Leverage Over the Strait
        </div>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%", maxWidth: 860 }}>
        {points.map((p, i) => {
          const opacity = interpolate(frame, [p.delay, p.delay + 14], [0, 1], { extrapolateRight: "clamp" });
          const x = interpolate(frame, [p.delay, p.delay + 14], [-40, 0], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{
              opacity, transform: `translateX(${x}px)`,
              display: "flex", alignItems: "flex-start", gap: 24,
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(243,139,168,0.2)",
              borderRadius: 16, padding: "20px 28px",
            }}>
              <span style={{ fontSize: 38, flexShrink: 0 }}>{p.icon}</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#f38ba8", marginBottom: 6 }}>{p.title}</div>
                <div style={{ fontSize: 19, color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{p.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 5: History of Tension ─────────────────────
const EVENTS = [
  { year: "1980–88", text: "Iran-Iraq War — tanker attacks, mines laid, the 'Tanker War' begins", color: "#f38ba8" },
  { year: "1988",    text: "USS Vincennes shoots down Iran Air 655, killing 290 civilians", color: "#fab387" },
  { year: "2019",    text: "Iran seizes British tanker Stena Impero in retaliation for sanctions", color: "#f9e2af" },
  { year: "2021",    text: "IRGC seizes South Korean tanker, holds it for 95 days", color: "#cba6f7" },
  { year: "2024",    text: "Houthi proxy attacks disrupt Red Sea; insurance rates spike 400%", color: "#a6e3a1" },
];

const TimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(160deg, #050d1a 0%, #0a1628 100%)",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      gap: 30, padding: "50px 100px",
    }}>
      <FadeIn startAt={0} duration={18}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#fff", textAlign: "center" }}>
          A History of Tension
        </div>
      </FadeIn>
      <div style={{ position: "relative", width: 780 }}>
        {/* Vertical timeline line — grows as events appear */}
        <div style={{
          position: "absolute", left: 90, top: 12, width: 3,
          height: interpolate(frame, [10, 120], [0, 310], { extrapolateRight: "clamp" }),
          background: "linear-gradient(180deg, rgba(255,255,255,0.3), rgba(255,255,255,0.05))",
          borderRadius: 2,
        }} />
        {EVENTS.map((evt, i) => {
          const delay = 12 + i * 22;
          const opacity = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateRight: "clamp" });
          const x = interpolate(frame, [delay, delay + 12], [-24, 0], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 26, opacity, transform: `translateX(${x}px)` }}>
              <div style={{ minWidth: 78, textAlign: "right", fontSize: 18, fontWeight: 700, color: evt.color }}>{evt.year}</div>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: evt.color, boxShadow: `0 0 14px ${evt.color}80`, flexShrink: 0, zIndex: 1 }} />
              <div style={{ fontSize: 20, color: "#cdd6f4", fontWeight: 500, lineHeight: 1.4 }}>{evt.text}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 6: What If It Closes? ─────────────────────
const ImpactScene: React.FC = () => {
  const frame = useCurrentFrame();
  const impacts = [
    { icon: "⛽", text: "Oil prices spike 30–50% within 24 hours", delay: 10, severity: "critical" },
    { icon: "📈", text: "Global inflation surges — every shipped good gets more expensive", delay: 30, severity: "high" },
    { icon: "🏭", text: "Asian manufacturing halts — Japan, South Korea hit first", delay: 50, severity: "high" },
    { icon: "⚔️", text: "US 5th Fleet (Bahrain) deploys — military intervention near-certain", delay: 70, severity: "critical" },
    { icon: "🔌", text: "Long-term: accelerates global push for renewables & energy independence", delay: 90, severity: "medium" },
  ];
  const SEVERITY_COLORS: Record<string, string> = {
    critical: "#f38ba8", high: "#fab387", medium: "#f9e2af",
  };
  return (
    <AbsoluteFill style={{
      background: "linear-gradient(160deg, #1a0808 0%, #2d0808 50%, #1a0a0a 100%)",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      gap: 30, padding: "50px 120px",
    }}>
      <FadeIn startAt={0} duration={15}>
        <div style={{ fontSize: 42, fontWeight: 700, color: "#f38ba8", textAlign: "center" }}>
          What If the Strait Closes?
        </div>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: 900 }}>
        {impacts.map((item, i) => {
          const color = SEVERITY_COLORS[item.severity];
          const opacity = interpolate(frame, [item.delay, item.delay + 12], [0, 1], { extrapolateRight: "clamp" });
          const x = interpolate(frame, [item.delay, item.delay + 12], [36, 0], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 20, opacity, transform: `translateX(${x}px)`,
              background: `${color}0a`, border: `1px solid ${color}30`, borderLeft: `4px solid ${color}`,
              borderRadius: 12, padding: "14px 22px",
            }}>
              <span style={{ fontSize: 32, flexShrink: 0 }}>{item.icon}</span>
              <span style={{ fontSize: 21, color: "#e6e8ef", fontWeight: 500, lineHeight: 1.4 }}>{item.text}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── Scene 7: Key Takeaway ────────────────────────────
const TakeawayScene: React.FC = () => {
  const frame = useCurrentFrame();
  const quoteOpacity = interpolate(frame, [5, 25], [0, 1], { extrapolateRight: "clamp" });
  const quoteY = interpolate(frame, [5, 25], [30, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const lineWidth = interpolate(frame, [20, 60], [0, 500], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bulletOpacity = (delay: number) =>
    interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(160deg, #050d1a 0%, #0a1628 60%, #050d1a 100%)",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      gap: 36, padding: "60px 140px",
    }}>
      <div style={{ opacity: quoteOpacity, transform: `translateY(${quoteY}px)`, textAlign: "center" }}>
        <div style={{ fontSize: 46, fontWeight: 800, color: "#f9a825", lineHeight: 1.2, letterSpacing: -1 }}>
          "Control the Strait,<br />control the world's oil."
        </div>
      </div>
      <div style={{ width: lineWidth, height: 2, background: "linear-gradient(90deg, transparent, #f9a825, transparent)", borderRadius: 2 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 700 }}>
        {[
          { text: "The strait is too strategic to ever truly close — but the threat alone moves markets", delay: 70 },
          { text: "As long as the world runs on oil, the Strait of Hormuz will be a flashpoint", delay: 100 },
          { text: "Whoever controls this 33km gap holds leverage over the global economy", delay: 130 },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", opacity: bulletOpacity(item.delay) }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f9a825", flexShrink: 0, marginTop: 8 }} />
            <span style={{ fontSize: 20, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{item.text}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── Main Composition ─────────────────────────────────
export const StraitOfHormuzVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>

      {/* Background music — plays during intro, fades out as voiceover begins */}
      <Audio
        src={staticFile("audio/bg-music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, FPS * 1, S.geography.from + FPS * 2, S.geography.from + FPS * 4],
            [0,      0.8,                        0.8,                          0],
            { extrapolateRight: "clamp" }
          )
        }
      />

      {/* Voiceover — starts at 1.5s into the video for sync */}
      <Sequence from={Math.round(FPS * 1.5)}>
        <Audio
          src={staticFile("audio/strait-of-hormuz-vo.mp3")}
          volume={(f) =>
            interpolate(f, [0, FPS * 1], [0, 1], { extrapolateRight: "clamp" })
          }
        />
      </Sequence>

      {/* Scene 1: Intro (0–5s) */}
      <Sequence from={S.intro.from} durationInFrames={S.intro.dur}>
        <IntroScene title="The Strait of Hormuz" subtitle="Why It Controls Global Oil" category="geopolitics" duration={S.intro.dur} />
      </Sequence>

      {/* Scene 2: Geography / Map (5–27s) */}
      <Sequence from={S.geography.from} durationInFrames={S.geography.dur}>
        <GeographyScene />
      </Sequence>

      {/* Scene 3: Stats Dashboard (27–42s) */}
      <Sequence from={S.stats.from} durationInFrames={S.stats.dur}>
        <StatsScene />
      </Sequence>

      {/* Scene 4: Who Depends On It (42–57s) */}
      <Sequence from={S.dependence.from} durationInFrames={S.dependence.dur}>
        <DependenceScene />
      </Sequence>

      {/* Scene 5: Iran's Leverage (57–70s) */}
      <Sequence from={S.leverage.from} durationInFrames={S.leverage.dur}>
        <LeverageScene />
      </Sequence>

      {/* Scene 6: History of Tension (70–87s) */}
      <Sequence from={S.timeline.from} durationInFrames={S.timeline.dur}>
        <TimelineScene />
      </Sequence>

      {/* Scene 7: What If It Closes (87–100s) */}
      <Sequence from={S.impact.from} durationInFrames={S.impact.dur}>
        <ImpactScene />
      </Sequence>

      {/* Scene 8: Takeaway (100–112.35s) */}
      <Sequence from={S.takeaway.from} durationInFrames={S.takeaway.dur}>
        <TakeawayScene />
      </Sequence>

    </AbsoluteFill>
  );
};
