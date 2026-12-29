"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * THE KEY — the campaign's recurring device, rendered live with three.js.
 * The bow is five glass cubes arranged like the Keystone mark; the shaft and bit are brushed titanium.
 * It assembles itself (cubes fly in, the shaft extends), then floats and follows the pointer gently.
 */
export function Key3D({
  className = "",
  delay = 0,
  yaw = -0.5,
  pitch = 0.18,
  roll = -0.35,
  zoom = 1,
  assemble = true,
  spin = 0.22,
}: {
  className?: string;
  delay?: number;
  yaw?: number;
  pitch?: number;
  roll?: number;
  zoom?: number;
  assemble?: boolean;
  spin?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  // Without WebGL (old devices, locked-down browsers) show a still of the key instead of crashing the page.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || failed) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 13 / zoom);

    // Lights: warm key from upper left, cyan rim from behind right, soft blue fill.
    scene.add(new THREE.AmbientLight(0x8aa4ff, 0.25));
    const keyLight = new THREE.DirectionalLight(0xfff2e0, 2.4);
    keyLight.position.set(-5, 6, 7);
    scene.add(keyLight);
    const rim = new THREE.DirectionalLight(0x5ec4dc, 3.2);
    rim.position.set(6, 2, -6);
    scene.add(rim);
    const fill = new THREE.PointLight(0x2f6fe0, 30, 30);
    fill.position.set(2, -4, 5);
    scene.add(fill);

    // ---- Materials
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x74cbe0,
      metalness: 0.05,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.94,
      envMapIntensity: 1.4,
      sheen: 0.4,
      sheenColor: new THREE.Color(0xb3e4ee),
    });
    const glassPale = glass.clone();
    glassPale.color = new THREE.Color(0xb3e4ee);
    const metal = new THREE.MeshPhysicalMaterial({
      color: 0xc7d3ee,
      metalness: 1,
      roughness: 0.26,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.25,
    });
    const navyMetal = new THREE.MeshPhysicalMaterial({ color: 0x23356f, metalness: 0.9, roughness: 0.3, envMapIntensity: 1.1 });

    // ---- The key
    const key = new THREE.Group();
    scene.add(key);

    // Bow: five cubes, plus-shaped, turned isometric so it reads like the Keystone mark.
    const bow = new THREE.Group();
    const cubeGeo = new RoundedBoxGeometry(0.86, 0.86, 0.86, 4, 0.09);
    const CUBES: [number, number, number][] = [
      [0, 0.92, 0],
      [-0.92, 0, 0],
      [0.92, 0, 0],
      [0, -0.92, 0],
      [0, 0, 0.92],
    ];
    const cubes = CUBES.map(([x, y, z], i) => {
      const m = new THREE.Mesh(cubeGeo, i % 2 ? glassPale : glass);
      m.userData.home = new THREE.Vector3(x, y, z);
      // Scattered start positions for the materialisation.
      m.userData.from = new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, 4 + Math.random() * 5);
      m.userData.spin = new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      bow.add(m);
      return m;
    });
    bow.rotation.set(Math.PI * 0.2, Math.PI * 0.25, 0);
    bow.position.x = -2.35;
    key.add(bow);

    // Shaft, collar and bit.
    const shaftGroup = new THREE.Group();
    shaftGroup.position.x = -1.15;
    key.add(shaftGroup);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 4.4, 48, 1), metal);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = 2.2;
    shaftGroup.add(shaft);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 20, 48), navyMetal);
    collar.rotation.y = Math.PI / 2;
    collar.position.x = 0.15;
    shaftGroup.add(collar);
    const collar2 = collar.clone();
    collar2.position.x = 0.42;
    shaftGroup.add(collar2);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 16), metal);
    tip.position.x = 4.4;
    shaftGroup.add(tip);
    const bit = new THREE.Group();
    const tooth = (w: number, h: number, x: number) => {
      const t = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.22, 3, 0.04), metal);
      t.position.set(x, -h / 2 - 0.05, 0);
      bit.add(t);
    };
    tooth(0.34, 0.95, 3.0);
    tooth(0.26, 0.62, 3.32);
    tooth(0.34, 0.82, 3.62);
    tooth(0.22, 0.48, 3.92);
    const bitSpine = new THREE.Mesh(new RoundedBoxGeometry(1.25, 0.22, 0.22, 3, 0.05), metal);
    bitSpine.position.set(3.46, -0.12, 0);
    bit.add(bitSpine);
    shaftGroup.add(bit);

    key.position.x = -0.3;
    key.rotation.set(pitch, yaw, roll);

    // Dust particles for atmosphere.
    const dustGeo = new THREE.BufferGeometry();
    const N = 160;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xb3e4ee, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(dust);

    // ---- Sizing
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // ---- Pointer parallax
    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    // ---- Animation
    const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
    const t0 = performance.now() + delay * 1000;
    const look = { x: 0, y: 0 };
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = (now - t0) / 1000;
      const A = assemble && !reduced;

      cubes.forEach((c, i) => {
        const k = A ? ease((t - i * 0.14) / 1.5) : 1;
        c.position.lerpVectors(c.userData.from, c.userData.home, k);
        const s = c.userData.spin as THREE.Euler;
        c.rotation.set(s.x * (1 - k), s.y * (1 - k), s.z * (1 - k));
        c.scale.setScalar(0.2 + 0.8 * k);
        (c.material as THREE.Material).opacity = 0.94 * Math.min(1, k * 1.6);
      });
      const ks = A ? ease((t - 1.0) / 1.1) : 1;
      shaftGroup.scale.set(Math.max(0.001, ks), 1, 1);
      bit.scale.set(1, A ? ease((t - 1.8) / 0.6) || 0.001 : 1, 1);

      const idle = reduced ? 0 : Math.max(0, t - 1.2);
      look.x += (target.x - look.x) * 0.04;
      look.y += (target.y - look.y) * 0.04;
      key.rotation.y = yaw + Math.sin(idle * spin) * 0.35 + look.x * 0.25;
      key.rotation.x = pitch + look.y * 0.12;
      key.position.y = Math.sin(idle * 0.9) * 0.08;
      bow.rotation.z = Math.sin(idle * 0.5) * 0.05;
      dust.rotation.y = idle * 0.02;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
      [glass, glassPale, metal, navyMetal].forEach((m) => m.dispose());
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [delay, yaw, pitch, roll, zoom, assemble, spin, failed]);

  return (
    <div ref={host} className={className} aria-hidden>
      {failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/key-still.webp" alt="" className="h-full w-full object-contain" draggable={false} />
      )}
    </div>
  );
}
