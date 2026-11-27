import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Code2, ShoppingBag, Gauge, Plug } from 'lucide-react';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const EXPERTISE = [
  { icon: Code2, label: 'Full-Stack Development' },
  { icon: ShoppingBag, label: 'CMS & E-commerce' },
  { icon: Gauge, label: 'Performance Optimization' },
  { icon: Plug, label: 'API Integration' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 hairline-t bg-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Portrait with architectural decorative shapes */}
          <div className="lg:col-span-5 about-reveal relative">
            {/* Subtle architectural frame */}
            <div className="relative rounded-2xl overflow-hidden bg-white border border-[#E8E5DF] aspect-[4/3.4] shadow-[0_14px_40px_rgba(23,23,23,0.05)]">
              <img
                src="/assets/portrait.jpg"
                alt="Mohit Singh — Creative Developer"
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle architectural corner accent */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#E66A42]/70 rounded-tl-md pointer-events-none" />
            </div>

            {/* Architectural geometric accent */}
            <div
              className="hidden sm:block absolute -bottom-4 -left-4 w-20 h-20 rounded-full border border-[#B9B5AA]/60 -z-10"
              aria-hidden="true"
            />
          </div>

          {/* Right: Editorial Copy + 4 Expertise Areas */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 about-reveal">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
                <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                  About Me
                </span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-[2.35rem] leading-[1.12] tracking-[-0.03em] text-[#171717] mb-5">
                I don&apos;t just build websites,
                <br />I craft{' '}
                <span className="text-[#E66A42]">digital experiences.</span>
              </h2>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#77746E] mb-7">
                I&apos;m a passionate Creative Developer with expertise in
                React.js, Next.js, WordPress, Shopify and modern web
                technologies. I focus on performance, clean code and building
                scalable solutions.
              </p>

              <MagneticButton
                href="#work"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#171717] hover:text-white text-[#171717] border border-[#E8E5DF] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-300"
              >
                <span>Know More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>

            {/* 4 Expertise Areas */}
            <div className="md:col-span-5 about-reveal space-y-4 md:border-l md:border-[#E8E5DF] md:pl-7">
              {EXPERTISE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 group py-1"
                  >
                    <div className="w-9 h-9 rounded-full bg-white border border-[#E8E5DF] flex items-center justify-center text-[#171717] group-hover:border-[#E66A42] group-hover:text-[#E66A42] transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-[#171717] group-hover:text-[#E66A42] transition-colors">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
