import { useState } from "react";
import { motion } from "motion/react";
import Magnetic from "../components/Magnetic";

function Navigation({ onClick }) {
  return (
    <ul className="nav-ul items-center">
      <li className="nav-li">
        <Magnetic strength={0.25}>
          <a className="nav-link" href="#home" onClick={onClick}>
            Home
          </a>
        </Magnetic>
      </li>
      <li className="nav-li">
        <Magnetic strength={0.25}>
          <a className="nav-link" href="#about" onClick={onClick}>
            About
          </a>
        </Magnetic>
      </li>
      <li className="nav-li">
        <Magnetic strength={0.25}>
          <a className="nav-link" href="#experience" onClick={onClick}>
            Experience
          </a>
        </Magnetic>
      </li>
      <li className="nav-li">
        <Magnetic strength={0.25}>
          <a className="nav-link" href="#projects" onClick={onClick}>
            Projects
          </a>
        </Magnetic>
      </li>
      <li className="nav-li">
        <Magnetic strength={0.25}>
          <a className="nav-link" href="#contact" onClick={onClick}>
            Contact
          </a>
        </Magnetic>
      </li>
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
            <a
              href="#home"
              data-cursor="HOME"
              className="flex items-center gap-2 text-xl font-bold tracking-wider transition-colors text-white hover:text-lavender"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-royal to-lavender flex items-center justify-center text-sm font-black text-white shadow-md">
                MS
              </span>
              <span className="hidden sm:inline-block text-sm font-semibold tracking-normal text-neutral-200">
                Mohit Singh
              </span>
            </a>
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
