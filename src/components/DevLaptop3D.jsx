import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export function DevLaptop3D({ scale = 1.05, position = [1.1, -0.9, 0] }) {
  const groupRef = useRef();
  const [typedText, setTypedText] = useState("");

  const codeLines = [
    'const developer = {',
    '  name: "Mohit Singh",',
    '  role: "Full Stack & AI Engineer",',
    '  skills: ["React", "Next.js", "Node.js", "AI"],',
    '  passion: "Crafting High-Performance Apps",',
    '  available: true,',
    '};',
    '',
    '// Initializing neural systems...',
    'await launchPortfolio(developer);',
  ];

  // Animated typing effect
  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    let textAccumulator = "";

    const interval = setInterval(() => {
      if (currentLine < codeLines.length) {
        const fullLine = codeLines[currentLine];
        if (currentChar < fullLine.length) {
          textAccumulator += fullLine[currentChar];
          currentChar++;
          setTypedText(textAccumulator);
        } else {
          textAccumulator += "\n";
          currentLine++;
          currentChar = 0;
        }
      } else {
        // Pause when full code is typed, then restart loop
        setTimeout(() => {
          textAccumulator = "";
          currentLine = 0;
          currentChar = 0;
          setTypedText("");
        }, 5000);
      }
    }, 32);

    return () => clearInterval(interval);
  }, []);

  // Smooth floating and mouse tilt
  useFrame((state, delta) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.32 + Math.sin(t * 0.7) * 0.04 + state.mouse.x * 0.15,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.12 + Math.cos(t * 0.7) * 0.02 - state.mouse.y * 0.1,
        0.05
      );
      groupRef.current.position.y = position[1] + Math.sin(t * 1.0) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale} dispose={null}>
      {/* Ambient Screen Light Accent */}
      <pointLight
        position={[0, 1.0, 0.6]}
        color="#7a57db"
        intensity={3.0}
        distance={4}
      />
      <pointLight
        position={[0, -0.6, 1.0]}
        color="#33c2cc"
        intensity={1.5}
        distance={3}
      />

      {/* --- LAPTOP BASE --- */}
      <mesh position={[0, -0.07, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.3]} />
        <meshStandardMaterial
          color="#0d1124"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Keyboard Bed */}
      <mesh position={[0, -0.015, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 1.3]} />
        <meshStandardMaterial
          color="#050816"
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, -0.015, 0.7]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.0, 0.6]} />
        <meshStandardMaterial
          color="#161c38"
          roughness={0.2}
          metalness={0.7}
        />
      </mesh>

      {/* --- LAPTOP SCREEN LID --- */}
      <group position={[0, -0.02, -1.15]} rotation={[-0.24, 0, 0]}>
        {/* Screen Outer Lid */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[3.2, 2.2, 0.08]} />
          <meshStandardMaterial
            color="#080c1e"
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        {/* Screen Bezel (Inner) */}
        <mesh position={[0, 1.1, 0.042]}>
          <planeGeometry args={[3.1, 2.1]} />
          <meshBasicMaterial color="#02030a" />
        </mesh>

        {/* Camera Dot */}
        <mesh position={[0, 2.12, 0.043]}>
          <circleGeometry args={[0.02, 16]} />
          <meshBasicMaterial color="#33c2cc" />
        </mesh>

        {/* High-Resolution Readable Terminal Display */}
        <Html
          transform
          position={[0, 1.1, 0.045]}
          distanceFactor={1.9}
          className="select-none pointer-events-none"
        >
          <div className="w-[620px] h-[410px] rounded-xl overflow-hidden bg-[#030616] text-white font-mono shadow-[0_0_40px_rgba(122,87,219,0.3)] border border-white/15 flex flex-col">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#090e24] border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-sm" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-sm" />
              </div>
              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-lavender font-bold flex items-center gap-1.5 border border-white/5">
                  <span className="w-2 h-2 rounded-full bg-mint animate-pulse" />
                  mohit.config.ts
                </span>
                <span className="text-neutral-400 font-semibold">zsh - 80x24</span>
              </div>
              <div className="text-xs text-neutral-300 font-semibold">
                VS Code
              </div>
            </div>

            {/* Code Body with High-Contrast Syntax Colors */}
            <div className="flex-1 p-5 text-[14px] leading-[23px] bg-gradient-to-b from-[#05081c] to-[#02030a] overflow-hidden text-neutral-100 font-medium">
              <pre className="font-mono whitespace-pre-wrap">
                <code className="text-neutral-200">
                  {typedText}
                  <span className="inline-block w-2.5 h-4.5 bg-mint ml-1 animate-pulse align-middle shadow-[0_0_8px_#57db96]" />
                </code>
              </pre>
            </div>

            {/* Mini Terminal Output Console */}
            <div className="p-3 px-4 bg-[#030510] border-t border-white/10 text-xs flex items-center justify-between text-neutral-300 font-semibold">
              <div className="flex items-center gap-2.5">
                <span className="text-mint font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint" />
                  ✓ Ready
                </span>
                <span className="text-neutral-600">|</span>
                <span className="text-lavender">Next.js 15 & React 19</span>
                <span className="text-neutral-600">|</span>
                <span className="text-aqua">AI Core Active</span>
              </div>
              <span className="text-neutral-400 font-mono">http://localhost:5173</span>
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

export default DevLaptop3D;
