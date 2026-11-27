import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const PERSONAL_PROJECTS = [
  {
    title: 'ClownBros',
    category: 'Agency Platform',
    description:
      'Responsive agency platform with animated service pages, interactive 3D sections, and automated project-enquiry workflow.',
    tech: ['Next.js', 'React.js', 'Three.js', 'Tailwind CSS'],
    image: '/assets/project-clownbros.jpg',
    links: [
      { label: 'Live', href: 'https://clownbros.vercel.app' },
      { label: 'Dashboard', href: 'https://clownbros-dashboard.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Intruder9211/clownbros' },
    ],
  },
  {
    title: 'ClownMart',
    category: 'E-commerce Store',
    description:
      'Responsive e-commerce interface with reusable components for desktop and mobile.',
    tech: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
    image: '/assets/project-clownmart.jpg',
    links: [
      { label: 'Live', href: 'https://theclownmart.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Intruder9211/clownmart' },
    ],
  },
  {
    title: 'ClownFounder',
    category: 'Business Platform',
    description:
      'Business operations platform with executive workflow modules, founder-approval flows, database-backed operations, and dashboards.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'REST APIs'],
    image: '/assets/project-clownfounder.jpg',
    links: [
      { label: 'Live', href: 'https://clown-founder.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Intruder9211/theclownfounder' },
    ],
  },
  {
    title: 'MoneyViora',
    category: 'Finance Platform',
    description:
      'Modern personal finance and wealth management web platform with clean editorial UI and responsive data views.',
    tech: ['Next.js', 'React.js', 'Tailwind CSS', 'Vercel'],
    image: '/assets/project-moneyviora.jpg',
    links: [{ label: 'Live website', href: 'https://moneyviora.vercel.app' }],
  },
  {
    title: 'ClownEaser',
    category: 'Creative Platform',
    description:
      'Minimalist creative productivity platform designed for fast, distraction-free workflows.',
    tech: ['Next.js', 'TypeScript', 'SQLite', 'Tailwind CSS'],
    image: '/assets/project-clowneaser.jpg',
    links: [{ label: 'Live website', href: 'https://clowneaser.vercel.app' }],
  },
];

const CLIENT_WEBSITES = [
  {
    name: 'Raining Berries',
    url: 'https://rainingberries.com/',
    image: '/assets/clients/raining-berries.jpg',
  },
  {
    name: 'Movers Richmond Hill',
    url: 'https://moversrichmondhill.ca/',
    image: '/assets/clients/movers-richmond-hill.jpg',
  },
  {
    name: 'Movers Vaughan',
    url: 'https://moversvaughan.ca/',
    image: '/assets/clients/movers-vaughan.jpg',
  },
  {
    name: 'Movers North York',
    url: 'https://www.moversnorthyork.ca/',
    image: '/assets/clients/movers-north-york.jpg',
  },
  {
    name: 'Movers Toronto',
    url: 'https://www.moverstoronto.com/',
    image: '/assets/clients/movers-toronto.jpg',
  },
  {
    name: 'Movers Etobicoke',
    url: 'https://moversetobicoke.com/',
    image: '/assets/clients/movers-etobicoke.jpg',
  },
  {
    name: 'Apnautics',
    url: 'https://apnautics.com/',
    image: '/assets/clients/apnautics.jpg',
  },
  {
    name: 'Life Pulse',
    url: 'https://lifepulse.probeyservices.in/',
    image: '/assets/clients/life-pulse.jpg',
  },
  {
    name: 'Amar Infraspace',
    url: 'https://amarinfraspace.in/',
    image: '/assets/clients/amar-infraspace.jpg',
  },
  {
    name: 'Solarestique',
    url: 'https://solarestique.com/',
    image: '/assets/clients/solarestique.jpg',
  },
  {
    name: 'Excelsior',
    url: 'https://excelsior.probeyservices.dev/',
    image: '/assets/clients/excelsior.jpg',
  },
  {
    name: 'Space Artisans Design Studio',
    url: 'https://spaceartisansdesignstudio.in/',
    image: '/assets/clients/space-artisans.jpg',
  },
  {
    name: 'Ricliso',
    url: 'https://ricliso.org/',
    image: '/assets/clients/ricliso.jpg',
  },
  {
    name: 'Aparnaajadhav',
    url: 'https://aparnaajadhav.com/',
    image: '/assets/clients/aparnaajadhav.jpg',
  },
];

export default function WorkPage() {
  const [hoveredClient, setHoveredClient] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleClientMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="pt-28 pb-20 bg-[#F8F7F3]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#E66A42]" />
            <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
              Selected Projects
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.03em] text-[#171717] mb-4">
            Personal &amp; <span className="text-[#E66A42]">Client Work.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#77746E] leading-relaxed">
            Independently developed full-stack applications with Next.js,
            React.js, TypeScript, PostgreSQL, and Prisma, alongside 20+
            production client websites built with WordPress, Shopify, and Wix.
          </p>
        </div>

        {/* Personal Projects */}
        <div className="mb-20">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#171717] mb-6">
            Personal Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERSONAL_PROJECTS.map((project) => (
              <div
                key={project.title}
                className="group bg-white border border-[#E8E5DF] hover:border-[#B9B5AA] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_14px_30px_rgba(23,23,23,0.06)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F1EC] border-b border-[#E8E5DF]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#E66A42] mb-1">
                      {project.category}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#171717] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77746E] leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-medium text-[#77746E] bg-[#F8F7F3] border border-[#E8E5DF] px-2.5 py-1 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#E8E5DF]">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#171717] hover:text-[#E66A42] transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-World Client Projects */}
        <div className="pt-14 hairline-t">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-4 h-[1.5px] bg-[#E66A42]" />
                <span className="text-xs font-medium uppercase tracking-widest text-[#77746E]">
                  Production Websites
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#171717]">
                Real-World Client Projects
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#77746E] max-w-md">
              Independently developed from initial development to deployment,
              plus 20+ additional client websites maintained and enhanced.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
            onMouseMove={handleClientMouseMove}
            onMouseLeave={() => setHoveredClient(null)}
          >
            {CLIENT_WEBSITES.map((site, idx) => (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHoveredClient(site)}
                className="bg-white border border-[#E8E5DF] hover:border-[#E66A42] rounded-xl px-5 py-4 flex items-center justify-between transition-colors group"
              >
                <div>
                  <span className="text-[11px] font-medium text-[#B9B5AA] block mb-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display font-semibold text-sm text-[#171717] group-hover:text-[#E66A42] transition-colors">
                    {site.name}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B9B5AA] group-hover:text-[#E66A42] transition-colors shrink-0" />
              </a>
            ))}
          </div>

          {/* Cursor-following live website hero preview */}
          {hoveredClient && (
            <div
              style={{
                left:
                  typeof window !== 'undefined' &&
                  cursorPos.x > window.innerWidth - 360
                    ? cursorPos.x - 344
                    : cursorPos.x + 24,
                top: Math.max(20, cursorPos.y - 110),
              }}
              className="hidden md:block fixed z-50 pointer-events-none w-[320px] rounded-xl overflow-hidden bg-white border border-[#E8E5DF] shadow-[0_24px_48px_rgba(23,23,23,0.18)]"
            >
              <div className="aspect-[16/10] w-full bg-[#F3F1EC] overflow-hidden">
                <img
                  src={hoveredClient.image}
                  alt={`${hoveredClient.name} live homepage`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-3.5 py-2.5 bg-white border-t border-[#E8E5DF] flex items-center justify-between">
                <span className="font-display font-semibold text-xs text-[#171717]">
                  {hoveredClient.name}
                </span>
                <span className="text-[10px] text-[#E66A42] font-medium">
                  Live Site &rarr;
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
