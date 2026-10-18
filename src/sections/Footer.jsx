import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-white/5 pt-12 pb-10 c-space text-neutral-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8">
        <div>
          <Link to="/" className="text-xl font-bold text-white tracking-wide flex items-center gap-2 mb-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-royal to-lavender flex items-center justify-center text-xs font-black text-white">
              MS
            </span>
            Mohit Singh
          </Link>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-sm">
            Crafting secure, modern, and intuitive web experiences through thoughtful engineering.
          </p>
        </div>

        {/* Navigation links */}
        <div className="flex flex-wrap gap-6 text-xs sm:text-sm font-medium">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/experience" className="hover:text-white transition-colors">Experience</Link>
          <Link to="/projects" className="hover:text-white transition-colors">Projects</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        {/* Social channels */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Intruder9211"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-lavender transition-all"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mohit-singhintruder9211/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-lavender transition-all"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs">
        <p>© {new Date().getFullYear()} Mohit Singh. All rights reserved.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
};

export default Footer;
