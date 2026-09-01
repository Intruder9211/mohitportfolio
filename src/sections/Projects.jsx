import { useState } from "react";
import CurvedProjectsCarousel from "../components/CurvedProjectsCarousel";
import { myProjects } from "../constants";

const categories = ["All", "AI & ML", "SaaS & Web", "Tools"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? myProjects
      : myProjects.filter((project) => {
          if (activeCategory === "AI & ML") return project.category === "AI & ML";
          if (activeCategory === "SaaS & Web")
            return (
              project.category === "SaaS & Web" ||
              project.category === "Dashboard & Analytics" ||
              project.category === "E-Commerce" ||
              project.category === "Startup & Community"
            );
          if (activeCategory === "Tools")
            return (
              project.category === "Productivity & Tools" ||
              project.category === "FinTech & Utility"
            );
          return true;
        });

  return (
    <section id="projects" className="relative c-space section-spacing overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
            <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
            Featured Work
          </div>
          <h2 className="text-heading">Featured Projects</h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-xl">
            Explore recent enterprise SaaS platforms, AI systems, and full-stack web applications.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-royal to-lavender text-white shadow-lg shadow-lavender/20 scale-105"
                  : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Curved Infinite Carousel */}
      <CurvedProjectsCarousel projects={filteredProjects} />
    </section>
  );
};

export default Projects;
