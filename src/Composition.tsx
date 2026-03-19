import { useCurrentFrame, useVideoConfig, spring } from "remotion";

export const MyFirstTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });

  const translateY = spring({
    frame,
    fps,
    from: 40,
    to: 0,
    config: { damping: 80, stiffness: 200 },
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
    >
      <h1
        style={{
          fontFamily: "sans-serif",
          fontSize: 80,
          fontWeight: 800,
          color: "white",
          opacity,
          transform: `translateY(${translateY}px)`,
          margin: 0,
          textAlign: "center",
          letterSpacing: "-2px",
          textShadow: "0 4px 32px rgba(99,179,237,0.5)",
        }}
      >
        My First Test
      </h1>
    </div>
  );
};
