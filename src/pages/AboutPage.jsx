import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap } from 'lucide-react';
import TechStack from '../components/TechStack';
import MagneticButton from '../components/MagneticButton';

const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    bgImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'JavaScript', color: '#EAB308' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'HTML5', color: '#E34F26' },
      { name: 'CSS3', color: '#1572B6' },
    ],
  },
  {
    title: 'Frontend Development',
    bgImage:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'React.js', color: '#61DAFB' },
      { name: 'Next.js', color: '#171717' },
      { name: 'Tailwind CSS', color: '#38BDF8' },
      { name: 'Responsive Web Design', color: '#E66A42' },
    ],
  },
  {
    title: 'CMS & E-commerce',
    bgImage:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'WordPress', color: '#21759B' },
      { name: 'Shopify', color: '#96BF48' },
      { name: 'Wix', color: '#171717' },
      { name: 'WooCommerce', color: '#7F54B3' },
      { name: 'Shopify Headless Commerce', color: '#96BF48' },
      { name: 'Elementor', color: '#92003B' },
    ],
  },
  {
    title: 'Backend & Database',
    bgImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'REST APIs', color: '#E66A42' },
      { name: 'PostgreSQL', color: '#336791' },
      { name: 'MySQL', color: '#4479A1' },
      { name: 'Supabase', color: '#3ECF8E' },
      { name: 'Prisma', color: '#171717' },
      { name: 'SQLite', color: '#003B57' },
      { name: 'Database Management', color: '#77746E' },
    ],
  },
  {
    title: 'Development Tools & Platforms',
    bgImage:
      'https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'Git', color: '#F05032' },
      { name: 'GitHub', color: '#171717' },
      { name: 'Hostinger', color: '#673DE6' },
      { name: 'Zoho', color: '#E42527' },
      { name: 'Vercel', color: '#171717' },
      { name: 'npm', color: '#CB3837' },
      { name: 'WordPress Plugin Configuration', color: '#21759B' },
    ],
  },
  {
    title: 'Technical Expertise',
    bgImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=75',
    items: [
      { name: 'Full-Stack Web Development', color: '#E66A42' },
      { name: 'CMS Customization', color: '#21759B' },
      { name: 'API Integration', color: '#E66A42' },
      { name: 'SEO Implementation', color: '#16A34A' },
      { name: 'Performance Optimization', color: '#EAB308' },
      { name: 'Website Maintenance', color: '#77746E' },
    ],
  },
];

export default function AboutPage() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: nx * 14,
      rotateX: -ny * 14,
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="pt-28 pb-16 bg-[#F8F7F3]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 hairline-b">
          <div className="lg:col-span-5" style={{ perspective: 1000 }}>
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.5 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative rounded-2xl overflow-hidden bg-white border border-[#E8E5DF] aspect-[4/3.6] shadow-[0_18px_45px_rgba(23,23,23,0.08)] cursor-pointer"
            >
              <img
                src="/assets/portrait.jpg"
                alt="Mohit Singh"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#E66A42]/70 rounded-tl-md pointer-events-none" />
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                About Mohit Singh
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.03em] text-[#171717] mb-6">
              I don&apos;t just build websites, I craft{' '}
              <span className="text-[#E66A42]">digital experiences.</span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#77746E] mb-8">
              Web Developer experienced in building, developing, and maintaining
              responsive websites and web applications using WordPress, Shopify,
              React.js, Next.js, and modern web technologies. Skilled in CMS
              development, headless e-commerce architecture, frontend
              engineering, REST API integration, database management, and
              website optimization. Independently delivers end-to-end client
              projects and maintains 20+ production websites, with a focus on
              scalable application architecture and high-performance digital
              experiences.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <Link to="/work">
                <MagneticButton className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#E66A42] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300">
                  <span>View Selected Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
              <Link to="/contact">
                <MagneticButton className="inline-flex items-center gap-2 bg-white hover:border-[#E66A42] hover:text-[#E66A42] text-[#171717] border border-[#E8E5DF] text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300">
                  <span>Get In Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            </div>
          </div>
        </div>

        {/* Technical Skills Matrix */}
        <div className="py-16 hairline-b">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-4 h-[1.5px] bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                Capabilities
              </span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#171717]">
              Technical Skills
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            onMouseLeave={() => setHoveredSkill(null)}
          >
            {SKILL_GROUPS.map((group, idx) => {
              const isHovered = hoveredSkill === idx;
              const isDimmed = hoveredSkill !== null && hoveredSkill !== idx;

              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  onMouseEnter={() => setHoveredSkill(idx)}
                  style={{
                    filter: isDimmed ? 'blur(2px)' : 'blur(0px)',
                  }}
                  animate={{
                    scale: isHovered ? 1.04 : isDimmed ? 0.98 : 1,
                    opacity: isDimmed ? 0.55 : 1,
                  }}
                  className={`relative rounded-xl bg-white border overflow-hidden p-6 cursor-pointer transition-[filter,border-color,box-shadow] duration-300 ${
                    isHovered
                      ? 'z-10 border-[#E66A42] shadow-[0_20px_40px_rgba(23,23,23,0.16)]'
                      : 'z-0 border-[#E8E5DF]'
                  }`}
                >
                  {/* Background image + strong scrim for 100% readability on hover */}
                  <div
                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ backgroundImage: `url(${group.bgImage})` }}
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute inset-0 bg-[#171717]/85 backdrop-blur-[1px] transition-opacity duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <h3
                      className={`font-display font-semibold text-base mb-4 transition-colors duration-300 ${
                        isHovered ? 'text-white' : 'text-[#171717]'
                      }`}
                    >
                      {group.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors duration-300 ${
                            isHovered
                              ? 'bg-white/10 text-white border-white/20'
                              : 'bg-[#F8F7F3] text-[#171717] border-[#E8E5DF]'
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{item.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="py-14">
          <div className="bg-white border border-[#E8E5DF] rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#F8F7F3] border border-[#E8E5DF] flex items-center justify-center text-[#E66A42] shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-widest text-[#77746E] mb-1">
                  Education
                </div>
                <h3 className="font-display font-bold text-xl text-[#171717]">
                  R.D. Engineering College (RDEC)
                </h3>
                <p className="text-sm text-[#77746E] mt-1">
                  Bachelor of Technology &ndash; Computer Science and Engineering
                </p>
              </div>
            </div>
            <div className="sm:text-right">
              <div className="text-sm font-semibold text-[#171717]">July 2025</div>
              <div className="text-xs text-[#77746E] mt-0.5">GPA: 7.38</div>
            </div>
          </div>
        </div>
      </div>

      <TechStack />
    </div>
  );
}
