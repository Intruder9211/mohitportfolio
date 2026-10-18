import React, { useState } from "react";
import { myProjects } from "../constants";
import ProjectDetails from "../components/ProjectDetails";
import CurvedProjectsCarousel from "../components/CurvedProjectsCarousel";
import { AnimatePresence } from "motion/react";

const ALL_CATEGORIES = ["All", "AI & ML", "SaaS & Web", "Dashboard & Analytics", "Productivity & Tools", "FinTech & Utility", "E-Commerce", "Startup & Community"];

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "carousel"

  const filteredProjects =
    activeCategory === "All"
      ? myProjects
      : myProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-28 pb-20 c-space min-h-screen">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-lavender">
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Portfolio Portfolio
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
          Things I've Built.
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          A showcase of full-stack web applications, AI modules, interactive SaaS dashboards, and modern developer utilities.
        </p>

        {/* View mode toggle */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setViewMode("grid")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-lavender text-white shadow-md shadow-lavender/30"
                : "bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            Grid Layout ▦
          </button>
          <button
            onClick={() => setViewMode("carousel")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "carousel"
                ? "bg-lavender text-white shadow-md shadow-lavender/30"
                : "bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            3D Cylinder Orbit ⟲
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-5xl mx-auto">
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-gradient-to-r from-royal to-lavender text-white shadow-lg shadow-lavender/25 scale-105"
                : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 border border-white/5"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Content depending on view mode */}
      {viewMode === "carousel" ? (
        <div className="max-w-7xl mx-auto">
          <CurvedProjectsCarousel projects={filteredProjects} />
        </div>
      ) : (
        /* Full Grid Layout with high quality cards (Reference Style) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#101436]/90 via-[#0a0d24]/95 to-primary p-4 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-lavender hover:shadow-[0_0_35px_rgba(122,87,219,0.35)] flex flex-col justify-between"
            >
              <div>
                {/* Image Preview with Hover Reveal Button */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-midnight mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-80" />
                  
                  {project.category && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-midnight/90 border border-white/15 text-[10px] font-semibold text-lavender uppercase tracking-wider backdrop-blur-md">
                      {project.category}
                    </span>
                  )}

                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-lavender text-xs font-bold text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                    Inspect ↗
                  </span>
                </div>

                {/* Details */}
                <h3 className="text-xl font-bold text-white group-hover:text-lavender transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-300 line-clamp-3 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-white/10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[11px] text-neutral-300 font-mono"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-neutral-300 hover:text-white hover:border-lavender flex items-center gap-1.5 transition-colors"
                      >
                        Code ↗
                      </a>
                    )}
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-neutral-300 hover:text-white hover:border-lavender flex items-center gap-1.5 transition-colors"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    className="text-xs font-semibold text-lavender flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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

export default ProjectsPage;
