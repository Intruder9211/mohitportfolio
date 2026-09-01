import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Magnetic from "./Magnetic";

const statementText =
  "Over 4 years of turning clean architecture, intelligent AI models, and modern frontend design into high-performance web systems that people love to use and explore.";

export const ScrollStatement = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });

  const words = statementText.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative py-24 md:py-36 c-space overflow-hidden flex flex-col items-center justify-center text-center"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-royal/10 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Small Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-8 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender shadow-md backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
        Philosophy & Craft
      </div>

      {/* Kinetic Word-by-Word Scroll Reveal Statement */}
      <h2 className="max-w-5xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.3] md:leading-[1.25] text-center flex flex-wrap justify-center gap-x-3 gap-y-2">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={i} word={word} progress={scrollYProgress} range={[start, end]} />
          );
        })}
      </h2>

      {/* Floating Magnetic Tech Pills (Juan Mora Style) */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-12 max-w-3xl">
        {["React 19", "Next.js 15", "Gemini AI", "Node.js", "TypeScript", "Tailwind CSS", "Three.js"].map(
          (skill, idx) => (
            <Magnetic key={idx} strength={0.25}>
              <div
                data-cursor="TECH"
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-neutral-300 hover:text-white hover:border-lavender hover:bg-lavender/10 transition-all cursor-default shadow-sm backdrop-blur-md"
              >
                {skill}
              </div>
            </Magnetic>
          )
        )}
      </div>
    </section>
  );
};

const Word = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const isHighlight =
    word.toLowerCase().includes("ai") ||
    word.toLowerCase().includes("modern") ||
    word.toLowerCase().includes("high-performance") ||
    word.toLowerCase().includes("intelligent") ||
    word.toLowerCase().includes("clean");

  return (
    <span className="relative inline-block">
      <motion.span
        style={{ opacity }}
        className={`transition-colors ${
          isHighlight
            ? "text-transparent bg-clip-text bg-gradient-to-r from-lavender via-fuchsia to-coral font-extrabold"
            : "text-white"
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
};

export default ScrollStatement;
