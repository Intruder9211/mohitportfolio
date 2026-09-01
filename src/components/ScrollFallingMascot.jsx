import React, { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Sparkles } from "@react-three/drei";
import { useScroll } from "motion/react";
import { useMediaQuery } from "react-responsive";
import * as THREE from "three";

function FallingMascotModel({ scrollProgress, isMobile }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF(
    "/models/tenhun_falling_spaceman_fanart.glb"
  );
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    if (animations.length > 0) {
      actions[animations[0].name]?.play();
    }
  }, [actions, animations]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const progress = scrollProgress.get();
    const t = state.clock.getElapsedTime();

    // 1. Downward Y Journey (from top near header to bottom near footer)
    const targetY = 2.1 - progress * 4.2 + Math.sin(t * 1.5) * 0.05;

    // 2. Swaying X Movement (Sinusoidal S-curve across sides of the viewport)
    const swayAmplitude = isMobile ? 1.1 : 2.3;
    const targetX =
      Math.sin(progress * Math.PI * 3.5 + 0.4) * swayAmplitude +
      Math.cos(t * 1.2) * 0.05;

    // 3. Gentle Z depth adjustment
    const targetZ = 0.2 + Math.sin(progress * Math.PI * 2) * 0.2;

    // 4. Face Frontwards (visor facing user with floating tilt)
    const targetRotX = -Math.PI / 2 + 0.15 + Math.sin(t * 0.8) * 0.08;
    const targetRotY = -0.2 + Math.sin(progress * Math.PI * 2) * 0.25;
    const targetRotZ = 2.2 + Math.cos(progress * Math.PI * 3.5) * 0.2;

    // Smooth Lerp for fluid physics
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      targetX,
      0.08
    );
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      targetY,
      0.08
    );
    group.current.position.z = THREE.MathUtils.lerp(
      group.current.position.z,
      targetZ,
      0.08
    );

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetRotX,
      0.08
    );
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetRotY,
      0.08
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      targetRotZ,
      0.08
    );
  });

  // Small & Cute Scale (~20% of previous large size)
  const baseScale = isMobile ? 0.038 : 0.055;

  return (
    <group ref={group} scale={baseScale} dispose={null}>
      {/* Subtle stardust particle aura around falling spaceman */}
      <Sparkles
        count={20}
        scale={[2.5, 2.5, 2.5]}
        size={2.0}
        speed={0.8}
        color="#c084fc"
        opacity={0.8}
      />
      <Sparkles
        count={12}
        scale={[2.0, 2.0, 2.0]}
        size={1.8}
        speed={1.0}
        color="#38bdf8"
        opacity={0.9}
      />

      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model">
          <group name="Root">
            <group name="metarig">
              <primitive object={nodes.metarig_rootJoint} />
              <skinnedMesh
                name="Cube001_0"
                geometry={nodes.Cube001_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube001_0.skeleton}
              />
              <skinnedMesh
                name="Cube005_0"
                geometry={nodes.Cube005_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube005_0.skeleton}
              />
              <skinnedMesh
                name="Cube002_0"
                geometry={nodes.Cube002_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube002_0.skeleton}
              />
              <skinnedMesh
                name="Plane_0"
                geometry={nodes.Plane_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Plane_0.skeleton}
              />
              <skinnedMesh
                name="Cube008_0"
                geometry={nodes.Cube008_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube008_0.skeleton}
              />
              <skinnedMesh
                name="Cube004_0"
                geometry={nodes.Cube004_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube004_0.skeleton}
              />
              <skinnedMesh
                name="Cube003_0"
                geometry={nodes.Cube003_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube003_0.skeleton}
              />
              <skinnedMesh
                name="Cube_0"
                geometry={nodes.Cube_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube_0.skeleton}
              />
              <skinnedMesh
                name="Cube009_0"
                geometry={nodes.Cube009_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube009_0.skeleton}
              />
              <skinnedMesh
                name="Cube011_0"
                geometry={nodes.Cube011_0.geometry}
                material={materials["AstronautFallingTexture.png"]}
                skeleton={nodes.Cube011_0.skeleton}
              />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export const ScrollFallingMascot = () => {
  const { scrollYProgress } = useScroll();
  const isMobile = useMediaQuery({ maxWidth: 853 });

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none w-screen h-screen overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 4.0], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[4, 5, 5]} intensity={2.5} />
        <directionalLight
          position={[-4, -3, -2]}
          color="#7a57db"
          intensity={2.0}
        />

        <Suspense fallback={null}>
          <FallingMascotModel
            scrollProgress={scrollYProgress}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ScrollFallingMascot;
