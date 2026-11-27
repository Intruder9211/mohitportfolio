import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const EXPERIENCE = [
  {
    index: '01',
    period: 'December 2025 – Present',
    role: 'Web Developer',
    company: 'Probey Services',
    current: true,
    stack: ['WordPress', 'Shopify', 'Headless Commerce', 'React.js', 'Wix'],
    bullets: [
      'Independently develop complete client websites using WordPress, Shopify, Wix, and modern frontend technologies, managing delivery from initial development through deployment and ongoing support.',
      'Build and customize responsive WordPress websites, including pages, layouts, themes, plugins, and CMS functionality; develop Shopify e-commerce solutions, including headless commerce with a React.js frontend and Shopify backend.',
      'Maintain 20+ additional client websites through troubleshooting, redesigns, content and CMS updates, page development, technical debugging, SEO implementation, performance optimization, and production support.',
    ],
  },
  {
    index: '02',
    period: 'July 2025 – November 2025',
    role: 'WordPress Developer',
    company: 'Anubhav Solutions Pvt. Ltd.',
    current: false,
    stack: ['WordPress', 'Elementor', 'Theme Customization', 'SEO', 'Maintenance'],
    bullets: [
      'Developed and customized WordPress websites according to client requirements, implementing responsive page layouts, theme modifications, plugin configurations, and CMS functionality.',
      'Troubleshot website issues and improved existing website performance and usability; supported website updates, debugging, and ongoing maintenance.',
      'Collaborated with team members to deliver website development projects within project timelines.',
    ],
  },
];

const METRICS = [
  { value: '20+', label: 'Production Websites Maintained' },
  { value: '14+', label: 'End-to-End Client Launches' },
  { value: '100%', label: 'Independent Delivery' },
];

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-20 bg-[#F8F7F3]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Editorial Header + Impact Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 mb-12 hairline-b">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                Experience
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.03em] text-[#171717] mb-4">
              My Professional <span className="text-[#E66A42]">Journey.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#77746E] leading-relaxed max-w-xl">
              Delivering end-to-end client websites, headless e-commerce
              architectures, and maintaining 20+ production websites with a
              focus on performance and clean engineering.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="bg-white border border-[#E8E5DF] rounded-xl p-4"
              >
                <div className="font-display font-bold text-2xl sm:text-3xl text-[#171717]">
                  {m.value}
                </div>
                <div className="text-[11px] leading-snug text-[#77746E] mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Column Editorial Experience Showcase */}
        <div className="space-y-6 mb-16">
          {EXPERIENCE.map((item) => (
            <div
              key={item.company}
              className="bg-white border border-[#E8E5DF] hover:border-[#B9B5AA] rounded-2xl p-7 sm:p-10 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Index, Period, Role, Company, Stack */}
                <div className="lg:col-span-4 lg:border-r lg:border-[#E8E5DF] lg:pr-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display font-bold text-xs tracking-widest text-[#B9B5AA]">
                      {item.index}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full border ${
                        item.current
                          ? 'bg-[#E66A42]/10 text-[#E66A42] border-[#E66A42]/30'
                          : 'bg-[#F8F7F3] text-[#77746E] border-[#E8E5DF]'
                      }`}
                    >
                      {item.current && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E66A42]" />
                      )}
                      {item.period}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-2xl text-[#171717]">
                    {item.role}
                  </h2>
                  <p className="text-sm font-medium text-[#E66A42] mt-1 mb-5">
                    {item.company}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium text-[#77746E] bg-[#F8F7F3] border border-[#E8E5DF] px-2.5 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Responsibilities */}
                <div className="lg:col-span-8 flex flex-col justify-center">
                  <div className="text-xs font-medium uppercase tracking-widest text-[#B9B5AA] mb-4">
                    Key Responsibilities &amp; Impact
                  </div>
                  <ul className="space-y-4">
                    {item.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3.5 text-sm text-[#77746E] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E66A42] mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-[#171717] text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl">
              Have an Idea? Let&apos;s Make It Real.
            </h3>
            <p className="text-sm text-[#B9B5AA] mt-1">
              Available for freelance projects, full-stack builds, and
              WordPress/Shopify development.
            </p>
          </div>
          <Link to="/contact">
            <MagneticButton className="inline-flex items-center gap-2 bg-white hover:bg-[#E66A42] text-[#171717] hover:text-white text-sm font-medium px-6 py-3 rounded-full transition-colors duration-300 shrink-0">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
