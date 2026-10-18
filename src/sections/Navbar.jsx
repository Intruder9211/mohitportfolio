import { useState } from "react";
import { motion } from "motion/react";
import Magnetic from "../components/Magnetic";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

function Navigation({ onClick }) {
  const location = useLocation();

  return (
    <ul className="nav-ul items-center">
      {NAV_ITEMS.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <li key={item.path} className="nav-li">
            <Magnetic strength={0.25}>
              <Link
                to={item.path}
                onClick={onClick}
                className={`nav-link relative py-1 px-3 rounded-full transition-all ${
                  isActive
                    ? "text-white font-semibold bg-lavender/20 border border-lavender/40 shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </Magnetic>
          </li>
        );
      })}
      <li className="nav-li sm:ml-2">
        <Magnetic strength={0.35}>
          <a
            href="https://github.com/Intruder9211"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GITHUB ↗"
            onClick={onClick}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-royal to-lavender hover:opacity-90 shadow-sm"
          >
            <img src="/assets/logos/github.svg" alt="GitHub" className="w-3.5 h-3.5" />
            GitHub
          </a>
        </Magnetic>
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full backdrop-blur-xl bg-primary/70 border-b border-white/5 transition-all">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3.5 sm:py-3">
          <Magnetic strength={0.25}>
            <Link
              to="/"
              data-cursor="HOME"
              className="flex items-center gap-2 text-xl font-bold tracking-wider transition-colors text-white hover:text-lavender"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-royal to-lavender flex items-center justify-center text-sm font-black text-white shadow-md">
                MS
              </span>
              <span className="hidden sm:inline-block text-sm font-semibold tracking-normal text-neutral-200">
                Mohit Singh
              </span>
            </Link>
          </Magnetic>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex p-1 cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
            aria-label="Toggle navigation"
          >
            <img
              src={isOpen ? "assets/close.svg" : "assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>

          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>

      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden bg-primary/95 border-b border-white/10"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="py-4">
            <Navigation onClick={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
