import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F7F3]/90 backdrop-blur-md border-b border-[#E8E5DF]'
          : 'bg-[#F8F7F3]/75 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Left Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <span className="font-display font-extrabold italic text-2xl tracking-tighter text-[#171717] group-hover:text-[#E66A42] transition-colors">
            MS
          </span>
          <span className="text-sm font-medium text-[#171717] hidden sm:inline">
            Mohit Singh
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-sm transition-colors py-1 ${
                  isActive
                    ? 'text-[#171717] font-medium'
                    : 'text-[#77746E] hover:text-[#171717]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E66A42] rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="flex items-center gap-2.5">
          <a
            href="/Mohit_Singh_CV.pdf"
            download="Mohit_Singh_CV.pdf"
            className="inline-flex items-center gap-1.5 bg-white hover:border-[#E66A42] hover:text-[#E66A42] text-[#171717] border border-[#E8E5DF] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors duration-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          <Link to="/contact">
            <MagneticButton className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#E66A42] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-300 cursor-pointer">
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </Link>
        </div>
      </div>
    </header>
  );
}
