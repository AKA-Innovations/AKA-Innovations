"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface AkaLogo3DProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  className?: string;
}

/**
 * Applies a vertical linear vertex-color gradient across an extruded geometry
 * matching the exact cyan (#29D6F6) <-> royal blue (#2D71E6) stops in /public/logo.svg.
 */
function applyVerticalGradient(
  geom: THREE.BufferGeometry,
  topHex: string,
  bottomHex: string
) {
  geom.computeBoundingBox();
  const bbox = geom.boundingBox;
  const pos = geom.attributes.position;
  const count = pos.count;
  const colors = new Float32Array(count * 3);

  const topColor = new THREE.Color(topHex);
  const bottomColor = new THREE.Color(bottomHex);
  const minY = bbox ? bbox.min.y : -1.6;
  const maxY = bbox ? bbox.max.y : 1.6;
  const span = Math.max(maxY - minY, 0.001);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp((y - minY) / span, 0, 1);
    c.copy(bottomColor).lerp(topColor, t);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

/**
 * Builds the 7 exact extruded 3D parts of the AKA Innovations monogram
 * matching /public/logo.svg geometry & exact cyan-blue gradients without any background circle.
 */
function buildAkaLogoGroup(): THREE.Group {
  const group = new THREE.Group();
  const scale = 0.0115;
  const cx = 254;
  const cy = 268;
  const toX = (x: number) => (x - cx) * scale;
  const toY = (y: number) => (cy - y) * scale;

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.46,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.06,
    curveSegments: 32,
  };

  // Glossy anodized finish using exact vertex colors from /public/logo.svg
  const logoMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    metalness: 0.25,
    roughness: 0.22,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
    reflectivity: 0.85,
  });

  const addShape = (
    shape: THREE.Shape,
    topHex: string,
    bottomHex: string,
    zOffset = 0
  ) => {
    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.translate(0, 0, -0.23 + zOffset);
    applyVerticalGradient(geom, topHex, bottomHex);
    const mesh = new THREE.Mesh(geom, logoMat);
    group.add(mesh);
  };

  // Helper: Arch-topped pillar pair ("A" left & "A" right)
  const addArchPillarPair = (xStart: number) => {
    const xMid = xStart + 51;
    const xEnd = xStart + 102;
    const rCap = 25.5;
    const rArch = 51;

    // Left bar: #29D6F6 (top) -> #2D71E6 (bottom)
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
    addShape(left, "#29D6F6", "#2D71E6", 0.02);

    // Right bar: #2C70E5 (top) -> #28D5F5 (bottom)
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
    addShape(right, "#2C70E5", "#28D5F5", -0.02);
  };

  // 1 & 2: Left "A"
  addArchPillarPair(75);

  // 3: Center "K" vertical capsule: #29D6F6 (top) -> #2D71E6 (bottom)
  const kStem = new THREE.Shape();
  kStem.moveTo(toX(203), toY(381));
  kStem.lineTo(toX(203), toY(155));
  kStem.absarc(toX(228.5), toY(155), 25.5 * scale, Math.PI, 0, true);
  kStem.lineTo(toX(254), toY(381));
  kStem.absarc(toX(228.5), toY(381), 25.5 * scale, 0, Math.PI, true);
  addShape(kStem, "#29D6F6", "#2D71E6", 0.03);

  // 4: Center "K" upper wing: #2D71E6 (top) -> #29D6F6 (bottom)
  const kUpper = new THREE.Shape();
  kUpper.moveTo(toX(254), toY(268));
  kUpper.lineTo(toX(254), toY(155));
  kUpper.absarc(toX(279.5), toY(155), 25.5 * scale, Math.PI, 0, true);
  kUpper.lineTo(toX(305), toY(217));
  kUpper.absarc(toX(254), toY(217), 51 * scale, 0, -Math.PI / 2, true);
  addShape(kUpper, "#2D71E6", "#29D6F6", -0.02);

  // 5: Center "K" lower wing: #2C70E5 (top) -> #28D5F5 (bottom)
  const kLower = new THREE.Shape();
  kLower.moveTo(toX(254), toY(380.5));
  kLower.lineTo(toX(254), toY(267.5));
  kLower.absarc(toX(254), toY(318.5), 51 * scale, Math.PI / 2, 0, true);
  kLower.lineTo(toX(305), toY(380.5));
  kLower.absarc(toX(279.5), toY(380.5), 25.5 * scale, 0, Math.PI, true);
  addShape(kLower, "#2C70E5", "#28D5F5", -0.02);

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
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 8.2);

    // Balanced neutral studio lights so the exact #29D6F6 <-> #2D71E6 logo colors stay true
    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.9);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe0f2fe, 1.3);
    rimLight.position.set(-4, 4, -5);
    scene.add(rimLight);

    const logoGroup = buildAkaLogoGroup();
    logoGroup.rotation.set(0.14, -0.26, 0);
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
