import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Oversized 3D metallic abstract sculpture inspired by interlocking
 * brushed-silver and polished-chrome architectural rings with warm champagne reflections.
 */
export default function MetallicSculpture() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Procedural studio environment map for realistic chrome/champagne reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#F8F7F3');

    // Warm studio light panels
    const panelGeo = new THREE.PlaneGeometry(12, 12);
    const warmPanelMat = new THREE.MeshBasicMaterial({ color: '#FFF7ED', side: THREE.DoubleSide });
    const topPanel = new THREE.Mesh(panelGeo, warmPanelMat);
    topPanel.position.set(0, 6, 0);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    const champagnePanelMat = new THREE.MeshBasicMaterial({ color: '#E8DFD1', side: THREE.DoubleSide });
    const leftPanel = new THREE.Mesh(panelGeo, champagnePanelMat);
    leftPanel.position.set(-6, 0, 2);
    leftPanel.rotation.y = Math.PI / 2;
    envScene.add(leftPanel);

    const darkPanelMat = new THREE.MeshBasicMaterial({ color: '#242220', side: THREE.DoubleSide });
    const bottomPanel = new THREE.Mesh(panelGeo, darkPanelMat);
    bottomPanel.position.set(0, -6, 0);
    bottomPanel.rotation.x = Math.PI / 2;
    envScene.add(bottomPanel);

    const accentPanelMat = new THREE.MeshBasicMaterial({ color: '#E66A42', side: THREE.DoubleSide });
    const accentPanel = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), accentPanelMat);
    accentPanel.position.set(5, -2, 3);
    accentPanel.rotation.y = -Math.PI / 3;
    envScene.add(accentPanel);

    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;

    // Studio lighting
    const keyLight = new THREE.DirectionalLight('#FFFBF5', 2.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#E8DFD1', 1.6);
    fillLight.position.set(-5, -2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#FFFFFF', 2.2);
    rimLight.position.set(0, 4, -5);
    scene.add(rimLight);

    const warmBounce = new THREE.PointLight('#E66A42', 1.2, 12);
    warmBounce.position.set(3.5, -2.5, 2.5);
    scene.add(warmBounce);

    // Sculpture group
    const group = new THREE.Group();
    scene.add(group);

    // Material 1: Polished Chrome
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#F2F0EC',
      metalness: 0.98,
      roughness: 0.08,
      envMapIntensity: 1.5,
    });

    // Material 2: Brushed Silver / Champagne
    const brushedMat = new THREE.MeshStandardMaterial({
      color: '#DEDAD2',
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.35,
    });

    // Outer interlocking ribbon ring
    const ring1Geo = new THREE.TorusGeometry(1.72, 0.34, 64, 160);
    const ring1 = new THREE.Mesh(ring1Geo, chromeMat);
    ring1.rotation.set(0.45, 0.35, 0.2);
    ring1.scale.set(1.08, 0.96, 1.18);
    group.add(ring1);

    // Inner interlocking brushed ring
    const ring2Geo = new THREE.TorusGeometry(1.52, 0.28, 64, 160);
    const ring2 = new THREE.Mesh(ring2Geo, brushedMat);
    ring2.rotation.set(-0.75, 0.65, -0.4);
    ring2.scale.set(0.95, 1.08, 1.15);
    group.add(ring2);

    // Subtle third architectural arc
    const ring3Geo = new THREE.TorusGeometry(2.05, 0.08, 48, 140);
    const ring3 = new THREE.Mesh(ring3Geo, chromeMat);
    ring3.rotation.set(1.1, -0.4, 0.5);
    group.add(ring3);

    // Mouse parallax state
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = nx * 0.28;
      targetY = ny * 0.22;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      group.rotation.y = t * 0.18 + currentX;
      group.rotation.x = Math.sin(t * 0.25) * 0.1 + currentY;
      group.position.y = Math.sin(t * 0.8) * 0.08;

      ring1.rotation.z = 0.2 + Math.sin(t * 0.3) * 0.06;
      ring2.rotation.x = -0.75 + Math.cos(t * 0.28) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      pmremGenerator.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[380px] sm:h-[460px] lg:h-[540px] relative select-none"
      aria-label="3D Metallic Abstract Sculpture"
    />
  );
}
