import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { stats } from "../constants";
import AnimatedStatCard from "../components/AnimatedStatCard";
import TechOrbit from "../components/TechOrbit";
import CodeEditorMockup from "../components/CodeEditorMockup";
import InteractiveBadges from "../components/InteractiveBadges";

const About = () => {
  const grid2Container = useRef();

  return (
    <section className="c-space section-spacing" id="about">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-1 text-xs font-semibold uppercase tracking-wider rounded-full w-fit bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Engineering & Craft
        </div>
        <h2 className="text-heading">About Me & Technical Focus</h2>
        <p className="text-neutral-400 max-w-xl">
          Passionate about turning complex ideas into clean, scalable digital experiences through clean architecture and user-focused engineering.
        </p>
      </div>

      {/* Animated Numeric Counters (from reference STATS) */}
      <div className="grid grid-cols-2 gap-4 mt-8 md:grid-cols-4">
        {stats.map((stat, idx) => (
          <AnimatedStatCard
            key={idx}
            value={stat.value}
            label={stat.label}
          />
        ))}
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[19rem] mt-8">
        {/* Grid 1 - Intro & Live Code Mockup Preview */}
        <div className="flex flex-col justify-between grid-default-color grid-1 p-6 relative overflow-hidden group">
          <div className="z-10">
            <span className="text-xs font-mono text-lavender uppercase tracking-wider">
              Identity & Passion
            </span>
            <p className="headtext font-bold text-white text-2xl">Hi, I'm Mohit Singh</p>
            <p className="subtext max-w-md">
              Full Stack & AI Developer dedicated to clean architecture, intuitive web design, and high-performance digital systems.
            </p>
          </div>

          <div className="mt-4 z-10 w-full">
            <CodeEditorMockup />
          </div>

          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo/60" />
        </div>

        {/* Grid 2 - Architecture Draggable Principles */}
        <div className="grid-default-color grid-2 relative overflow-hidden">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full relative"
          >
            <p className="flex items-end text-4xl sm:text-5xl text-gray-500 font-black opacity-20 select-none">
              CLEAN ARCHITECTURE
            </p>
            <Card
              style={{ rotate: "15deg", top: "25%", left: "15%" }}
              text="SOLID"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-20deg", top: "55%", left: "40%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "25deg", bottom: "25%", left: "65%" }}
              text="Clean Code"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-15deg", top: "10%", left: "60%" }}
              text="SRP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "10deg", top: "60%", left: "5%" }}
              text="Fast & Accessible"
              containerRef={grid2Container}
            />
          </div>
        </div>

        {/* Grid 3 - Location & Timezone (Refined with Live Details) */}
        <div className="grid-black-color grid-3 relative overflow-hidden flex flex-col justify-between">
          <div className="z-10 w-[60%]">
            <span className="text-xs font-mono text-lavender uppercase tracking-wider">
              Timezone & Base
            </span>
            <p className="headtext font-bold text-white text-xl">Ghaziabad, Delhi NCR</p>
            <p className="subtext text-xs sm:text-sm">
              India (IST, UTC+5:30) · Open to high-impact remote engineering teams worldwide.
            </p>
          </div>
          <figure className="absolute -right-4 -bottom-4 md:left-[35%] md:top-[5%] pointer-events-none">
            <Globe />
          </figure>
        </div>

        {/* Grid 4 - Start a Project CTA with Copy Email */}
        <div className="grid-special-color grid-4 flex flex-col items-center justify-center text-center p-6">
          <div className="flex flex-col items-center justify-center gap-3 size-full">
            <span className="text-xs font-mono text-white/80 uppercase tracking-widest">
              Available For Work
            </span>
            <p className="headtext font-bold text-white text-xl md:text-2xl">
              Have an idea worth building?
            </p>
            <p className="text-xs text-white/80 max-w-xs mb-2">
              Let's turn thoughtful ideas into exceptional digital experiences.
            </p>
            <CopyEmailButton />
          </div>
        </div>

        {/* Grid 5 - Interactive Architecture Badges */}
        <div className="grid-default-color grid-5 flex flex-col justify-center p-6">
          <div className="mb-2">
            <span className="text-xs font-mono text-lavender uppercase tracking-wider">
              Core Principles
            </span>
            <h3 className="text-lg font-bold text-white">What Guides My Engineering</h3>
          </div>
          <InteractiveBadges />
        </div>
      </div>

      {/* Dual Ring Tech Orbit Section from Reference */}
      <div className="mt-20 pt-10 border-t border-white/5">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            Interactive Orbit
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">The Living Tech Stack</h3>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto mt-2">
            Explore the tools and frameworks I leverage daily. Hover to pause the orbit, or click any technology for architecture context.
          </p>
        </div>

        <TechOrbit />
      </div>
    </section>
  );
};

export default About;
