import { useState } from 'react';
import { motion } from 'framer-motion';

const TECHNOLOGIES = [
  {
    name: 'React.js',
    role: 'Frontend UI',
    color: '#61DAFB',
    pos: { left: '8%', top: '34%' },
    stem: 72,
    delay: 0,
    duration: 3.6,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    role: 'Full-Stack SSR',
    color: '#171717',
    pos: { left: '18%', top: '16%' },
    stem: 96,
    delay: 0.4,
    duration: 4.0,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c2.25 0 4.325-.744 5.995-2.001L9.4 8.5v7.5H8V7h1.6l7.717 10.335A9.956 9.956 0 0 0 22 12c0-5.523-4.477-10-10-10zm3.5 11.2-1.4-1.87V7h1.4v6.2z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    role: 'Type Safety',
    color: '#3178C6',
    pos: { left: '27%', top: '42%' },
    stem: 64,
    delay: 0.8,
    duration: 3.4,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M3 3h18v18H3V3zm8.2 9.1H9.4V18H7.8v-5.9H6v-1.4h5.2v1.4zm2.4 4.5c.4.6 1 1 1.9 1 .9 0 1.5-.4 1.5-1.1 0-.7-.4-1-1.3-1.4l-.5-.2c-.9-.4-1.4-.8-1.4-1.7 0-1 .8-1.7 2-1.7 1 0 1.7.4 2.1 1.1l-1.1.7c-.2-.4-.6-.6-1-.6-.5 0-.8.3-.8.6 0 .4.3.6 1 .9l.5.2c1.1.5 1.6 1 1.6 2 0 1.2-.9 1.9-2.3 1.9-1.3 0-2.1-.6-2.5-1.4l1.3-.9z" />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    role: 'CMS & Themes',
    color: '#21759B',
    pos: { left: '38%', top: '20%' },
    stem: 88,
    delay: 0.2,
    duration: 3.8,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-8.5 10c0-1.24.27-2.42.75-3.48l4.14 11.34A8.51 8.51 0 0 1 3.5 12zm8.5 8.5c-.83 0-1.64-.12-2.4-.34l2.55-7.41 2.61 7.16c.02.04.04.08.06.11-.88.31-1.83.48-2.82.48zm1.16-12.48c.51-.03.97-.08.97-.08.46-.05.4-.73-.06-.7 0 0-1.37.11-2.25.11-.83 0-2.22-.11-2.22-.11-.46-.03-.52.67-.06.7 0 0 .43.05.89.08l1.32 3.62-1.86 5.57-3.09-9.19c.51-.03.97-.08.97-.08.46-.05.4-.73-.06-.7 0 0-1.37.11-2.25.11-.16 0-.34 0-.54-.01A8.49 8.49 0 0 1 12 3.5c2.21 0 4.22.84 5.73 2.22-.04 0-.07-.01-.11-.01-.83 0-1.42.72-1.42 1.5 0 .7.4 1.29.83 1.99.32.56.7 1.28.7 2.32 0 .72-.28 1.56-.64 2.73l-.84 2.8-3.09-9.03zm4.86 10.67 2.57-7.44c.48-1.2.64-2.16.64-3.01 0-.31-.02-.6-.06-.87A8.48 8.48 0 0 1 20.5 12c0 3.04-1.6 5.71-4 7.21l1.52-4.52z" />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    role: 'E-commerce & Headless',
    color: '#96BF48',
    pos: { left: '49%', top: '44%' },
    stem: 68,
    delay: 0.6,
    duration: 3.5,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M18.6 6.2c-.1-.5-.5-.8-1-.8h-1.3c-.2-1.5-1.4-2.6-2.9-2.6-.9 0-1.7.4-2.2 1-.3-.1-.7-.2-1-.2-1.4 0-2.6 1.1-2.8 2.5H6c-.5 0-.9.3-1 .8L3.2 18.6c-.1.7.4 1.4 1.1 1.4h15.4c.7 0 1.2-.7 1.1-1.4L18.6 6.2zm-5.2-2c.8 0 1.5.6 1.6 1.4h-3.2c.1-.8.8-1.4 1.6-1.4zm-3.2.8c.2 0 .4.1.6.2-.2.3-.3.7-.4 1.1H8.7c.2-.8.8-1.3 1.5-1.3zm3.6 10.7c-.4.5-1 .8-1.8.8-.8 0-1.5-.3-2-.7l.4-1.2c.4.3 1 .6 1.5.6.4 0 .7-.2.7-.5s-.2-.5-.8-.7c-.9-.4-1.5-.9-1.5-1.8 0-1 .8-1.8 2-1.8.7 0 1.3.2 1.7.5l-.4 1.1c-.3-.2-.8-.4-1.3-.4-.4 0-.6.2-.6.4 0 .3.3.4.9.7.9.4 1.4.9 1.4 1.8 0 .5-.2 1-.5 1.4z" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    role: 'Utility Styling',
    color: '#38BDF8',
    pos: { left: '60%', top: '14%' },
    stem: 102,
    delay: 1.0,
    duration: 4.1,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.51 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.49 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.51 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.49 12 7 12z" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    role: 'Core Web',
    color: '#EAB308',
    pos: { left: '70%', top: '38%' },
    stem: 70,
    delay: 0.3,
    duration: 3.7,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M3 3h18v18H3V3zm11.2 14.2c.4.7 1 1.2 2 1.2 1 0 1.7-.5 1.7-1.4 0-.9-.5-1.3-1.5-1.7l-.5-.2c-.9-.4-1.3-.7-1.3-1.3 0-.5.4-.9 1-.9.6 0 1 .3 1.2.8l1.2-.8c-.4-.8-1.2-1.3-2.4-1.3-1.4 0-2.4.9-2.4 2.1 0 1.2.7 1.8 1.9 2.3l.5.2c.8.3 1.1.6 1.1 1.1 0 .5-.4.8-1 .8-.7 0-1.1-.4-1.4-1l-1.1.8zM7.6 16.5c.3.7.9 1.3 2 1.3 1.2 0 2-.7 2-2.1V10h-1.6v5.6c0 .7-.3 1-.9 1-.5 0-.8-.3-1-.8l-.5.7z" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    role: 'Relational DB',
    color: '#336791',
    pos: { left: '79%', top: '18%' },
    stem: 92,
    delay: 0.7,
    duration: 3.9,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    role: 'Database',
    color: '#4479A1',
    pos: { left: '88%', top: '42%' },
    stem: 66,
    delay: 0.5,
    duration: 3.5,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 17V7l4 5 4-5v10" />
        <path d="M16 7v10" />
        <path d="M16 12h4" />
        <path d="M20 7v10" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    role: 'Version Control',
    color: '#171717',
    pos: { left: '94%', top: '22%' },
    stem: 86,
    delay: 0.9,
    duration: 4.2,
    svg: (
      <svg viewBox="0 0 24 24" className="w-11 h-11" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

export default function TechStack() {
  const [activeTech, setActiveTech] = useState('Shopify');

  return (
    <section className="py-16 md:py-20 hairline-t bg-[#F8F7F3] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-4 h-[1.5px] bg-[#E66A42]" />
            <span className="text-xs font-medium uppercase tracking-widest text-[#E66A42]">
              Supported Stacks &amp; Frameworks
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#171717]">
            Technologies I Work With
          </h2>
        </div>

        {/* Desktop: Interactive Floating Pins on Perspective Grid */}
        <div className="hidden md:block relative h-[320px] w-full">
          {/* Subtle Perspective Grid Floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-[150px] pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, #E8E5DF 1px, transparent 1px), linear-gradient(to bottom, #E8E5DF 1px, transparent 1px)',
              backgroundSize: '42px 28px',
              transform: 'perspective(500px) rotateX(58deg)',
              transformOrigin: 'bottom center',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
            }}
            aria-hidden="true"
          />

          {TECHNOLOGIES.map((tech) => {
            const isActive = activeTech === tech.name;
            return (
              <div
                key={tech.name}
                style={{ left: tech.pos.left, top: tech.pos.top }}
                className="absolute -translate-x-1/2 flex flex-col items-center z-10"
                onMouseEnter={() => setActiveTech(tech.name)}
              >
                {/* Floating Card + Tooltip */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: tech.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: tech.delay,
                  }}
                  className="relative flex flex-col items-center cursor-pointer"
                >
                  {isActive && (
                    <div className="absolute -top-11 whitespace-nowrap bg-[#171717] text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg z-20">
                      <span className="font-semibold">{tech.name}</span>{' '}
                      <span className="text-[#B9B5AA]">({tech.role})</span>
                    </div>
                  )}

                  <div
                    style={{ color: tech.color }}
                    className={`w-14 h-14 flex items-center justify-center transition-transform duration-300 ${
                      isActive ? 'scale-125' : 'hover:scale-110'
                    }`}
                  >
                    {tech.svg}
                  </div>
                </motion.div>

                {/* Vertical Gradient Stem */}
                <div
                  style={{
                    height: `${tech.stem}px`,
                    background: isActive
                      ? 'linear-gradient(to bottom, #E66A42, rgba(230, 106, 66, 0.12))'
                      : 'linear-gradient(to bottom, #B9B5AA, rgba(185, 181, 170, 0.08))',
                  }}
                  className="w-[1.5px] transition-all duration-300"
                />

                {/* Anchor Dot */}
                <span
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    isActive ? 'bg-[#E66A42]' : 'bg-[#B9B5AA]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile: Clean Floating Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 md:hidden">
          {TECHNOLOGIES.map((tech) => (
            <motion.div
              key={tech.name}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: tech.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tech.delay,
              }}
              className="p-4 flex flex-col items-center justify-center gap-2"
            >
              <div style={{ color: tech.color }}>{tech.svg}</div>
              <span className="text-xs font-medium text-[#171717]">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
