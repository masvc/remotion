import React from "react";
import { z } from "zod";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { GolfBall } from "./GolfBall";
import { Scorecard } from "./Scorecard";

export const golfIntroSchema = z.object({
  playerName: z.string(),
  courseName: z.string(),
  score: z.number(),
  par: z.number(),
  titleText: z.string(),
});

type GolfIntroProps = z.infer<typeof golfIntroSchema>;

export const GolfIntro: React.FC<GolfIntroProps> = ({
  playerName,
  courseName,
  score,
  par,
  titleText,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Background gradient animation
  const gradientShift = interpolate(frame, [0, 5 * fps], [0, 30], {
    extrapolateRight: "clamp",
  });

  // Title entrance
  const titleEntrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const titleY = interpolate(titleEntrance, [0, 1], [-100, 0]);
  const titleOpacity = interpolate(titleEntrance, [0, 1], [0, 1]);

  // Grass line animation
  const grassProgress = interpolate(frame, [0.5 * fps, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Sky gradient background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `linear-gradient(${180 + gradientShift}deg,
            #87CEEB 0%,
            #98D8E8 30%,
            #B8E8B8 70%,
            #228B22 100%)`,
        }}
      />

      {/* Sun */}
      <div
        style={{
          position: "absolute",
          right: 150,
          top: 100,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FFD700 0%, #FFA500 100%)",
          boxShadow: "0 0 60px 30px rgba(255, 215, 0, 0.4)",
          opacity: interpolate(frame, [0, fps], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Grass ground */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: `${grassProgress * 100}%`,
          height: height * 0.25,
          background: "linear-gradient(to bottom, #228B22 0%, #1a6b1a 100%)",
        }}
      />

      {/* Fairway stripe pattern */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: `${grassProgress * 100}%`,
          height: height * 0.25,
          opacity: 0.3,
          background: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 80px,
            rgba(255, 255, 255, 0.1) 80px,
            rgba(255, 255, 255, 0.1) 160px
          )`,
        }}
      />

      {/* Flag pole */}
      <div
        style={{
          position: "absolute",
          left: width * 0.15,
          bottom: height * 0.25,
          width: 4,
          height: interpolate(frame, [fps, 1.5 * fps], [0, 200], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          backgroundColor: "#333",
          transformOrigin: "bottom center",
        }}
      />

      {/* Flag */}
      <div
        style={{
          position: "absolute",
          left: width * 0.15 + 4,
          bottom: height * 0.25 + 200 - 60,
          width: 80,
          height: 50,
          backgroundColor: "#e74c3c",
          clipPath: "polygon(0 0, 100% 25%, 0 50%)",
          opacity: interpolate(frame, [1.5 * fps, 2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `scaleX(${interpolate(
            Math.sin(frame * 0.15),
            [-1, 1],
            [0.9, 1]
          )})`,
          transformOrigin: "left center",
        }}
      />

      {/* Hole */}
      <div
        style={{
          position: "absolute",
          left: width * 0.15 - 15,
          bottom: height * 0.25 - 5,
          width: 35,
          height: 10,
          borderRadius: "50%",
          backgroundColor: "#111",
          opacity: interpolate(frame, [fps, 1.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 80,
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: "#fff",
            fontFamily: "Arial, sans-serif",
            textShadow: "4px 4px 8px rgba(0, 0, 0, 0.3)",
            letterSpacing: -2,
          }}
        >
          {titleText}
        </div>
      </div>

      {/* Golf Ball */}
      <GolfBall delay={Math.floor(0.5 * fps)} />

      {/* Scorecard */}
      <Scorecard
        playerName={playerName}
        courseName={courseName}
        score={score}
        par={par}
        delay={Math.floor(2 * fps)}
      />
    </AbsoluteFill>
  );
};
