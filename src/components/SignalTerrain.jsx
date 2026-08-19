import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const COLOR_LOW = new THREE.Color(0x7c9cff);
const COLOR_HIGH = new THREE.Color(0x43d9c3);
const PARTICLE_COLORS = [new THREE.Color(0x43d9c3), new THREE.Color(0x7c9cff), new THREE.Color(0xffb020)];
const PARTICLE_COUNT = 220;
const PARTICLE_Y_MIN = -1.2;
const PARTICLE_Y_MAX = 3.6;

function buildTower(height, baseRadius, tiers, segments = 6) {
  const group = new THREE.Group();
  const tierHeight = height / (tiers + 1);
  let y = 0;
  for (let i = 0; i < tiers; i++) {
    const r0 = Math.max(baseRadius * (1 - i / tiers), 0.05);
    const r1 = Math.max(baseRadius * (1 - (i + 1) / tiers), 0.02);
    const geo = new THREE.CylinderGeometry(r1, r0, tierHeight, segments, 1, true);
    const mesh = new THREE.Mesh(geo);
    mesh.position.y = y + tierHeight / 2;
    group.add(mesh);
    y += tierHeight;
  }
  const tipHeight = tierHeight * 1.4;
  const tipGeo = new THREE.ConeGeometry(baseRadius * 0.12, tipHeight, segments);
  const tip = new THREE.Mesh(tipGeo);
  tip.position.y = y + tipHeight / 2;
  group.add(tip);
  return group;
}

function buildAngkorWat(material) {
  const temple = new THREE.Group();

  const addTower = (x, z, height, baseRadius, tiers) => {
    const tower = buildTower(height, baseRadius, tiers);
    tower.position.set(x, 0, z);
    temple.add(tower);
  };

  addTower(0, 0, 3.4, 0.85, 5);
  addTower(1.9, 1.9, 1.9, 0.5, 4);
  addTower(-1.9, 1.9, 1.9, 0.5, 4);
  addTower(1.9, -1.9, 1.9, 0.5, 4);
  addTower(-1.9, -1.9, 1.9, 0.5, 4);

  const base1 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.3, 5.2));
  base1.position.y = -0.15;
  temple.add(base1);

  const base2 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.3, 4.4));
  base2.position.y = -0.45;
  temple.add(base2);

  temple.traverse((obj) => {
    if (obj.isMesh) obj.material = material;
  });

  return temple;
}

function createGlowTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.55)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function SignalTerrain() {
  const mountRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a121a, 7, 21);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    const baseCameraPos = new THREE.Vector3(0, 3.2, 9);
    camera.position.copy(baseCameraPos);
    camera.lookAt(0, -0.5, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Terrain grid
    const geo = new THREE.PlaneGeometry(26, 16, 64, 40);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const mesh = new THREE.Mesh(geo, mat);
    const baseRotationX = -Math.PI / 2.35;
    mesh.rotation.x = baseRotationX;
    mesh.position.y = -1.6;
    scene.add(mesh);

    const posAttr = geo.attributes.position;
    const colorAttr = geo.attributes.color;
    const base = Float32Array.from(posAttr.array);

    // Floating particle field
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleColors = new Float32Array(PARTICLE_COUNT * 3);
    const particleSpeed = new Float32Array(PARTICLE_COUNT);
    const particlePhase = new Float32Array(PARTICLE_COUNT);
    const particleBaseX = new Float32Array(PARTICLE_COUNT);
    const particleBaseZ = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 24;
      const y = PARTICLE_Y_MIN + Math.random() * (PARTICLE_Y_MAX - PARTICLE_Y_MIN);
      const z = (Math.random() - 0.5) * 13 - 2;
      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;
      particleBaseX[i] = x;
      particleBaseZ[i] = z;
      particleSpeed[i] = 0.0018 + Math.random() * 0.0025;
      particlePhase[i] = Math.random() * Math.PI * 2;

      const c = PARTICLE_COLORS[Math.random() < 0.1 ? 2 : Math.random() < 0.5 ? 0 : 1];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const glowTexture = createGlowTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    const particlePosAttr = particleGeo.attributes.position;

    // Angkor Wat silhouette, glowing on the horizon
    const templeMat = new THREE.MeshBasicMaterial({
      color: 0xffb020,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const temple = buildAngkorWat(templeMat);
    temple.position.set(0, -1.5, -9.2);
    scene.add(temple);

    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove);

    let raf;
    let t = 0;
    const tmpColor = new THREE.Color();
    const renderFrame = () => {
      for (let i = 0; i < posAttr.count; i++) {
        const x = base[i * 3];
        const y = base[i * 3 + 1];
        const z = Math.sin(x * 0.35 + t) * 0.5 + Math.cos(y * 0.4 + t * 0.8) * 0.4;
        posAttr.setZ(i, z);

        const mix = (z + 0.9) / 1.8;
        tmpColor.copy(COLOR_LOW).lerp(COLOR_HIGH, Math.min(1, Math.max(0, mix)));
        colorAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
      }
      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        let y = particlePosAttr.getY(i) + particleSpeed[i];
        if (y > PARTICLE_Y_MAX) y = PARTICLE_Y_MIN;
        particlePosAttr.setY(i, y);
        particlePosAttr.setX(i, particleBaseX[i] + Math.sin(t * 0.6 + particlePhase[i]) * 0.4);
        particlePosAttr.setZ(i, particleBaseZ[i] + Math.cos(t * 0.5 + particlePhase[i]) * 0.4);
      }
      particlePosAttr.needsUpdate = true;

      temple.rotation.y = Math.sin(t * 0.15) * 0.05;
      templeMat.opacity = 0.46 + Math.sin(t * 0.6) * 0.08;

      tilt.x += (pointer.y * 0.08 - tilt.x) * 0.04;
      tilt.y += (pointer.x * 0.12 - tilt.y) * 0.04;
      mesh.rotation.x = baseRotationX + tilt.x;
      mesh.rotation.z = tilt.y * 0.4;
      particles.rotation.y = tilt.y * 0.15;
      camera.position.x = baseCameraPos.x + tilt.y * 1.4;
      camera.lookAt(0, -0.5, 0);

      renderer.render(scene, camera);
    };

    const animate = () => {
      t += 0.006;
      renderFrame();
      raf = requestAnimationFrame(animate);
    };

    if (reducedMotion) {
      renderFrame();
    } else {
      animate();
    }

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (raf) cancelAnimationFrame(raf);
      geo.dispose();
      mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      glowTexture.dispose();
      temple.traverse((obj) => {
        if (obj.isMesh) obj.geometry.dispose();
      });
      templeMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
