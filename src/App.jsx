import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import ScrollTrainTrack from "./components/ScrollTrainTrack";
import FloatingSocials from "./components/FloatingSocials";
import ScrollToTop from "./components/ScrollToTop";

// Dedicated Separate Pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen w-full overflow-x-hidden bg-primary text-white selection:bg-lavender selection:text-white">
        {/* Full-Page Background Glowing Railway Track & 3D Train */}
        <ScrollTrainTrack />

        {/* Top Scroll Progress Bar */}
        <ScrollProgress />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Route Definitions for Separate Pages */}
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>

        {/* Sticky Vertical Glowing Socials */}
        <FloatingSocials />

        {/* Footer & Back To Top */}
        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
};

export default App;
