import React from "react";
import AnimatedStatCard from "../components/AnimatedStatCard";
import TechOrbit from "../components/TechOrbit";
import CodeEditorMockup from "../components/CodeEditorMockup";
import InteractiveBadges from "../components/InteractiveBadges";
import { stats } from "../constants";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <div className="pt-28 pb-20 c-space min-h-screen">
      {/* Top Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          About Mohit Singh
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
          A Little About How I Build.
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          I care deeply about the details behind modern digital products: thoughtful architecture, accessible interfaces, peak performance, and experiences that feel effortless to use.
        </p>
      </div>

      {/* 3 Philosophy Pillars (From reference) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#101436]/70 to-primary/80 border border-white/10 backdrop-blur-md hover:border-lavender/40 transition-all">
          <div className="w-10 h-10 rounded-xl bg-lavender/15 border border-lavender/30 text-lavender flex items-center justify-center font-bold text-lg mb-4">
            01
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Structure First</h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Reusable components, strict types, and clear boundaries keep code clean, testable, and effortless to scale.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#101436]/70 to-primary/80 border border-white/10 backdrop-blur-md hover:border-lavender/40 transition-all">
          <div className="w-10 h-10 rounded-xl bg-mint/15 border border-mint/30 text-mint flex items-center justify-center font-bold text-lg mb-4">
            02
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Fast & Accessible</h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Performance budgets and WCAG accessibility standards are treated as core features of every build, not afterthoughts.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-b from-[#101436]/70 to-primary/80 border border-white/10 backdrop-blur-md hover:border-lavender/40 transition-all">
          <div className="w-10 h-10 rounded-xl bg-aqua/15 border border-aqua/30 text-aqua flex items-center justify-center font-bold text-lg mb-4">
            03
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Secure by Habit</h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Input sanitization, minimal dependency surface areas, role-based protection, and secure data handling are standard.
          </p>
        </div>
      </div>

      {/* Numerical Stats Counters */}
      <div className="max-w-6xl mx-auto mb-20">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <AnimatedStatCard
              key={idx}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
      </div>

      {/* Live VS Code Workspace & Bio */}
      <div className="max-w-6xl mx-auto mb-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-lavender font-semibold mb-2 block">
            Craft & Philosophy
          </span>
          <h2 className="text-3xl font-bold text-white mb-4">
            Turning Ideas Into Production-Ready Systems
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-4">
            Over the past 4+ years, I have navigated through software engineering foundations, full-stack ecosystems, modern frontend state management, and real-time AI model integrations.
          </p>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
            Whether building reactive dashboard metrics, scalable e-commerce infrastructure, or automated AI interview engines, I treat every project with precision and architectural discipline.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link
              to="/projects"
              className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-royal to-lavender text-white shadow-lg shadow-lavender/25 hover:opacity-95"
            >
              Explore Projects 🚀
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full text-sm font-semibold border border-white/15 bg-white/5 text-neutral-300 hover:text-white hover:border-white/30"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div>
          <CodeEditorMockup />
        </div>
      </div>

      {/* Core Principles */}
      <div className="max-w-5xl mx-auto text-center mb-24">
        <span className="text-xs font-mono uppercase tracking-wider text-lavender font-semibold mb-2 block">
          Guiding Principles
        </span>
        <h2 className="text-3xl font-bold text-white mb-6">The Foundations I Rely On</h2>
        <InteractiveBadges />
      </div>

      {/* Dual Ring Interactive Tech Orbit */}
      <div className="max-w-6xl mx-auto mb-24 pt-10 border-t border-white/10">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-lavender font-semibold mb-2 block">
            Living Toolbox
          </span>
          <h2 className="text-3xl font-bold text-white">Full Technology Orbit</h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto mt-2">
            Hover over any planet to pause orbit. Click any technology badge to read how I utilize it in production.
          </p>
        </div>
        <TechOrbit />
      </div>

      {/* Location, Timezone, and Contact Card */}
      <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-b from-[#101436]/80 to-primary border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-mint font-semibold mb-1 block">
            ● Available for Opportunities
          </span>
          <h3 className="text-2xl font-bold text-white mb-2">Based in Ghaziabad, Delhi NCR</h3>
          <p className="text-sm text-neutral-300 mb-4 max-w-md">
            Working across Indian Standard Time (IST / UTC+5:30) with flexible overlap for teams in the US, Europe, and Asia-Pacific.
          </p>
          <CopyEmailButton />
        </div>
        <div className="w-48 h-48 relative pointer-events-none">
          <Globe />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
