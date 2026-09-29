import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const words = [
  "ideas", "stories", "thoughts", "knowledge",
  "words", "insight", "create", "write",
  "publish", "content", "video", "voice",
  "vision", "concept", "discover", "learn",
  "share", "build", "inspire", "think",
  "express", "story", "digital", "future",
  "meaning", "perspective", "narrative",
  "imagine", "transform", "create",
];

const positions = [
  [-44, 42], [-31, 28], [-18, 45], [-5, 32],
  [10, 40], [25, 30], [42, 44],

  [-48, 12], [-35, 4], [-20, 15], [-7, 2],
  [8, 10], [23, 3], [40, 15],

  [-45, -12], [-30, -20], [-15, -10], [0, -18],
  [16, -8], [30, -20], [45, -12],

  [-40, -35], [-23, -42], [-8, -34], [8, -40],
  [23, -34], [40, -42],

  [-18, 55], [12, 54], [32, 56],
];

function FloatingWord({ word, index, position, scrollProgress }) {
  const [x, y] = position;

  const driftY = useTransform(
    scrollProgress,
    [0, 0.25, 0.6, 1],
    [y + 70, y, y - 60, y - 170]
  );

  const driftX = useTransform(
    scrollProgress,
    [0, 0.5, 1],
    [
      x,
      x + (index % 2 === 0 ? -5 : 5),
      x + (index % 2 === 0 ? 12 : -12),
    ]
  );

  const rotation = useTransform(
    scrollProgress,
    [0, 0.5, 1],
    [
      index % 2 === 0 ? -10 : 10,
      index % 3 === 0 ? 5 : -5,
      index % 2 === 0 ? 18 : -18,
    ]
  );

  const opacity = useTransform(
    scrollProgress,
    [0, 0.08, 0.5, 0.78, 1],
    [0, 0.65, 0.55, 0.25, 0]
  );

  const scale = useTransform(
    scrollProgress,
    [0, 0.45, 1],
    [0.75, 1, 0.55]
  );

  return (
    <motion.span
      style={{
        position: "absolute",
        left: `${50 + x}%`,
        top: `${50 + y}%`,

        x: driftX,
        y: driftY,

        opacity,
        rotate: rotation,
        scale,

        fontSize: `${9 + (index % 5) * 2}px`,
        fontWeight: index % 6 === 0 ? 600 : 400,

        letterSpacing: "0.12em",
        whiteSpace: "nowrap",

        color: "#111111",
        userSelect: "none",
      }}
    >
      {word}
    </motion.span>
  );
}

export default function ParticleField() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {words.map((word, index) => (
        <FloatingWord
          key={`${word}-${index}`}
          word={word}
          index={index}
          position={positions[index]}
          scrollProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}