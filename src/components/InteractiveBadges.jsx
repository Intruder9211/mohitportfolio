import React, { useState } from "react";

const PRINCIPLES = [
  "SOLID Principles",
  "Single Responsibility",
  "Clean Architecture",
  "Design Patterns",
  "Speed & Performance",
  "Accessibility (a11y)",
  "Secure Development",
  "3D & Motion Craft",
];

export const InteractiveBadges = () => {
  const [activeBadge, setActiveBadge] = useState(null);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 py-4 max-w-4xl mx-auto">
      {PRINCIPLES.map((principle, idx) => {
        const isActive = activeBadge === idx;

        return (
          <button
            key={principle}
            type="button"
            onMouseEnter={() => setActiveBadge(idx)}
            onMouseLeave={() => setActiveBadge(null)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-default select-none border backdrop-blur-md flex items-center gap-2 shadow-sm ${
              isActive
                ? "bg-lavender/25 text-white border-lavender scale-105 shadow-[0_0_15px_rgba(122,87,219,0.4)]"
                : "bg-white/5 text-neutral-300 border-white/10 hover:border-lavender/40 hover:text-white"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                isActive ? "bg-mint animate-ping" : "bg-lavender"
              }`}
            />
            {principle}
          </button>
        );
      })}
    </div>
  );
};

export default InteractiveBadges;
