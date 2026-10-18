import React, { useEffect, useState, useRef } from "react";

export const AnimatedStatCard = ({ value, label, icon }) => {
  const [displayNumber, setDisplayNumber] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  // Parse numeric part and suffix (e.g., "7+" -> 7 and "+", "100%" -> 100 and "%")
  const match = value.match(/(\d+)(.*)/);
  const targetNum = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || targetNum === 0) return;

    let startTime = null;
    const duration = 1400; // ms

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutCubic
      const current = Math.round(targetNum * (1 - Math.pow(1 - progress, 3)));
      setDisplayNumber(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isVisible, targetNum]);

  return (
    <div
      ref={cardRef}
      className="flex flex-col items-center justify-center p-5 rounded-2xl bg-gradient-to-b from-[#101436]/80 via-[#0a0d24]/90 to-primary/80 border border-white/10 backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-lavender/40 hover:shadow-[0_0_25px_rgba(122,87,219,0.25)] group"
    >
      <div className="flex items-baseline gap-0.5">
        <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-lavender to-mint tracking-tight font-mono">
          {displayNumber}
        </span>
        <span className="text-2xl sm:text-3xl font-bold text-mint font-mono">
          {suffix}
        </span>
      </div>
      <span className="mt-2 text-xs sm:text-sm font-medium text-center text-neutral-300 group-hover:text-white transition-colors">
        {label}
      </span>
    </div>
  );
};

export default AnimatedStatCard;
