import { useCurrentFrame, useVideoConfig, spring, staticFile } from "remotion";

export const MyFirstTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title: fade + slide up
  const titleOpacity = spring({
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

  // Logo: delayed fade in
  const logoOpacity = spring({
    frame: frame - 20,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });

  // Logo: pop (scale overshoot)
  const logoScale = spring({
    frame: frame - 20,
    fps,
    from: 0.4,
    to: 1,
    config: { damping: 60, stiffness: 280, mass: 0.6 },
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
    >
      {/* Logo with fade + pop */}
      <img
        src={staticFile("tbs-logo.png")}
        alt="The Branded Story"
        style={{
          width: 360,
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
        }}
      />

      {/* Animated title */}
      <h1
        style={{
          fontFamily: "sans-serif",
          fontSize: 80,
          fontWeight: 800,
          color: "yellow",
          opacity: titleOpacity,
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
