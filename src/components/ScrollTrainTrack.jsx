import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useScroll } from "motion/react";
import { useMediaQuery } from "react-responsive";
import * as THREE from "three";

// 1. Generate 3D Spline Curve for the Railway Track from Header to Footer
function createTrackCurve(isMobile) {
  const amp = isMobile ? 1.0 : 2.2;
  const points = [
    new THREE.Vector3(amp * 0.9, 2.5, -0.6),    // Top near header
    new THREE.Vector3(amp * 0.8, 1.2, -0.4),    // Hero right
    new THREE.Vector3(amp * 0.1, 0.2, -0.6),    // Statement crossing
    new THREE.Vector3(-amp * 0.85, -0.8, -0.4), // About / Experience left
    new THREE.Vector3(-amp * 0.5, -1.8, -0.6),  // Projects curve
    new THREE.Vector3(amp * 0.75, -2.7, -0.4),  // Contact right
    new THREE.Vector3(0, -3.6, -0.6),           // Footer bottom center
  ];
  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
}

// 2. Track Rails and Sleepers (Patri) Component
function RailwayTrackMesh({ curve }) {
  const { leftRailGeo, rightRailGeo, sleepers } = useMemo(() => {
    const pointsCount = 120; // Optimized segment count for high FPS
    const curvePoints = curve.getPoints(pointsCount);

    const leftPoints = [];
    const rightPoints = [];
    const sleeperList = [];

    const railGauge = 0.14; // Distance between dual rails

    for (let i = 0; i <= pointsCount; i++) {
      const u = i / pointsCount;
      const point = curve.getPointAt(u);
      const tangent = curve.getTangentAt(u).normalize();
      const up = new THREE.Vector3(0, 0, 1);
      const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();

      // Left and right rail offsets
      leftPoints.push(point.clone().addScaledVector(normal, -railGauge));
      rightPoints.push(point.clone().addScaledVector(normal, railGauge));

      // Sleepers placed every few intervals
      if (i % 4 === 0 && i < pointsCount) {
        const sleeperPos = point.clone();
        const rotMatrix = new THREE.Matrix4().lookAt(
          new THREE.Vector3(0, 0, 0),
          tangent,
          normal
        );
        const rotEuler = new THREE.Euler().setFromRotationMatrix(rotMatrix);
        sleeperList.push({ pos: sleeperPos, rot: rotEuler });
      }
    }

    const leftCurve = new THREE.CatmullRomCurve3(leftPoints);
    const rightCurve = new THREE.CatmullRomCurve3(rightPoints);

    const leftRailGeo = new THREE.TubeGeometry(leftCurve, 100, 0.016, 6, false);
    const rightRailGeo = new THREE.TubeGeometry(rightCurve, 100, 0.016, 6, false);

    return { leftRailGeo, rightRailGeo, sleepers: sleeperList };
  }, [curve]);

  return (
    <group>
      {/* Left Glowing Neon Rail */}
      <mesh geometry={leftRailGeo}>
        <meshStandardMaterial
          color="#7a57db"
          emissive="#7a57db"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Right Glowing Neon Rail */}
      <mesh geometry={rightRailGeo}>
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Cross-ties / Sleepers (Patri ki lakdi / crossbars) */}
      {sleepers.map((sl, idx) => (
        <mesh key={idx} position={sl.pos} rotation={sl.rot}>
          <boxGeometry args={[0.36, 0.02, 0.05]} />
          <meshStandardMaterial
            color="#121630"
            emissive="#1f1e39"
            emissiveIntensity={0.2}
            roughness={0.5}
            metalness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3. Cyber Bullet Train Model following the curve
function CyberTrainModel({ curve, scrollProgress }) {
  const engineRef = useRef();
  const coach1Ref = useRef();
  const coach2Ref = useRef();

  useFrame(() => {
    const rawProgress = scrollProgress.get();
    const p = Math.min(Math.max(rawProgress, 0.001), 0.999);

    // Update Engine (Locomotive head)
    if (engineRef.current) {
      const pos = curve.getPointAt(p);
      const tangent = curve.getTangentAt(p).normalize();
      engineRef.current.position.copy(pos);

      // Point engine nose towards tangent direction
      const lookTarget = pos.clone().add(tangent);
      engineRef.current.lookAt(lookTarget);
    }

    // Update Coach 1
    if (coach1Ref.current) {
      const p1 = Math.max(0.001, p - 0.028);
      const pos1 = curve.getPointAt(p1);
      const tangent1 = curve.getTangentAt(p1).normalize();
      coach1Ref.current.position.copy(pos1);
      coach1Ref.current.lookAt(pos1.clone().add(tangent1));
    }

    // Update Coach 2
    if (coach2Ref.current) {
      const p2 = Math.max(0.001, p - 0.056);
      const pos2 = curve.getPointAt(p2);
      const tangent2 = curve.getTangentAt(p2).normalize();
      coach2Ref.current.position.copy(pos2);
      coach2Ref.current.lookAt(pos2.clone().add(tangent2));
    }
  });

  return (
    <group>
      {/* --- LOCOMOTIVE ENGINE HEAD --- */}
      <group ref={engineRef}>
        <pointLight position={[0, 0.08, 0.25]} color="#ffffff" intensity={2.5} distance={2.5} />

        {/* Aerodynamic Body */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.22, 0.14, 0.42]} />
          <meshStandardMaterial color="#0b0e24" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Bullet Nose Wedge */}
        <mesh position={[0, 0.04, 0.25]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.2, 0.11, 0.16]} />
          <meshStandardMaterial color="#1a1c3d" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Headlights */}
        <mesh position={[-0.06, 0.04, 0.32]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.06, 0.04, 0.32]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Cyber Neon Stripe */}
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.225, 0.035, 0.34]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        <Sparkles count={8} scale={[0.6, 0.4, 0.6]} size={2} color="#38bdf8" speed={1.2} />
      </group>

      {/* --- COACH 1 --- */}
      <group ref={coach1Ref}>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.21, 0.13, 0.36]} />
          <meshStandardMaterial color="#0b0e24" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.215, 0.03, 0.3]} />
          <meshBasicMaterial color="#c084fc" />
        </mesh>
      </group>

      {/* --- COACH 2 --- */}
      <group ref={coach2Ref}>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.21, 0.13, 0.36]} />
          <meshStandardMaterial color="#0b0e24" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.215, 0.03, 0.3]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>
    </group>
  );
}

export const ScrollTrainTrack = () => {
  const { scrollYProgress } = useScroll();
  const isMobile = useMediaQuery({ maxWidth: 853 });

  const curve = useMemo(() => createTrackCurve(isMobile), [isMobile]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-screen h-screen overflow-hidden opacity-90">
      <Canvas
        camera={{ position: [0, 0, 4.0], fov: 46 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 5, 5]} intensity={2.0} />
        <directionalLight position={[-4, -3, -2]} color="#7a57db" intensity={1.6} />

        {/* 1. Glowing Railway Track (Patri) */}
        <RailwayTrackMesh curve={curve} />

        {/* 2. Cyber Train moving on the Track with scroll */}
        <CyberTrainModel curve={curve} scrollProgress={scrollYProgress} />
      </Canvas>
    </div>
  );
};

export default ScrollTrainTrack;
