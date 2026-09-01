import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import Magnetic from "./Magnetic";

export const StackingProjectCard = ({
  id,
  index,
  total,
  title,
  category,
  description,
  subDescription,
  href,
  github,
  image,
  tags,
}) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const formattedIndex = String(index + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");
  const stickyTop = `calc(5.5rem + ${index * 1.25}rem)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className="sticky w-full mb-16 transition-all duration-300"
      style={{
        top: stickyTop,
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0c0f2b]/95 via-[#080b20]/95 to-[#040614]/98 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl group"
      >
        {/* Dynamic Spotlight Glow following cursor (Juan Mora Style) */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-3xl"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(122, 87, 219, 0.15), transparent 40%)`,
          }}
        />

        {/* Dynamic Border Spotlight */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-3xl"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(122, 87, 219, 0.4), transparent 40%)`,
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 relative z-10">
          {/* Left Column: Project Info */}
          <div className="flex flex-col justify-between lg:col-span-6 z-10">
            {/* Header: Index & Category */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center font-mono text-xs font-bold text-lavender px-2.5 py-1 rounded-full bg-lavender/10 border border-lavender/20">
                  {formattedIndex} / {formattedTotal}
                </span>
                {category && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {category}
                  </span>
                )}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3">
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5">
              {description}
            </p>

            {/* Key Features Bullet List */}
            {subDescription && subDescription.length > 0 && (
              <div className="mb-6 space-y-2">
                {subDescription.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                    <span className="text-mint font-bold mt-0.5">✦</span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tags &&
                tags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-neutral-300"
                  >
                    <img
                      src={tag.path}
                      alt={tag.name}
                      className="w-3.5 h-3.5 object-contain"
                    />
                    <span>{tag.name}</span>
                  </div>
                ))}
            </div>

            {/* Action Buttons with Magnetic Pull */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {href && (
                <Magnetic strength={0.3}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-full bg-gradient-to-r from-royal to-lavender hover:opacity-90 shadow-md transition-all cursor-pointer"
                  >
                    Live Preview
                    <img src="/assets/arrow-up.svg" className="w-3.5 h-3.5" alt="arrow" />
                  </a>
                </Magnetic>
              )}
              {github && (
                <Magnetic strength={0.3}>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="CODE ⌨"
                    className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-200 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:text-white transition-all cursor-pointer"
                  >
                    <img src="/assets/logos/github.svg" alt="GitHub" className="w-4 h-4" />
                    Source Code
                  </a>
                </Magnetic>
              )}
            </div>
          </div>

          {/* Right Column: Live Mockup / Visual Frame with VIEW ↗ Cursor */}
          <div className="lg:col-span-6 z-10">
            <a
              href={href || github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VIEW ↗"
              className="group/mockup block relative overflow-hidden rounded-2xl border border-white/15 bg-primary/60 shadow-2xl transition-all duration-300 hover:border-lavender/50 hover:shadow-[0_0_35px_rgba(122,87,219,0.35)]"
            >
              {/* Browser bar header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-midnight/90 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="px-3 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-neutral-400 border border-white/5 truncate max-w-[180px]">
                  https://{title.toLowerCase().replace(/\s+/g, "-")}.dev
                </div>
                <div className="w-2.5" />
              </div>

              {/* Project Image Frame */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/mockup:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover/mockup:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <span className="px-4 py-1.5 rounded-full bg-lavender text-xs font-semibold text-white shadow-lg flex items-center gap-1.5">
                    Click to Open Project
                    <img src="/assets/arrow-up.svg" className="w-3.5 h-3.5" alt="arrow" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StackingProjectCard;
