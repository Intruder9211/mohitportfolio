import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";
import Magnetic from "./Magnetic";
import { Link } from "react-router-dom";

const HeroText = () => {
  const words = ["Secure", "Modern", "Scalable", "Intelligent"];
  const variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="relative z-20 pointer-events-auto mt-20 text-center md:mt-32 md:text-left rounded-3xl bg-clip-text">
      {/* Desktop View */}
      <div className="flex-col hidden md:flex c-space">
        <motion.div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 text-xs font-medium tracking-wide uppercase rounded-full w-fit bg-midnight/80 border border-white/15 text-lavender backdrop-blur-md shadow-lg"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Full Stack & AI Developer
        </motion.div>

        <motion.h1
          className="text-4xl font-semibold tracking-tight text-white lg:text-5xl drop-shadow-md"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender via-fuchsia to-coral font-bold">
            Mohit Singh
          </span>
        </motion.h1>

        <div className="flex flex-col items-start mt-2">
          <motion.p
            className="text-4xl font-medium lg:text-5xl text-neutral-200 drop-shadow-md"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            A Developer Dedicated to Crafting
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.4 }}
          >
            <FlipWords
              words={words}
              className="font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-lavender text-7xl lg:text-8xl drop-shadow-lg"
            />
          </motion.div>
          <motion.p
            className="text-3xl font-medium lg:text-4xl text-neutral-300 drop-shadow-md"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.6 }}
          >
            Web Solutions & AI Systems
          </motion.p>
        </div>

        {/* CTA Buttons with Magnetic Attraction */}
        <motion.div
          className="flex flex-wrap items-center gap-4 mt-8"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.9 }}
        >
          <Magnetic strength={0.3}>
            <Link
              to="/projects"
              data-cursor="EXPLORE"
              className="px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all rounded-full shadow-xl bg-gradient-to-r from-royal to-lavender hover:shadow-lavender/30 cursor-pointer block"
            >
              View Projects 🚀
            </Link>
          </Magnetic>

          <Magnetic strength={0.3}>
            <a
              href="https://github.com/Intruder9211"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB ↗"
              className="flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-white transition-all border rounded-full bg-midnight/90 border-white/20 hover:bg-white/10 hover:border-white/40 cursor-pointer backdrop-blur-md block"
            >
              <img src="/assets/logos/github.svg" alt="GitHub" className="w-4 h-4" />
              GitHub Profile
            </a>
          </Magnetic>

          <Magnetic strength={0.3}>
            <Link
              to="/contact"
              data-cursor="HELLO ✉"
              className="px-5 py-3.5 text-sm font-medium text-neutral-300 transition-all border rounded-full border-white/10 bg-midnight/60 hover:text-white hover:border-white/30 cursor-pointer backdrop-blur-md block"
            >
              Contact Me ✉️
            </Link>
          </Magnetic>
        </motion.div>
      </div>

      {/* Mobile View */}
      <div className="flex flex-col items-center px-4 space-y-5 md:hidden">
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium uppercase rounded-full bg-midnight/80 border border-white/15 text-lavender backdrop-blur-md shadow-md"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          Full Stack & AI Developer
        </motion.div>

        <motion.h1
          className="text-3xl font-bold text-white drop-shadow-md"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          Hi, I'm <span className="text-lavender">Mohit Singh</span>
        </motion.h1>

        <div className="text-center">
          <motion.p
            className="text-2xl font-semibold text-neutral-200"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
          >
            Building
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.4 }}
          >
            <FlipWords
              words={words}
              className="font-extrabold text-white text-5xl"
            />
          </motion.div>
          <motion.p
            className="text-2xl font-bold text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.6 }}
          >
            Web Applications
          </motion.p>
        </div>

        <motion.div
          className="flex flex-col w-full gap-3 pt-4 sm:flex-row sm:w-auto"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.8 }}
        >
          <a
            href="#projects"
            className="w-full px-6 py-3 text-sm font-semibold text-center text-white rounded-full bg-gradient-to-r from-royal to-lavender shadow-md hover-animation"
          >
            View Projects
          </a>
          <a
            href="https://github.com/Intruder9211"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-medium text-white border rounded-full bg-midnight/80 border-white/20"
          >
            <img src="/assets/logos/github.svg" alt="GitHub" className="w-4 h-4" />
            GitHub
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroText;
