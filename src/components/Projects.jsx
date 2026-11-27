import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

const PROJECTS = [
  {
    title: 'ClownBros',
    category: 'Agency Platform',
    image: '/assets/project-clownbros.jpg',
    href: '#contact',
  },
  {
    title: 'ClownMart',
    category: 'E-commerce Store',
    image: '/assets/project-clownmart.jpg',
    href: '#contact',
  },
  {
    title: 'ClownFounder',
    category: 'Business Platform',
    image: '/assets/project-clownfounder.jpg',
    href: '#contact',
  },
  {
    title: 'MoneyViora',
    category: 'Finance Platform',
    image: '/assets/project-moneyviora.jpg',
    href: '#contact',
  },
  {
    title: 'ClownEaser',
    category: 'Creative Platform',
    image: '/assets/project-clowneaser.jpg',
    href: '#contact',
  },
];

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section
      id="work"
      className="py-16 md:py-24 hairline-t bg-[#F8F7F3]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                My Work
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#171717]">
              Selected Projects
            </h2>
          </div>

          <Link to="/work">
            <MagneticButton className="inline-flex items-center gap-2 bg-white hover:bg-[#171717] hover:text-white text-[#171717] border border-[#E8E5DF] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-300 self-start sm:self-auto">
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </Link>
        </div>

        {/* 5-Column Horizontal Project Card Arrangement */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {PROJECTS.map((project, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                style={{
                  filter: isDimmed ? 'blur(2px)' : 'blur(0px)',
                }}
                animate={{
                  scale: isHovered ? 1.04 : isDimmed ? 0.98 : 1,
                  opacity: isDimmed ? 0.55 : 1,
                }}
                className={`transition-[filter] duration-300 ${
                  isHovered ? 'z-10' : 'z-0'
                }`}
              >
                <Link
                  to="/work"
                  className={`project-card group bg-white border rounded-xl overflow-hidden flex flex-col transition-all duration-300 ${
                    isHovered
                      ? 'border-[#E66A42] shadow-[0_20px_40px_rgba(23,23,23,0.12)]'
                      : 'border-[#E8E5DF] hover:border-[#B9B5AA]'
                  }`}
                >
              {/* Preview Image */}
              <div className="aspect-[16/11] w-full overflow-hidden bg-[#F3F1EC] border-b border-[#E8E5DF]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Footer */}
              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-semibold text-sm text-[#171717] group-hover:text-[#E66A42] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#77746E] mt-0.5">
                    {project.category}
                  </p>
                </div>

                <span className="w-7 h-7 rounded-full border border-[#E8E5DF] flex items-center justify-center text-[#171717] group-hover:bg-[#E66A42] group-hover:border-[#E66A42] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
