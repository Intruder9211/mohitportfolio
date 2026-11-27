import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowDown } from 'lucide-react';
import MetallicSculpture from './MetallicSculpture';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 z-10">
            {/* Small introduction label */}
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E5DF] mb-7">
              <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
              <span className="text-xs font-medium text-[#171717] tracking-wide">
                Hi, I&apos;m Mohit Singh
              </span>
            </div>

            {/* Large editorial headline */}
            <h1 className="hero-stagger font-display font-bold text-[2.75rem] sm:text-[3.5rem] lg:text-[4.15rem] leading-[1.06] tracking-[-0.035em] text-[#171717] mb-5">
              Building Digital
              <br />
              Experiences That
              <br />
              <span className="text-[#E66A42]">Move People.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-stagger text-sm sm:text-base font-medium text-[#171717] mb-3">
              Creative Developer &amp; Full-Stack Web Developer
            </p>

            {/* Short introduction */}
            <p className="hero-stagger text-sm sm:text-[15px] leading-relaxed text-[#77746E] max-w-[490px] mb-8">
              I&apos;m Mohit Singh, a Full-Stack Web Developer specializing in
              React.js, Next.js, WordPress, Shopify and modern web technologies.
            </p>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5">
              <MagneticButton
                href="#work"
                className="inline-flex items-center gap-2.5 bg-[#171717] hover:bg-[#E66A42] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex items-center gap-2 bg-white hover:border-[#E66A42] hover:text-[#E66A42] text-[#171717] border border-[#E8E5DF] text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Oversized 3D Metallic Sculpture */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <MetallicSculpture />

            {/* Floating Information Element */}
            <a
              href="#work"
              className="hero-stagger absolute bottom-6 right-4 sm:right-10 bg-white/95 backdrop-blur-sm border border-[#E8E5DF] rounded-2xl px-5 py-4 shadow-[0_12px_32px_rgba(23,23,23,0.06)] flex items-center gap-5 group hover:border-[#E66A42] transition-colors"
            >
              <div>
                <div className="font-display font-bold text-2xl text-[#171717] leading-none mb-1">
                  20+
                </div>
                <div className="text-xs text-[#77746E]">
                  Production Websites
                </div>
              </div>
              <div className="w-8 h-8 rounded-full border border-[#E8E5DF] flex items-center justify-center group-hover:bg-[#E66A42] group-hover:border-[#E66A42] group-hover:text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Right-edge Scroll Down indicator */}
      <a
        href="#about"
        className="hidden xl:flex flex-col items-center gap-2 absolute right-6 bottom-10 text-[#77746E] hover:text-[#E66A42] transition-colors"
        aria-label="Scroll Down"
      >
        <span
          className="text-[11px] tracking-widest uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll Down
        </span>
        <span className="w-7 h-7 rounded-full border border-[#E8E5DF] flex items-center justify-center">
          <ArrowDown className="w-3.5 h-3.5" />
        </span>
      </a>
    </section>
  );
}
