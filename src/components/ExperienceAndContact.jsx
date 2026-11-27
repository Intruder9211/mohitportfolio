import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    period: 'December 2025 – Present',
    role: 'Web Developer',
    company: 'Probey Services',
    summary:
      'Developing and maintaining modern production websites using WordPress, Shopify, and React.js.',
    current: true,
  },
  {
    period: 'July 2025 – November 2025',
    role: 'WordPress Developer',
    company: 'Anubhav Solutions Pvt. Ltd.',
    summary:
      'Customizing WordPress themes, building responsive client interfaces, and improving Core Web Vitals.',
    current: false,
  },
];

export default function ExperienceAndContact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-16 md:py-20 hairline-t bg-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left: Experience Timeline */}
          <div className="lg:col-span-7 exp-reveal flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-4 h-[1.5px] bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                Experience
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#171717] mb-8">
              My Professional Journey
            </h2>

            <div className="space-y-6 relative pl-6 border-l border-[#E8E5DF]">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.company}
                  className="relative grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start"
                >
                  {/* Minimal timeline indicator */}
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#F8F7F3] ${
                      item.current ? 'bg-[#E66A42]' : 'bg-[#B9B5AA]'
                    }`}
                  />

                  <div className="sm:col-span-5">
                    <div className="text-xs font-medium text-[#77746E] mb-1">
                      {item.period}
                    </div>
                    <div className="font-display font-semibold text-base text-[#171717]">
                      {item.role}
                    </div>
                    <div className="text-xs text-[#77746E]">{item.company}</div>
                  </div>

                  <p className="sm:col-span-7 text-xs sm:text-sm leading-relaxed text-[#77746E]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dark Charcoal Contact Banner */}
          <div
            id="contact"
            className="lg:col-span-5 exp-reveal relative rounded-2xl bg-[#171717] text-white p-8 sm:p-10 overflow-hidden flex flex-col justify-between min-h-[250px]"
          >
            {/* Warm Silver 3D-style Abstract Architectural Artwork */}
            <svg
              className="absolute -right-10 -bottom-10 w-64 h-64 opacity-25 pointer-events-none"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8F7F3" />
                  <stop offset="50%" stopColor="#B9B5AA" />
                  <stop offset="100%" stopColor="#2A2927" />
                </linearGradient>
              </defs>
              <circle cx="110" cy="110" r="78" stroke="url(#silverGrad)" strokeWidth="22" />
              <circle cx="135" cy="85" r="52" stroke="url(#silverGrad)" strokeWidth="10" />
            </svg>

            <div className="relative z-10">
              <span className="inline-block text-xs font-medium uppercase tracking-widest text-[#B9B5AA] mb-3">
                Let&apos;s Create Something
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-[1.15] tracking-[-0.03em] text-white max-w-[300px]">
                Have an Idea?
                <br />
                Let&apos;s Make It Real.
              </h3>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between">
              <MagneticButton
                href="mailto:singhmohit101103@gmail.com"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-[#E66A42] text-[#171717] hover:text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
