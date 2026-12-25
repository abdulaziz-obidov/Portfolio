import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CAMERA_WAYPOINTS = [
  { p: 0.0, pos: [0, 0.35, 7.2], look: [0, 0.05, 0] },
  { p: 0.2, pos: [-0.85, 0.65, 5.2], look: [0.25, -0.1, -2.5] },
  { p: 0.42, pos: [0.95, 0.2, 2.8], look: [-0.2, -0.25, -5.2] },
  { p: 0.64, pos: [-0.6, 0.85, 0.6], look: [0.15, -0.15, -7.8] },
  { p: 0.82, pos: [0.55, 0.15, -1.6], look: [-0.1, 0.1, -10.5] },
  { p: 1.0, pos: [0, -0.15, -3.2], look: [0, 0.25, -13.0] },
] as const;

function sampleWaypoint(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < CAMERA_WAYPOINTS.length - 1; i++) {
    const a = CAMERA_WAYPOINTS[i];
    const b = CAMERA_WAYPOINTS[i + 1];
    if (clamped >= a.p && clamped <= b.p) {
      const t = (clamped - a.p) / (b.p - a.p || 1);
      const smooth = t * t * (3 - 2 * t);
      return {
        x: a.pos[0] + (b.pos[0] - a.pos[0]) * smooth,
        y: a.pos[1] + (b.pos[1] - a.pos[1]) * smooth,
        z: a.pos[2] + (b.pos[2] - a.pos[2]) * smooth,
        lx: a.look[0] + (b.look[0] - a.look[0]) * smooth,
        ly: a.look[1] + (b.look[1] - a.look[1]) * smooth,
        lz: a.look[2] + (b.look[2] - a.look[2]) * smooth,
      };
    }
  }
  const last = CAMERA_WAYPOINTS[CAMERA_WAYPOINTS.length - 1];
  return {
    x: last.pos[0],
    y: last.pos[1],
    z: last.pos[2],
    lx: last.look[0],
    ly: last.look[1],
    lz: last.look[2],
  };
}

export const SpatialStage: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop || prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const activeRenderer = renderer;
    activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    activeRenderer.setSize(window.innerWidth, window.innerHeight, false);
    activeRenderer.setClearColor(0x06070a, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06070a, 0.068);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      60
    );
    camera.position.set(0, 0.35, 7.2);

    // Dual-tone rim lighting: cool emerald (top-left) & warm amber (bottom-right)
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.22);
    scene.add(ambient);

    const emeraldLight = new THREE.PointLight(0x10b981, 18, 28, 1.6);
    emeraldLight.position.set(-6.5, 5.2, 4.5);
    scene.add(emeraldLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 16, 28, 1.6);
    amberLight.position.set(6.5, -2.8, 3.0);
    scene.add(amberLight);

    const deepEmerald = new THREE.PointLight(0x10b981, 12, 26, 1.7);
    deepEmerald.position.set(-4.5, 2.5, -9.5);
    scene.add(deepEmerald);

    const deepAmber = new THREE.PointLight(0xf59e0b, 11, 26, 1.7);
    deepAmber.position.set(5.2, -1.2, -11.5);
    scene.add(deepAmber);

    // Perspective hairline floor & faint upper architectural grid
    const floorGrid = new THREE.GridHelper(44, 34, 0x10b981, 0x1e293b);
    floorGrid.position.set(0, -2.35, -6);
    const floorMats = Array.isArray(floorGrid.material) ? floorGrid.material : [floorGrid.material];
    floorMats.forEach((m, i) => {
      m.transparent = true;
      m.opacity = i === 0 ? 0.16 : 0.11;
    });
    scene.add(floorGrid);

    const ceilingGrid = new THREE.GridHelper(40, 26, 0xf59e0b, 0x1e293b);
    ceilingGrid.position.set(0, 4.2, -7);
    const ceilMats = Array.isArray(ceilingGrid.material) ? ceilingGrid.material : [ceilingGrid.material];
    ceilMats.forEach((m, i) => {
      m.transparent = true;
      m.opacity = i === 0 ? 0.055 : 0.04;
    });
    scene.add(ceilingGrid);

    // Floating chamfered obsidian octahedra + wireframe reticles off-axis in Z-space
    const disposables: { dispose: () => void }[] = [floorGrid.geometry, ceilingGrid.geometry, ...floorMats, ...ceilMats];

    const octGeo = new THREE.OctahedronGeometry(0.68, 0);
    const edgesGeo = new THREE.EdgesGeometry(octGeo);
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d12,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.72,
    });
    const wireEmeraldMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.24,
    });
    const wireAmberMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.22,
    });
    disposables.push(octGeo, edgesGeo, solidMat, wireEmeraldMat, wireAmberMat);

    const nodeSpecs: Array<{ pos: [number, number, number]; scale: number; speed: number; accent: 'e' | 'a' }> = [
      { pos: [-5.1, 1.35, -1.8], scale: 0.82, speed: 0.32, accent: 'e' },
      { pos: [5.4, -0.75, -2.6], scale: 0.95, speed: -0.26, accent: 'a' },
      { pos: [-4.6, -1.0, -6.2], scale: 0.72, speed: 0.28, accent: 'a' },
      { pos: [4.8, 1.75, -7.4], scale: 1.05, speed: -0.22, accent: 'e' },
      { pos: [-5.5, 0.75, -10.8], scale: 1.15, speed: 0.2, accent: 'e' },
      { pos: [5.1, -0.45, -12.6], scale: 0.88, speed: -0.3, accent: 'a' },
      { pos: [0.4, 2.35, -14.8], scale: 0.9, speed: 0.18, accent: 'e' },
    ];

    const nodes = nodeSpecs.map((spec) => {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(octGeo, solidMat);
      const wire = new THREE.LineSegments(edgesGeo, spec.accent === 'e' ? wireEmeraldMat : wireAmberMat);
      wire.scale.setScalar(1.06);
      group.add(mesh);
      group.add(wire);
      group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      group.scale.setScalar(spec.scale);
      scene.add(group);
      return { group, baseY: spec.pos[1], speed: spec.speed, phase: spec.pos[0] * 0.7 };
    });

    // Subtle pointer & scroll refs (zero React re-renders)
    let targetScroll = 0;
    let currentScroll = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = window.scrollY / maxScroll;
    };
    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetPointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      activeRenderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      currentScroll += (targetScroll - currentScroll) * 0.065;
      currentPointerX += (targetPointerX - currentPointerX) * 0.05;
      currentPointerY += (targetPointerY - currentPointerY) * 0.05;

      const wp = sampleWaypoint(currentScroll);
      camera.position.set(
        wp.x + currentPointerX * 0.42,
        wp.y - currentPointerY * 0.24,
        wp.z
      );
      camera.lookAt(wp.lx + currentPointerX * 0.2, wp.ly - currentPointerY * 0.12, wp.lz);

      for (const n of nodes) {
        n.group.rotation.y += n.speed * dt;
        n.group.rotation.x += n.speed * 0.45 * dt;
        n.group.position.y = n.baseY + Math.sin(elapsed * 0.7 + n.phase) * 0.16;
      }

      activeRenderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      activeRenderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 obsidian-backdrop" />
      <div className="absolute inset-0 obsidian-grid-overlay" />
      <canvas ref={canvasRef} className="hidden md:block absolute inset-0 w-full h-full opacity-95" />
    </div>
  );
};
