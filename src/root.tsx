// ============================================================
// src/Root.tsx — Register all compositions here
// ============================================================
import React from "react";
import { Composition, registerRoot } from "remotion";
import { BinarySearchVideo } from "./compositions/coding/BinarySearch";
import { StraitOfHormuzVideo, TOTAL_FRAMES } from "./compositions/geopolitics/StraitOfHormuz";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ── CODING VIDEOS ─────────────────────────── */}
      <Composition
        id="BinarySearch"
        component={BinarySearchVideo}
        durationInFrames={FPS * 60}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* ── GEOPOLITICS VIDEOS ────────────────────── */}
      <Composition
        id="StraitOfHormuz"
        component={StraitOfHormuzVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);

// ============================================================
// RENDER COMMANDS — run these in your terminal
// ============================================================
//
// 1. Preview in browser (Remotion Studio):
//    npx remotion studio
//
// 2. Render Video 1 (Binary Search):
//    npx remotion render BinarySearch out/binary-search.mp4
//
// 3. Render Video 2 (Strait of Hormuz):
//    npx remotion render StraitOfHormuz out/strait-of-hormuz.mp4
//
// 4. Render as vertical (TikTok/Reels/Shorts):
//    Add to Root.tsx with width={1080} height={1920}
//    npx remotion render BinarySearchVertical out/binary-search-9x16.mp4
//
// 5. Render a GIF (for Twitter/preview):
//    npx remotion render BinarySearch out/preview.gif --image-format=png
//
// ============================================================
// ADDING VOICEOVER — Two options:
// ============================================================
//
// Option A: Pre-recorded audio
//   1. Record your voiceover or use ElevenLabs / OpenAI TTS
//   2. Place file in public/audio/binary-search-vo.mp3
//   3. Add to your composition:
//      import { Audio } from "remotion";
//      <Audio src={staticFile("audio/binary-search-vo.mp3")} />
//
// Option B: Generate with Claude Code
//   In Claude Code, ask:
//   "Generate a voiceover script for the binary search video,
//    then use the OpenAI TTS API to create an MP3"
//
// ============================================================
// ADDING BACKGROUND MUSIC
// ============================================================
//   <Audio
//     src={staticFile("audio/bg-music.mp3")}
//     volume={0.15}
//     startFrom={0}
//   />