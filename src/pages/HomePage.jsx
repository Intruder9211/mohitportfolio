import React from "react";
import Hero from "../sections/Hero";
import ScrollStatement from "../components/ScrollStatement";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      {/* 3D Galaxy & Laptop Hero */}
      <Hero />

      {/* Kinetic Statement */}
      <ScrollStatement />

      <main className="container mx-auto max-w-7xl relative z-10">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
};

export default HomePage;
