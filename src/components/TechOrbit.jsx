import React, { useState, useEffect, useRef } from "react";

export const TECH_DATA = [
  { n: "React.js", s: "Rx", c: "#0ea5c9", ring: 1, g: "Frontend", d: "Composable, reusable components for high-speed dynamic interfaces." },
  { n: "TypeScript", s: "TS", c: "#3178c6", ring: 1, g: "Frontend", d: "Typed code that stays readable, clean, and safe as architectures scale." },
  { n: "Next.js", s: "Nx", c: "#94a3b8", ring: 1, g: "Frontend", d: "Server-side rendering, edge performance, and production routing." },
  { n: "Node.js", s: "No", c: "#3c873a", ring: 1, g: "Backend", d: "High-throughput asynchronous server logic, microservices, and APIs." },
  { n: "Tailwind CSS", s: "Tw", c: "#06a5c4", ring: 2, g: "Frontend", d: "Modern utility-first styling keeping design systems fast and cohesive." },
  { n: "JavaScript", s: "JS", c: "#f59e0b", ring: 2, g: "Frontend", d: "The core engine powering dynamic DOM interactions and algorithms." },
  { n: "MongoDB", s: "Mg", c: "#00a35c", ring: 2, g: "Backend", d: "Flexible document-based database for scalable modern web apps." },
  { n: "Express.js", s: "Ex", c: "#a855f7", ring: 2, g: "Backend", d: "Lightweight routing and middleware pipelines for backend APIs." },
  { n: "CSS3 / HTML5", s: "H5", c: "#e34f26", ring: 2, g: "Frontend", d: "Semantic, accessible structures, flexbox, grid, and CSS variables." },
  { n: "Git & GitHub", s: "Gt", c: "#f05032", ring: 2, g: "Tooling", d: "Version control for clean branching, code reviews, and CI/CD pipelines." },
  { n: "Gemini / AI", s: "AI", c: "#c084fc", ring: 1, g: "AI & ML", d: "Integrating LLMs, prompt engineering, and intelligent agent workflows." },
  { n: "Three.js / 3D", s: "3D", c: "#38bdf8", ring: 2, g: "Frontend", d: "Interactive 3D scenes, WebGL shaders, and immersive web graphics." }
];

const TechOrbit = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const wrapRef = useRef(null);
  const angle1Ref = useRef(0);
  const angle2Ref = useRef(Math.PI);
  const animFrameRef = useRef(null);

  const ring1Items = TECH_DATA.filter((t) => t.ring === 1);
  const ring2Items = TECH_DATA.filter((t) => t.ring === 2);

  // Smooth rotation animation loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time) => {
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      if (!isPaused) {
        angle1Ref.current += 0.22 * dt;
        angle2Ref.current -= 0.14 * dt;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isPaused]);

  const selectedTech = TECH_DATA[selectedIdx] || TECH_DATA[0];

  return (
    <div className="w-full flex flex-col items-center">
      {/* 2-Ring Interactive Orbit Visualization */}
      <div
        ref={wrapRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] md:w-[500px] md:h-[500px] flex items-center justify-center my-6 select-none"
      >
        {/* Outer Ring 2 */}
        <div className="absolute inset-0 rounded-full border border-white/10 [mask-image:radial-gradient(circle,transparent_55%,black_100%)] pointer-events-none" />
        <div className="absolute w-[86%] h-[86%] rounded-full border border-dashed border-white/15 animate-[spin_60s_linear_infinite]" />

        {/* Inner Ring 1 */}
        <div className="absolute w-[54%] h-[54%] rounded-full border border-white/15" />
        <div className="absolute w-[54%] h-[54%] rounded-full border border-dashed border-lavender/30 animate-[spin_40s_linear_infinite_reverse]" />

        {/* Core Center Hub */}
        <div className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-midnight via-primary to-[#181b38] border border-lavender/40 shadow-[0_0_50px_rgba(122,87,219,0.35)] flex flex-col items-center justify-center group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-lavender/10 border border-lavender/30 flex items-center justify-center text-lavender font-mono font-bold text-lg">
            &lt;/&gt;
          </div>
          <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 mt-1">
            STACK
          </span>
        </div>

        {/* Ring 1 Tech Nodes (Radius ~27%) */}
        {ring1Items.map((tech) => {
          const globalIdx = TECH_DATA.indexOf(tech);
          const itemIdx = ring1Items.indexOf(tech);
          const baseAngle = (itemIdx / ring1Items.length) * 2 * Math.PI;

          return (
            <OrbitNode
              key={tech.n}
              tech={tech}
              radius={wrapRef.current ? (wrapRef.current.clientWidth * 0.27) : 130}
              angleRef={angle1Ref}
              baseAngle={baseAngle}
              isSelected={selectedIdx === globalIdx}
              onClick={() => setSelectedIdx(globalIdx)}
            />
          );
        })}

        {/* Ring 2 Tech Nodes (Radius ~43%) */}
        {ring2Items.map((tech) => {
          const globalIdx = TECH_DATA.indexOf(tech);
          const itemIdx = ring2Items.indexOf(tech);
          const baseAngle = (itemIdx / ring2Items.length) * 2 * Math.PI;

          return (
            <OrbitNode
              key={tech.n}
              tech={tech}
              radius={wrapRef.current ? (wrapRef.current.clientWidth * 0.43) : 210}
              angleRef={angle2Ref}
              baseAngle={baseAngle}
              isSelected={selectedIdx === globalIdx}
              onClick={() => setSelectedIdx(globalIdx)}
            />
          );
        })}
      </div>

      {/* Interactive Information Panel */}
      <div className="w-full max-w-xl p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#131738]/90 to-primary/90 border border-white/10 backdrop-blur-md shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shadow-md"
              style={{
                backgroundColor: `${selectedTech.c}20`,
                borderColor: selectedTech.c,
                borderWidth: "1px",
                color: selectedTech.c,
              }}
            >
              {selectedTech.s}
            </span>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {selectedTech.n}
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-lavender">
                  {selectedTech.g}
                </span>
              </h3>
            </div>
          </div>
          <span className="text-xs font-mono text-neutral-400">
            Hover to Pause · Click to Inspect
          </span>
        </div>
        <p className="text-neutral-300 text-sm leading-relaxed">
          {selectedTech.d}
        </p>
      </div>

      {/* Domain Category Filter Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl mt-6">
        {["Frontend", "Backend", "AI & Tooling"].map((category) => (
          <div
            key={category}
            className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <h4 className="text-xs uppercase font-mono tracking-wider text-lavender font-semibold mb-2">
              {category}
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              {TECH_DATA.filter((t) =>
                category === "AI & Tooling"
                  ? t.g === "AI & ML" || t.g === "Tooling"
                  : t.g === category
              )
                .map((t) => t.n)
                .join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Orbit Node positioned through continuous RAF transform
const OrbitNode = ({ tech, radius, angleRef, baseAngle, isSelected, onClick }) => {
  const elRef = useRef(null);

  useEffect(() => {
    let animId;
    const updatePos = () => {
      if (elRef.current) {
        const currentAngle = angleRef.current + baseAngle;
        const x = Math.cos(currentAngle) * radius;
        const y = Math.sin(currentAngle) * radius;
        elRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      animId = requestAnimationFrame(updatePos);
    };
    animId = requestAnimationFrame(updatePos);
    return () => cancelAnimationFrame(animId);
  }, [radius, baseAngle, angleRef]);

  return (
    <button
      ref={elRef}
      onClick={onClick}
      type="button"
      className={`absolute top-1/2 left-1/2 -mt-6 -ml-6 w-12 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 z-10 ${
        isSelected
          ? "ring-2 ring-lavender scale-125 shadow-[0_0_20px_rgba(122,87,219,0.7)]"
          : "hover:scale-115 hover:ring-1 hover:ring-white/40"
      }`}
      style={{
        backgroundColor: "#0d0f26",
        border: `1px solid ${isSelected ? tech.c : "rgba(255,255,255,0.15)"}`,
      }}
      aria-label={tech.n}
    >
      <span
        className="font-mono font-bold text-xs"
        style={{ color: tech.c }}
      >
        {tech.s}
      </span>
      <span className="text-[8px] font-sans text-neutral-400 truncate max-w-[42px] leading-tight">
        {tech.n.split(" ")[0]}
      </span>
    </button>
  );
};

export default TechOrbit;
