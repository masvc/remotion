import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from "remotion";

type GolfBallProps = {
  delay?: number;
};

export const GolfBall: React.FC<GolfBallProps> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const adjustedFrame = frame - delay;

  // Ball flying animation (parabolic path)
  const flyProgress = interpolate(adjustedFrame, [0, 2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Start from bottom left, fly to center-right
  const startX = -100;
  const endX = width * 0.6;
  const ballX = interpolate(flyProgress, [0, 1], [startX, endX]);

  // Parabolic Y motion (goes up then down)
  const peakHeight = height * 0.3;
  const startY = height * 0.8;
  const endY = height * 0.5;
  const ballY =
    startY +
    (endY - startY) * flyProgress -
    4 * peakHeight * flyProgress * (1 - flyProgress);

  // Ball rotation during flight
  const rotation = interpolate(adjustedFrame, [0, 2 * fps], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ball scale with spring bounce at landing
  const landingSpring = spring({
    frame: adjustedFrame - 2 * fps,
    fps,
    config: { damping: 8, stiffness: 150 },
  });
  const scale = 1 + landingSpring * 0.2 - landingSpring * 0.2;

  // Ball shadow
  const shadowOpacity = interpolate(flyProgress, [0, 0.5, 1], [0.3, 0.1, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shadowScale = interpolate(flyProgress, [0, 0.5, 1], [1, 0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (adjustedFrame < 0) return null;

  return (
    <>
      {/* Shadow */}
      <div
        style={{
          position: "absolute",
          left: ballX,
          top: height * 0.85,
          width: 80,
          height: 20,
          borderRadius: "50%",
          backgroundColor: "rgba(0, 0, 0, " + shadowOpacity + ")",
          transform: `translateX(-50%) scaleX(${shadowScale})`,
          filter: "blur(10px)",
        }}
      />
      {/* Golf Ball */}
      <div
        style={{
          position: "absolute",
          left: ballX,
          top: ballY,
          transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60">
          {/* Ball gradient */}
          <defs>
            <radialGradient id="ballGradient" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0e0e0" />
            </radialGradient>
          </defs>
          {/* Main ball */}
          <circle cx="30" cy="30" r="28" fill="url(#ballGradient)" />
          {/* Dimples pattern */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 30 + 15 * Math.cos(angle);
            const y = 30 + 15 * Math.sin(angle);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="none"
                stroke="#cccccc"
                strokeWidth="0.5"
              />
            );
          })}
          {/* Center dimples */}
          <circle cx="30" cy="30" r="3" fill="none" stroke="#cccccc" strokeWidth="0.5" />
        </svg>
      </div>
    </>
  );
};
