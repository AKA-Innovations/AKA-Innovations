"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface AkaLogo3DProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  className?: string;
}

/**
 * Builds the 7 exact extruded 3D parts of the AKA Innovations monogram
 * matching /public/logo.svg without any background circle.
 * SVG coordinate space: x in [75, 433], y in [129.5, 406.5], center (254, 268).
 */
function buildAkaLogoGroup(): THREE.Group {
  const group = new THREE.Group();
  const scale = 0.0115;
  const cx = 254;
  const cy = 268;
  const toX = (x: number) => (x - cx) * scale;
  const toY = (y: number) => (cy - y) * scale;

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.48,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.045,
    bevelThickness: 0.065,
    curveSegments: 32,
  };

  // Brushed dark titanium / obsidian studio finish with subtle rim catchlights
  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#262b36"),
    metalness: 0.88,
    roughness: 0.24,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16,
    reflectivity: 0.9,
  });

  const secondaryMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#1b1f29"),
    metalness: 0.9,
    roughness: 0.28,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    reflectivity: 0.85,
  });

  const addShape = (
    shape: THREE.Shape,
    mat: THREE.Material,
    zOffset = 0
  ) => {
    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.translate(0, 0, -0.24 + zOffset);
    const mesh = new THREE.Mesh(geom, mat);
    group.add(mesh);
  };

  // Helper: Arch-topped pillar pair ("A" left & "A" right)
  const addArchPillarPair = (xStart: number) => {
    const xMid = xStart + 51;
    const xEnd = xStart + 102;
    const rCap = 25.5;
    const rArch = 51;

    // Left bar: outer top arch + bottom rounded cap
    const left = new THREE.Shape();
    left.moveTo(toX(xStart), toY(381));
    left.lineTo(toX(xStart), toY(180.5));
    left.absarc(
      toX(xMid),
      toY(180.5),
      rArch * scale,
      Math.PI,
      Math.PI / 2,
      true
    );
    left.lineTo(toX(xMid), toY(381));
    left.absarc(
      toX(xStart + rCap),
      toY(381),
      rCap * scale,
      0,
      Math.PI,
      true
    );
    addShape(left, primaryMat, 0.02);

    // Right bar: outer top arch + bottom rounded cap
    const right = new THREE.Shape();
    right.moveTo(toX(xMid), toY(381));
    right.lineTo(toX(xMid), toY(129.5));
    right.absarc(
      toX(xMid),
      toY(180.5),
      rArch * scale,
      Math.PI / 2,
      0,
      true
    );
    right.lineTo(toX(xEnd), toY(381));
    right.absarc(
      toX(xMid + rCap),
      toY(381),
      rCap * scale,
      0,
      Math.PI,
      true
    );
    addShape(right, secondaryMat, -0.02);
  };

  // 1 & 2: Left "A"
  addArchPillarPair(75);

  // 3: Center "K" vertical capsule (x: 203..254, y: 129.5..406.5)
  const kStem = new THREE.Shape();
  kStem.moveTo(toX(203), toY(381));
  kStem.lineTo(toX(203), toY(155));
  kStem.absarc(toX(228.5), toY(155), 25.5 * scale, Math.PI, 0, true);
  kStem.lineTo(toX(254), toY(381));
  kStem.absarc(toX(228.5), toY(381), 25.5 * scale, 0, Math.PI, true);
  addShape(kStem, primaryMat, 0.04);

  // 4: Center "K" upper wing (x: 254..305, y: 129.5..268)
  const kUpper = new THREE.Shape();
  kUpper.moveTo(toX(254), toY(268));
  kUpper.lineTo(toX(254), toY(155));
  kUpper.absarc(toX(279.5), toY(155), 25.5 * scale, Math.PI, 0, true);
  kUpper.lineTo(toX(305), toY(217));
  kUpper.absarc(toX(254), toY(217), 51 * scale, 0, -Math.PI / 2, true);
  addShape(kUpper, secondaryMat, -0.02);

  // 5: Center "K" lower wing (x: 254..305, y: 267.5..406)
  const kLower = new THREE.Shape();
  kLower.moveTo(toX(254), toY(380.5));
  kLower.lineTo(toX(254), toY(267.5));
  kLower.absarc(toX(254), toY(318.5), 51 * scale, Math.PI / 2, 0, true);
  kLower.lineTo(toX(305), toY(380.5));
  kLower.absarc(toX(279.5), toY(380.5), 25.5 * scale, 0, Math.PI, true);
  addShape(kLower, secondaryMat, -0.02);

  // 6 & 7: Right "A"
  addArchPillarPair(331);

  return group;
}

export function AkaLogo3D({ pointerRef, className = "" }: AkaLogo3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8.2);

    // Studio monochrome key, rim, and fill lights (no colored background glow)
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe2e8f0, 2.2);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const topRim = new THREE.DirectionalLight(0xffffff, 1.5);
    topRim.position.set(0, 6, -3);
    scene.add(topRim);

    const logoGroup = buildAkaLogoGroup();
    // Initial three-quarter 3D angle so depth & bevels are immediately visible
    logoGroup.rotation.set(0.14, -0.28, 0);
    scene.add(logoGroup);

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        const targetRotY = Math.sin(t * 0.42) * 0.34 + pointerRef.current.x * 0.55;
        const targetRotX =
          0.12 + Math.cos(t * 0.35) * 0.1 - pointerRef.current.y * 0.38;
        logoGroup.rotation.y += (targetRotY - logoGroup.rotation.y) * 0.05;
        logoGroup.rotation.x += (targetRotX - logoGroup.rotation.x) * 0.05;
        logoGroup.position.y = Math.sin(t * 0.65) * 0.12;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      logoGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className}
    />
  );
}
