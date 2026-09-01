import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  title,
  category,
  description,
  subDescription,
  href,
  github,
  image,
  tags,
  setPreview,
}) => {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <>
      <div
        className="group relative flex flex-col justify-between py-8 transition-all md:flex-row md:items-center cursor-pointer"
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
        onClick={() => setIsHidden(true)}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-lavender">
              {title}
            </h3>
            {category && (
              <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-white/5 border border-white/10 text-neutral-400">
                {category}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-sand">
            {tags.map((tag) => (
              <span
                key={tag.id}
                className="px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/5"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsHidden(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white transition-all rounded-full bg-white/5 border border-white/10 group-hover:bg-lavender group-hover:border-lavender hover-animation"
          >
            <span>Details</span>
            <img
              src="/assets/arrow-right.svg"
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              alt="arrow"
            />
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-transparent via-neutral-800 to-transparent h-[1px] w-full" />

      {isHidden && (
        <ProjectDetails
          title={title}
          category={category}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          github={github}
          closeModal={() => setIsHidden(false)}
        />
      )}
    </>
  );
};

export default Project;
