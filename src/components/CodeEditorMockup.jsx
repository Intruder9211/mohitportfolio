import React, { useState, useEffect } from "react";

const CODE_STRING = `const mohit = {
  role: "Full Stack & AI Developer",
  stack: ["React", "TypeScript", "Node", "Next.js"],
  principles: ["SOLID", "Clean Architecture", "Speed"],
  status: "Available for high-impact roles"
};

export function craft(idea) {
  // Ship robust, accessible, and modern digital systems
  return innovate(idea, mohit);
}`;

export const CodeEditorMockup = () => {
  const [typedLength, setTypedLength] = useState(0);
  const [termLines, setTermLines] = useState(1);

  // Typewriter effect for code
  useEffect(() => {
    const timer = setInterval(() => {
      setTypedLength((prev) => {
        if (prev < CODE_STRING.length) return prev + 2;
        clearInterval(timer);
        return prev;
      });
    }, 28);

    return () => clearInterval(timer);
  }, []);

  // Terminal dev server log reveal
  useEffect(() => {
    if (typedLength >= CODE_STRING.length) {
      const t1 = setTimeout(() => setTermLines(2), 400);
      const t2 = setTimeout(() => setTermLines(3), 900);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [typedLength]);

  const displayedCode = CODE_STRING.slice(0, typedLength);

  return (
    <div className="relative w-full max-w-xl mx-auto rounded-2xl overflow-hidden border border-white/15 bg-[#090b1c]/95 shadow-2xl backdrop-blur-xl group hover:border-lavender/40 transition-all duration-300">
      {/* Top Window Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d1029] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block" />
          <span className="ml-3 font-mono text-xs text-neutral-400">
            portfolio — DeveloperProfile.ts
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-mint">
          <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
          TypeScript 5.0
        </div>
      </div>

      {/* Editor Body */}
      <div className="grid grid-cols-[110px_1fr] min-h-[220px]">
        {/* Left Mini Explorer */}
        <div className="bg-[#070919] p-3 border-r border-white/10 font-mono text-[11px] text-neutral-400 select-none hidden sm:block">
          <div className="text-neutral-500 mb-2 font-semibold">▾ EXPLORER</div>
          <div className="text-white bg-lavender/15 px-2 py-1 rounded border border-lavender/30 flex items-center gap-1.5 mb-1">
            <span className="text-lavender">TS</span> DeveloperProfile.ts
          </div>
          <div className="px-2 py-1 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
            <span className="text-aqua">TS</span> TechOrbit.tsx
          </div>
          <div className="px-2 py-1 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
            <span className="text-orange">JS</span> projects.config.js
          </div>
        </div>

        {/* Code Content Area */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-neutral-200">
          <pre className="whitespace-pre">
            <code>
              {displayedCode}
              <span className="inline-block w-2 h-4 ml-0.5 bg-lavender animate-pulse align-middle" />
            </code>
          </pre>
        </div>
      </div>

      {/* Integrated Terminal Footer */}
      <div className="px-4 py-2.5 bg-[#050614] border-t border-white/10 font-mono text-[11px] text-neutral-400 flex flex-col gap-0.5">
        <div className="flex items-center gap-2 text-neutral-500">
          <span className="text-lavender">➜</span>
          <span>npm run dev -- --host</span>
        </div>
        {termLines >= 2 && (
          <div className="text-mint font-semibold flex items-center gap-2">
            <span>ready in 284 ms</span>
            <span className="text-neutral-500 font-normal">| Vite v6.0</span>
          </div>
        )}
        {termLines >= 3 && (
          <div className="text-neutral-300">
            <span>➜ Local: </span>
            <span className="text-aqua underline decoration-aqua/40">http://localhost:5173/</span>
          </div>
        )}
      </div>

      {/* Floating Interactive Micro Chips (like in reference) */}
      <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-midnight/90 border border-lavender/40 text-[10px] font-mono text-lavender shadow-lg flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-aqua" />
        React 19 Core
      </div>
    </div>
  );
};

export default CodeEditorMockup;
