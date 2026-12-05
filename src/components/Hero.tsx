"use client";

import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import { useMousePosition } from "@/hooks/useMousePosition";
import { ArrowRight, Download, Mail, Send } from "lucide-react";
import { Github } from "@/components/icons";
import { gsap } from "gsap";

// 3D Glass Crystal Component
const Crystal: React.FC<{ mode: "developer" | "designer"; mouse: { normalizedX: number; normalizedY: number } }> = ({
  mode,
  mouse,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    // Base floating rotation
    meshRef.current.rotation.y = time * 0.2 + mouse.normalizedX * 0.3;
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1 + mouse.normalizedY * 0.2;
    // Floating movement
    meshRef.current.position.y = Math.sin(time * 1.5) * 0.25;
  });

  const isDev = mode === "developer";
  const crystalColor = isDev ? "#00D9FF" : "#8B5CF6";
  const glowColor = isDev ? "#8B5CF6" : "#FF4D9D";

  return (
    <group>
      {/* Outer Glow Shield Mesh */}
      <mesh ref={meshRef} scale={[1.2, 2.2, 1.2]}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color={crystalColor}
          transmission={0.9}
          thickness={1.8}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          ior={1.65}
          reflectivity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Internal Core Crystal Light */}
      <pointLight color={glowColor} intensity={8} distance={6} decay={2} />
    </group>
  );
};

// Orbiting Icon Badge Interface
interface TechIcon {
  name: string;
  color: string;
  borderColor: string;
  bgColor: string;
  radius: number;
  speed: number;
  heightOffset: number;
  angleOffset: number;
  symbol: string | React.ReactNode;
}

// Single Orbiting Icon Component inside R3F Scene
const OrbitingIcon: React.FC<{ icon: TechIcon; time: number }> = ({ icon, time }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Calculate 3D orbit coordinates
    const theta = time * icon.speed + icon.angleOffset;
    const x = Math.cos(theta) * icon.radius;
    const z = Math.sin(theta) * icon.radius;
    const y = Math.sin(time * 2 + icon.angleOffset) * 0.3 + icon.heightOffset;

    groupRef.current.position.set(x, y, z);
  });

  return (
    <group ref={groupRef}>
      <Html center distanceFactor={10}>
        <div
          style={{
            borderColor: icon.borderColor,
            boxShadow: `0 0 15px ${icon.borderColor}40`,
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel border bg-[#050816]/80 text-[10px] font-mono font-semibold tracking-wider text-white select-none whitespace-nowrap animate-float cursor-pointer hover:scale-110 hover:border-white transition-all duration-300"
        >
          <span className="w-2.5 h-2.5 rounded-full flex items-center justify-center text-[8px]" style={{ backgroundColor: icon.color }}>
            {typeof icon.symbol === "string" ? "" : ""}
          </span>
          <span>{icon.name}</span>
        </div>
      </Html>
    </group>
  );
};

// Orbiting System Manager
const OrbitingSystem: React.FC<{ mode: "developer" | "designer" }> = ({ mode }) => {
  const [time, setTime] = useState(0);

  useFrame((state) => {
    setTime(state.clock.getElapsedTime());
  });

  // Define Orbit Badges
  const techIcons: TechIcon[] = [
    { name: "React", color: "#00D9FF", borderColor: "#00D9FF", bgColor: "rgba(0, 217, 255, 0.1)", radius: 3.5, speed: 0.45, heightOffset: 0.8, angleOffset: 0, symbol: "R" },
    { name: "Next.js", color: "#FFFFFF", borderColor: "#888888", bgColor: "rgba(255, 255, 255, 0.1)", radius: 4.2, speed: -0.35, heightOffset: -0.5, angleOffset: Math.PI / 4, symbol: "N" },
    { name: "TypeScript", color: "#3178C6", borderColor: "#3178C6", bgColor: "rgba(49, 120, 198, 0.1)", radius: 3.9, speed: 0.42, heightOffset: 0, angleOffset: (3 * Math.PI) / 4, symbol: "TS" },
    { name: "Tailwind CSS", color: "#38BDF8", borderColor: "#38BDF8", bgColor: "rgba(56, 189, 248, 0.1)", radius: 3.2, speed: -0.5, heightOffset: -0.8, angleOffset: (5 * Math.PI) / 4, symbol: "TW" },
    { name: "Flutter", color: "#54C5F8", borderColor: "#54C5F8", bgColor: "rgba(84, 197, 248, 0.1)", radius: 4.8, speed: 0.3, heightOffset: 0.4, angleOffset: (7 * Math.PI) / 4, symbol: "Fl" },
    { name: "Dart", color: "#00B4AB", borderColor: "#00B4AB", bgColor: "rgba(0, 180, 171, 0.1)", radius: 4.0, speed: -0.32, heightOffset: 0.9, angleOffset: Math.PI / 3, symbol: "Da" },
    { name: "Android", color: "#3DDC84", borderColor: "#3DDC84", bgColor: "rgba(61, 220, 132, 0.1)", radius: 3.6, speed: 0.48, heightOffset: -0.2, angleOffset: (4 * Math.PI) / 3, symbol: "An" },
  ];

  return (
    <group>
      {/* Render Orbit Tracks */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.45, 3.5, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.015} transparent side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.2, 0]}>
        <ringGeometry args={[4.15, 4.2, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.01} transparent side={THREE.DoubleSide} />
      </mesh>

      {/* Orbiting Badge Instances */}
      {techIcons.map((icon, idx) => (
        <OrbitingIcon key={idx} icon={icon} time={time} />
      ))}
    </group>
  );
};

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { mode } = useTheme();
  const mouse = useMousePosition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#050816]"
    >
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 z-0 digital-grid animate-grid-shift opacity-75" />
      
      {/* Background Neon Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[120px] transition-all duration-1000" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/15 blur-[150px] transition-all duration-1000" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 w-fit mb-6 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--glow-color)]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
              WELCOME TO MY PORTFOLIO // مرحباً بك في معرض أعمالي
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
            <span className="block mb-2 font-light">I am</span>
            <span className="bg-gradient-to-r from-white via-white/90 to-primary bg-clip-text text-transparent text-glow">
              Ahmed Mohamed Rashed
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-mono font-semibold tracking-wide mb-6">
            <span className="text-primary">Mobile Developer</span>
            <span className="text-white/40 mx-2">&amp;</span>
            <span className="text-secondary">Front-End React Developer</span>
          </h2>

          <p className="text-base md:text-lg text-white/70 max-w-xl mb-10 leading-relaxed font-light">
            I build high-quality Android and Flutter applications and modern, responsive React interfaces. Clean, scalable, performance-oriented code with a strong focus on user experience.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 mb-8">
            <a
              href="https://github.com/ahmedmuhamedelrashed-create"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 bg-white/3 hover:bg-primary/20 hover:text-primary hover:border-primary/40 hover:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300 cursor-pointer"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href="mailto:ahmedmarraba@gmail.com"
              className="p-3 rounded-full border border-white/10 bg-white/3 hover:bg-accent/20 hover:text-accent hover:border-accent/40 hover:shadow-[0_0_15px_rgba(255,77,157,0.4)] transition-all duration-300 cursor-pointer"
              title="Send Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={handleScrollToProjects}
              className="flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-primary to-secondary hover:scale-105 active:scale-95 text-sm font-semibold tracking-wider uppercase text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 cursor-pointer"
            >
              View Projects
              <ArrowRight size={16} />
            </button>
            
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-7 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-sm font-semibold tracking-wider uppercase text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 cursor-pointer"
            >
              Interactive Resume
              <Download size={16} className="animate-bounce" />
            </button>
            <a
              href="/resume.pdf"
              download="Ahmed-Mohammed-Rashed-CV.pdf"
              className="flex items-center gap-2 px-7 py-4 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-all text-sm font-semibold"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Right 3D Visual Column */}
        <div className="lg:col-span-5 h-[400px] md:h-[500px] lg:h-[600px] w-full relative flex items-center justify-center">
          {mounted ? (
            <div className="w-full h-full cursor-grab active:cursor-grabbing relative">
              <Canvas camera={{ position: [0, 0, 8.5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 10, 5]} intensity={1.5} />
                <directionalLight position={[-5, -5, -5]} intensity={0.5} />
                <Suspense fallback={null}>
                  <Crystal mode={mode} mouse={mouse} />
                  <OrbitingSystem mode={mode} />
                </Suspense>
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
              </Canvas>
              
              {/* Subtle 3D Instructions */}
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[9px] text-white/20 select-none pointer-events-none">
                DRAG TO SPIN // MOVE MOUSE TO ROTATE
              </span>
            </div>
          ) : (
            <div className="w-64 h-64 rounded-full border border-primary/20 bg-primary/5 flex items-center justify-center animate-pulse">
              <span className="font-mono text-xs text-primary/50">LOADING NEURAL CORE...</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
