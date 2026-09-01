import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import { useMediaQuery } from "react-responsive";
import ProjectDetails from "./ProjectDetails";

export const CurvedProjectsCarousel = ({ projects }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [selectedProject, setSelectedProject] = useState(null);

  const isHovered = useRef(false);
  const angleRef = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startAngle = useRef(0);

  // Fast, smooth angular rotation speed (radians per frame)
  const baseSpeed = 0.0085;
  const speedRef = useRef(baseSpeed);

  // Double the 7 projects (14 items) for seamless circular cylinder
  const items = [...projects, ...projects];
  const count = items.length;
  const radius = isMobile ? 360 : 580;

  // Direct element references for 0-overhead GPU DOM transforms (120 FPS)
  const cardRefs = useRef([]);

  useEffect(() => {
    let animationFrameId;

    const updateCards = () => {
      if (!isHovered.current && !isDragging.current) {
        angleRef.current = (angleRef.current + speedRef.current) % (Math.PI * 2);
      }

      const currentAngle = angleRef.current;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const itemAngle = currentAngle + (idx * 2 * Math.PI) / count;
        const sin = Math.sin(itemAngle);
        const cos = Math.cos(itemAngle);

        const x = sin * radius;
        const z = cos * radius - radius;
        const rotateY = -(itemAngle * (180 / Math.PI));

        const depthFactor = (cos + 1) / 2;
        const scale = 0.78 + 0.25 * depthFactor;
        const opacity = cos > -0.4 ? 0.35 + 0.65 * depthFactor : 0.12;
        const zIndex = Math.round(depthFactor * 100);

        el.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`;
        el.style.zIndex = zIndex;
        el.style.opacity = opacity;
        el.style.pointerEvents = cos > -0.2 ? "auto" : "none";
      });

      animationFrameId = requestAnimationFrame(updateCards);
    };

    animationFrameId = requestAnimationFrame(updateCards);
    return () => cancelAnimationFrame(animationFrameId);
  }, [count, radius]);

  // Drag controls
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    startAngle.current = angleRef.current;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const diff = e.clientX - startX.current;
    angleRef.current = startAngle.current - diff * 0.0035;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    startAngle.current = angleRef.current;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const diff = e.touches[0].clientX - startX.current;
    angleRef.current = startAngle.current - diff * 0.0035;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  return (
    <div className="relative w-full py-6 overflow-hidden select-none">
      {/* Center Laser Line */}
      <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 z-30 bg-gradient-to-b from-transparent via-lavender to-transparent shadow-[0_0_24px_#7a57db] opacity-80" />

      {/* 3D Cylindrical Orbit Viewport */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => {
          handleMouseUp();
          isHovered.current = false;
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing [perspective:1400px] [transform-style:preserve-3d]"
      >
        {items.map((project, idx) => (
          <div
            key={`${project.id}-${idx}`}
            ref={(el) => (cardRefs.current[idx] = el)}
            onClick={() => setSelectedProject(project)}
            style={{
              position: "absolute",
              transformStyle: "preserve-3d",
              willChange: "transform, opacity",
            }}
            className="w-[320px] sm:w-[350px] h-[390px] rounded-3xl overflow-hidden border border-white/20 bg-gradient-to-b from-[#101436]/95 via-[#0a0d24]/98 to-primary shadow-2xl backdrop-blur-xl transition-shadow duration-300 hover:border-lavender hover:shadow-[0_0_35px_rgba(122,87,219,0.5)] flex flex-col group cursor-pointer"
          >
            {/* Card Image */}
            <div className="relative h-[210px] w-full overflow-hidden bg-midnight">
              <img
                src={project.image}
                alt={project.title}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d24] via-transparent to-transparent opacity-85" />

              {/* Category Pill */}
              {project.category && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-midnight/90 border border-white/10 text-[10px] font-semibold text-lavender uppercase tracking-wider backdrop-blur-md">
                  {project.category}
                </span>
              )}

              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-lavender text-xs font-bold text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                View ↗
              </div>
            </div>

            {/* Card Content Area */}
            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-lavender transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag.id}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] text-neutral-300"
                  >
                    {tag.name}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-neutral-400">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Clean Navigation Arrow Controls */}
      <div className="flex items-center justify-end max-w-7xl mx-auto px-6 mt-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              speedRef.current = -0.022;
              setTimeout(() => (speedRef.current = -baseSpeed), 600);
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 hover:border-lavender transition-all cursor-pointer shadow-md"
            aria-label="Rotate left"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => {
              speedRef.current = 0.022;
              setTimeout(() => (speedRef.current = baseSpeed), 600);
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/15 hover:border-lavender transition-all cursor-pointer shadow-md"
            aria-label="Rotate right"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Selected Project Full Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetails
            title={selectedProject.title}
            category={selectedProject.category}
            description={selectedProject.description}
            subDescription={selectedProject.subDescription}
            image={selectedProject.image}
            tags={selectedProject.tags}
            href={selectedProject.href}
            github={selectedProject.github}
            closeModal={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurvedProjectsCarousel;
