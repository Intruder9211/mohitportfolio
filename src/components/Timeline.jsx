import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "motion/react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref, data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="c-space section-spacing" id="experience" ref={containerRef}>
      <div className="flex flex-col gap-2 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-2 text-xs font-semibold uppercase tracking-wider rounded-full w-fit bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Career Milestones
        </div>
        <h2 className="text-heading">Experience & Journey</h2>
        <p className="text-neutral-400 max-w-xl">
          A timeline of my professional work experience, industry contributions, and technical education.
        </p>
      </div>

      <div ref={ref} className="relative pb-20">
        {data &&
          data.map((item, index) => (
            <div
              key={index}
              className="flex justify-start pt-10 md:pt-28 md:gap-10"
            >
              {/* Desktop Sticky Left Column */}
              <div className="sticky z-40 flex flex-col items-center self-start max-w-xs md:flex-row top-40 lg:max-w-sm md:w-full">
                <div className="absolute flex items-center justify-center w-10 h-10 rounded-full -left-[15px] bg-midnight border border-white/10 shadow-lg">
                  <div className="w-3.5 h-3.5 rounded-full bg-lavender animate-pulse" />
                </div>
                <div className="flex-col hidden gap-2 text-xl font-bold md:flex md:pl-16 md:text-3xl text-neutral-200">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold font-mono tracking-wider text-neutral-300 px-3 py-1 rounded-full bg-midnight/90 border border-white/10">
                      {item.date}
                    </span>
                    <span className={`text-[11px] font-semibold font-mono px-2.5 py-0.5 rounded-full border ${
                      item.subTitle
                        ? "bg-aqua/10 text-aqua border-aqua/30"
                        : "bg-lavender/15 text-lavender border-lavender/30"
                    }`}>
                      {item.subTitle ? "Education" : "Work"}
                    </span>
                    {item.date.includes("Present") && (
                      <span className="text-[11px] font-semibold font-mono px-2 py-0.5 rounded-full bg-mint/15 text-mint border border-mint/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
                        Present
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl text-white font-bold tracking-tight">{item.title}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-medium text-lavender hover:text-white transition-colors group cursor-pointer"
                    >
                      <span>{item.job}</span>
                      <span className="text-xs text-mint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                    </a>
                  ) : (
                    <h4 className="text-base font-medium text-neutral-300">{item.job}</h4>
                  )}
                  {item.subTitle && (
                    <span className="text-xs font-normal text-neutral-400">{item.subTitle}</span>
                  )}
                </div>
              </div>

              {/* Mobile + Main Content Right Column */}
              <div className="relative w-full pl-12 pr-4 md:pl-4">
                <div className="block mb-4 text-left md:hidden">
                  <span className="text-xs font-semibold tracking-wider uppercase text-lavender px-2.5 py-0.5 rounded-full bg-midnight border border-white/10 inline-block mb-1.5">
                    {item.date}
                  </span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-lavender hover:text-white"
                    >
                      <span>{item.job}</span>
                      <span className="text-xs text-mint">↗</span>
                    </a>
                  ) : (
                    <h4 className="text-sm text-neutral-400">{item.job}</h4>
                  )}
                  {item.subTitle && (
                    <p className="text-xs text-neutral-400 mt-0.5">{item.subTitle}</p>
                  )}
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-b from-[#101436]/60 via-[#0a0d24]/70 to-primary/80 border border-white/10 backdrop-blur-md shadow-xl transition-all duration-300 hover:border-lavender/40 hover:shadow-[0_0_25px_rgba(122,87,219,0.25)]">
                  {item.contents.map((content, idx) => (
                    <div key={idx} className="flex items-start gap-3 mb-3 last:mb-0 text-neutral-300">
                      <span className="text-lavender mt-1">✦</span>
                      <p className="font-normal text-sm md:text-base leading-relaxed text-neutral-200">
                        {content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

        {/* Animated Glow Vertical Line */}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent via-neutral-700 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-lavender via-royal to-transparent rounded-full shadow-[0_0_8px_#7a57db]"
          />
        </div>
      </div>
    </div>
  );
};

export default Timeline;
