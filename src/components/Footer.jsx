import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 hairline-t bg-[#F8F7F3]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="font-display font-extrabold italic text-xl tracking-tighter text-[#171717] hover:text-[#E66A42] transition-colors"
          >
            MS
          </Link>
          <span className="text-xs text-[#77746E]">
            Mohit Singh &copy; 2026. All rights reserved.
          </span>
        </div>

        {/* Center */}
        <nav className="flex items-center gap-6 text-xs text-[#77746E]">
          <Link to="/" className="hover:text-[#171717] transition-colors">
            Home
          </Link>
          <Link to="/about" className="hover:text-[#171717] transition-colors">
            About
          </Link>
          <Link to="/work" className="hover:text-[#171717] transition-colors">
            Work
          </Link>
          <Link to="/experience" className="hover:text-[#171717] transition-colors">
            Experience
          </Link>
          <Link to="/contact" className="hover:text-[#171717] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/mohit-singhintruder9211/"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-[#171717] hover:text-[#E66A42] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Intruder9211"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-[#171717] hover:text-[#E66A42] transition-colors"
          >
            GitHub
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-8 h-8 rounded-full border border-[#E8E5DF] bg-white hover:bg-[#E66A42] hover:border-[#E66A42] hover:text-white flex items-center justify-center text-[#171717] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
