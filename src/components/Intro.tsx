"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

export const Intro: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);
  const [skipVisible, setSkipVisible] = useState(true);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let animationFrameId: number;
    const canvas = canvasRef.current;
    
    // Set size
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // 1. Generate Logo coordinates on a 2D canvas
    const logoCanvas = document.createElement("canvas");
    const logoCtx = logoCanvas.getContext("2d");
    logoCanvas.width = 400;
    logoCanvas.height = 200;
    
    const targets: THREE.Vector3[] = [];
    
    if (logoCtx) {
      logoCtx.fillStyle = "#ffffff";
      logoCtx.font = "bold 130px 'Space Grotesk', system-ui, sans-serif";
      logoCtx.textAlign = "center";
      logoCtx.textBaseline = "middle";
      logoCtx.fillText("AH", 200, 100);

      const imgData = logoCtx.getImageData(0, 0, 400, 200);
      const data = imgData.data;

      // Extract points
      const step = 3; // particle density
      for (let y = 0; y < 200; y += step) {
        for (let x = 0; x < 400; x += step) {
          const index = (y * 400 + x) * 4;
          const alpha = data[index + 3];
          if (alpha > 128) {
            // Map 2D coordinates to 3D space
            // Centered at 0, 0
            const px = (x - 200) * 0.08;
            const py = -(y - 100) * 0.08;
            const pz = 0;
            targets.push(new THREE.Vector3(px, py, pz));
          }
        }
      }
    }

    // Fallback if logo canvas fails to parse points
    if (targets.length === 0) {
      for (let i = 0; i < 2000; i++) {
        targets.push(new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10, 0));
      }
    }

    const particleCount = targets.length;

    // 2. Three.js Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Material
    const pGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Initial random positions (scattered in 3D)
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      // Scatter in a large sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 25 + Math.random() * 25;

      positions[idx] = r * Math.sin(phi) * Math.cos(theta);
      positions[idx + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[idx + 2] = r * Math.cos(phi);

      // Color spectrum (cyan/violet theme)
      const color = new THREE.Color();
      if (Math.random() > 0.5) {
        color.setHex(0x00D9FF); // Cyan
      } else {
        color.setHex(0x8B5CF6); // Purple
      }
      colors[idx] = color.r;
      colors[idx + 1] = color.g;
      colors[idx + 2] = color.b;
    }

    pGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle texture (glow circle)
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.5, "rgba(0, 217, 255, 0.5)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const pMaterial = new THREE.PointsMaterial({
      size: 0.45,
      map: pTexture,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(pGeometry, pMaterial);
    scene.add(particles);

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Glowing point light at center
    const pointLight = new THREE.PointLight(0x00D9FF, 0, 50);
    scene.add(pointLight);

    // Animation phases timeline
    let clock = new THREE.Clock();
    let pulseActive = false;
    let cameraZooming = false;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const posAttr = pGeometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      // Phase 1: Particles gather (0s -> 2.5s)
      // Phase 2: Logo glows and pulses (2.5s -> 4s)
      // Phase 3: Camera zooms in (4s -> 5.5s)

      const gatherDuration = 2.5;
      const progress = Math.min(elapsedTime / gatherDuration, 1);
      
      // Easing function
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease out

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const target = targets[i];

        // Start position is stored in positions initial array. We retrieve it.
        // To make it smooth, let's lerp between original random position and target position
        // We'll add some noise/turbulence that decays over time
        const noiseFactor = (1 - progress) * 5;
        const noiseX = Math.sin(elapsedTime * 5 + i) * noiseFactor;
        const noiseY = Math.cos(elapsedTime * 4 + i) * noiseFactor;
        const noiseZ = Math.sin(elapsedTime * 3 + i) * noiseFactor;

        // Current position
        const startX = posArray[idx];
        const startY = posArray[idx + 1];
        const startZ = posArray[idx + 2];

        // Lerp
        posArray[idx] = THREE.MathUtils.lerp(startX, target.x + noiseX, ease * 0.1);
        posArray[idx + 1] = THREE.MathUtils.lerp(startY, target.y + noiseY, ease * 0.1);
        posArray[idx + 2] = THREE.MathUtils.lerp(startZ, target.z + noiseZ, ease * 0.1);
      }
      posAttr.needsUpdate = true;

      // Rotate gathered logo slightly based on time
      if (progress >= 0.95) {
        particles.rotation.y = Math.sin(elapsedTime - gatherDuration) * 0.1;
        particles.rotation.x = Math.cos(elapsedTime - gatherDuration) * 0.05;
      } else {
        particles.rotation.y = elapsedTime * 0.05;
      }

      // Phase 2: Glowing & Pulse Expansion
      if (elapsedTime >= gatherDuration && !pulseActive) {
        pulseActive = true;
        // Turn on glow light
        gsap.to(pointLight, { intensity: 5, duration: 1 });
        gsap.to(pMaterial, { size: 0.65, duration: 0.8, yoyo: true, repeat: 1 });
      }

      // Phase 3: Camera Zoom into Digital Universe
      if (elapsedTime >= 3.8 && !cameraZooming) {
        cameraZooming = true;
        setSkipVisible(false);
        
        // Zoom camera straight through the logo (z -> -5)
        gsap.to(camera.position, {
          z: -10,
          duration: 1.5,
          ease: "power2.inOut",
        });

        // Expand particle sizes massively representing universe scattering
        gsap.to(pMaterial, {
          size: 1.5,
          opacity: 0,
          duration: 1.5,
          onComplete: () => {
            handleComplete();
          },
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const handleComplete = () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      setVisible(false);
      onComplete();
    };

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#050816] flex items-center justify-center overflow-hidden transition-opacity duration-1000"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block" />
      {skipVisible && (
        <button
          onClick={() => {
            setVisible(false);
            onComplete();
          }}
          className="absolute bottom-10 z-[10000] px-6 py-2.5 glass-panel text-sm font-mono text-[#00D9FF] hover:text-white uppercase tracking-wider rounded-full hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          Skip Intro // تخطي
        </button>
      )}
    </div>
  );
};
