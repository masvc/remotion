import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";

type ScorecardProps = {
  playerName: string;
  courseName: string;
  score: number;
  par: number;
  delay?: number;
};

export const Scorecard: React.FC<ScorecardProps> = ({
  playerName,
  courseName,
  score,
  par,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = frame - delay;

  // Card entrance animation
  const cardEntrance = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const cardY = interpolate(cardEntrance, [0, 1], [100, 0]);
  const cardOpacity = interpolate(cardEntrance, [0, 1], [0, 1]);

  // Staggered text animations
  const textDelay = 0.3 * fps;

  const playerNameOpacity = interpolate(
    adjustedFrame,
    [textDelay, textDelay + 0.3 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const courseNameOpacity = interpolate(
    adjustedFrame,
    [textDelay + 0.15 * fps, textDelay + 0.45 * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const scoreEntrance = spring({
    frame: adjustedFrame - textDelay - 0.3 * fps,
    fps,
    config: { damping: 8, stiffness: 120 },
  });

  const scoreDiff = score - par;
  const scoreLabel =
    scoreDiff === 0 ? "E" : scoreDiff > 0 ? `+${scoreDiff}` : `${scoreDiff}`;
  const scoreColor =
    scoreDiff < 0 ? "#e74c3c" : scoreDiff > 0 ? "#3498db" : "#2ecc71";

  if (adjustedFrame < 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        right: 80,
        top: "50%",
        transform: `translateY(calc(-50% + ${cardY}px))`,
        opacity: cardOpacity,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        borderRadius: 20,
        padding: "40px 60px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        minWidth: 350,
      }}
    >
      {/* Course Name */}
      <div
        style={{
          opacity: courseNameOpacity,
          fontSize: 24,
          color: "#7f8c8d",
          fontFamily: "Arial, sans-serif",
          fontWeight: 500,
          marginBottom: 8,
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        {courseName}
      </div>

      {/* Player Name */}
      <div
        style={{
          opacity: playerNameOpacity,
          fontSize: 48,
          color: "#2c3e50",
          fontFamily: "Arial, sans-serif",
          fontWeight: 700,
          marginBottom: 30,
        }}
      >
        {playerName}
      </div>

      {/* Score Section */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 20,
          transform: `scale(${scoreEntrance})`,
          transformOrigin: "left center",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            color: "#2c3e50",
            fontFamily: "Arial, sans-serif",
          }}
        >
          {score}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: scoreColor,
            fontFamily: "Arial, sans-serif",
          }}
        >
          ({scoreLabel})
        </div>
      </div>

      {/* Par info */}
      <div
        style={{
          opacity: courseNameOpacity,
          fontSize: 20,
          color: "#95a5a6",
          fontFamily: "Arial, sans-serif",
          marginTop: 10,
        }}
      >
        Par {par}
      </div>
    </div>
  );
};
