import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import TechStack from '../components/TechStack';
import ExperienceAndContact from '../components/ExperienceAndContact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <ExperienceAndContact />
    </>
  );
}
