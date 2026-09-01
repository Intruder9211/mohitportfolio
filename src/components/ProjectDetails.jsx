import { useEffect } from "react";
import { motion } from "motion/react";

const ProjectDetails = ({
  title,
  category,
  description,
  subDescription,
  image,
  tags,
  href,
  github,
  closeModal,
}) => {
  // Lock background scroll and listen for Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    // Stop background webpage scroll completely
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalTouchAction = document.body.style.touchAction;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalBodyOverflow || "";
      document.documentElement.style.overflow = originalHtmlOverflow || "";
      document.body.style.touchAction = originalTouchAction || "";
    };
  }, [closeModal]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-24 md:pt-28 pb-10 bg-black/85 backdrop-blur-2xl animate-fade-in"
      onClick={closeModal}
    >
      <motion.div
        className="relative w-full max-w-3xl max-h-[76vh] sm:max-h-[78vh] flex flex-col rounded-3xl border border-white/20 bg-gradient-to-b from-[#13173d] via-[#0d102e] to-primary shadow-[0_0_60px_rgba(122,87,219,0.4)] overflow-hidden my-auto"
        initial={{ opacity: 0, scale: 0.92, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 25 }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Browser Top Window Bar */}
        <div className="flex-shrink-0 flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#0e1233] border-b border-white/10 z-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block shadow-sm" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block shadow-sm" />
            <span className="ml-3 text-xs text-neutral-400 font-mono hidden sm:inline-block truncate max-w-[280px]">
              {href || github}
            </span>
          </div>

          <button
            onClick={closeModal}
            className="p-1.5 text-neutral-300 hover:text-white rounded-full bg-white/5 hover:bg-white/15 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <img src="/assets/close.svg" className="w-4 h-4" alt="close" />
          </button>
        </div>

        {/* 2. Scrollable Modal Content Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-0 scrollbar-thin scrollbar-thumb-white/20">
          {/* Hero Section Live Screenshot */}
          <div className="relative w-full overflow-hidden bg-midnight border-b border-white/10">
            <img
              src={image}
              alt={title}
              className="w-full max-h-[280px] sm:max-h-[320px] object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d102e] via-transparent to-transparent opacity-90" />

            {category && (
              <span className="absolute bottom-4 left-5 sm:left-6 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-lavender bg-midnight/90 border border-white/20 rounded-full backdrop-blur-md shadow-lg">
                {category}
              </span>
            )}
          </div>

          {/* Details Body */}
          <div className="p-5 sm:p-7 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                {title}
              </h3>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                {description}
              </p>
            </div>

            {/* Key Architectural Highlights */}
            {subDescription && subDescription.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-lavender flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
                  Key Architectural Highlights
                </h4>
                <ul className="space-y-2.5">
                  {subDescription.map((subDesc, index) => (
                    <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-200">
                      <span className="text-mint font-bold mt-0.5">✦</span>
                      <span className="leading-relaxed">{subDesc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies Used */}
            {tags && tags.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  Core Technologies
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {tags.map((tag) => (
                    <div
                      key={tag.id}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-neutral-200 hover:border-lavender/50 transition-colors"
                    >
                      <img
                        src={tag.path}
                        alt={tag.name}
                        className="w-4 h-4 object-contain"
                      />
                      <span>{tag.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Fixed Bottom Action Bar */}
        <div className="flex-shrink-0 flex flex-wrap items-center justify-end gap-3 p-4 sm:p-5 bg-[#0e1233]/90 border-t border-white/10 backdrop-blur-md">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB ↗"
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-full bg-white/10 border border-white/15 hover:bg-white/20 hover:border-white/30 transition-all cursor-pointer"
            >
              <img src="/assets/logos/github.svg" alt="GitHub" className="w-4 h-4" />
              View GitHub Code
            </a>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LIVE ↗"
              className="flex items-center gap-2 px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-full bg-gradient-to-r from-royal to-lavender hover:shadow-[0_0_25px_rgba(122,87,219,0.5)] hover:scale-105 transition-all shadow-lg cursor-pointer"
            >
              Launch Live Site
              <img src="/assets/arrow-up.svg" className="w-4 h-4" alt="arrow" />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
