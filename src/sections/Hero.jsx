import { Canvas, useFrame } from "@react-three/fiber";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";
import DevLaptop3D from "../components/DevLaptop3D";
import { Float, Stars, Sparkles } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import Loader from "../components/Loader";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const isTablet = useMediaQuery({ minWidth: 854, maxWidth: 1180 });

  // Lowered Y coordinates so the top of the laptop screen stays comfortably below the header
  const laptopScale = isMobile ? 0.62 : isTablet ? 0.85 : 1.05;
  const laptopPosition = isMobile
    ? [0, -2.1, -0.2]
    : isTablet
    ? [0.75, -0.95, -0.1]
    : [1.1, -0.9, 0];

  return (
    <section
      id="home"
      className="relative flex items-start justify-center min-h-screen w-full overflow-hidden pt-24 md:pt-16"
    >
      {/* 1. Full-Width Background: Parallax Sky & Mountains */}
      <ParallaxBackground />

      {/* 2. Full-Width 3D Galaxy Canvas with Balanced 40% Stars & Sparkles */}
      <figure
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas
          camera={{ position: [0, 0, 3.8], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ powerPreference: "high-performance", antialias: true }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={2.5} />
          <directionalLight
            position={[-5, -2, -2]}
            color="#7a57db"
            intensity={2.0}
          />

          {/* Clean & Subtle Galaxy Stars (40% Density) */}
          <Stars
            radius={80}
            depth={50}
            count={1200}
            factor={4}
            saturation={0.3}
            fade
            speed={1.0}
          />

          {/* Subtle Cosmic Sparkles */}
          <Sparkles
            count={40}
            scale={[12, 8, 8]}
            size={2.5}
            speed={0.3}
            color="#c084fc"
            opacity={0.7}
          />
          <Sparkles
            count={25}
            scale={[10, 6, 6]}
            size={2.0}
            speed={0.4}
            color="#38bdf8"
            opacity={0.8}
          />

          <Suspense fallback={<Loader />}>
            <Float
              speed={1.8}
              rotationIntensity={0.2}
              floatIntensity={0.3}
              floatingRange={[-0.02, 0.02]}
            >
              <DevLaptop3D scale={laptopScale} position={laptopPosition} />
            </Float>
            <Rig />
          </Suspense>
        </Canvas>
      </figure>

      {/* 3. Foreground: Content Container aligned with site grid */}
      <div className="container mx-auto max-w-7xl c-space relative z-20 pointer-events-auto">
        <HeroText />
      </div>
    </section>
  );
};

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, state.mouse.y / 10, 3.8],
      0.5,
      delta
    );
  });
}

export default Hero;
