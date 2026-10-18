import React from "react";
import Timeline from "../components/Timeline";
import { experiences } from "../constants";
import { Link } from "react-router-dom";

const ExperiencePage = () => {
  return (
    <div className="pt-28 pb-20 c-space min-h-screen">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Career Journey
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
          Where I've Learned & Built.
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          A full chronicle of my industry experience, client engineering, WordPress development, and B.Tech computer science foundations.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <Timeline data={experiences} />
      </div>

      {/* Call to action at bottom of experience page */}
      <div className="max-w-3xl mx-auto text-center mt-16 p-8 rounded-3xl bg-gradient-to-b from-royal/20 to-primary border border-lavender/30">
        <h3 className="text-2xl font-bold text-white mb-2">Want to work together?</h3>
        <p className="text-neutral-300 text-sm mb-6">
          I am currently open to exciting frontend, full-stack, and AI developer roles.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-royal to-lavender text-white shadow-lg shadow-lavender/30 hover:opacity-95"
        >
          Get in Touch ✉️
        </Link>
      </div>
    </div>
  );
};

export default ExperiencePage;
