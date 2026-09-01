import React from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import ScrollStatement from "./components/ScrollStatement";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import ScrollTrainTrack from "./components/ScrollTrainTrack";
import FloatingSocials from "./components/FloatingSocials";

const App = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-primary text-white selection:bg-lavender selection:text-white">
      {/* 1. Full-Page Background Glowing Railway Track & 3D Train */}
      <ScrollTrainTrack />

      {/* 2. Top Scroll Progress Bar */}
      <ScrollProgress />

      {/* 3. Navigation Bar */}
      <Navbar />

      {/* 4. Full-Width 3D Galaxy & Laptop Hero */}
      <Hero />

      {/* 5. Kinetic Word-by-Word Scroll Reveal Statement */}
      <ScrollStatement />

      {/* 6. Main Portfolio Content Sections */}
      <main className="container mx-auto max-w-7xl relative z-10">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* 7. Sticky Vertical Glowing Socials (Right Center) */}
      <FloatingSocials />

      {/* 8. Footer & Back To Top */}
      <Footer />
      <BackToTop />
    </div>
  );
};

export default App;
