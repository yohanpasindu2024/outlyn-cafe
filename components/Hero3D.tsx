"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows, PresentationControls, Html, useProgress } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

// High-Fidelity Internal procedural 3D Coffee Cup
function CoffeeCup() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={[0, -0.5, 0]} scale={1.2}>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        
        {/* Saucer */}
        <mesh castShadow receiveShadow position={[0, -1.05, 0]}>
          <cylinderGeometry args={[1.8, 1.2, 0.15, 32]} />
          <meshStandardMaterial color="#e5e5e5" roughness={0.2} metalness={0.1} />
        </mesh>
        
        {/* Saucer Inner Indent */}
        <mesh castShadow receiveShadow position={[0, -0.95, 0]}>
          <cylinderGeometry args={[1.0, 0.9, 0.06, 32]} />
          <meshStandardMaterial color="#d4d4d4" roughness={0.3} metalness={0.1} />
        </mesh>

        {/* Cup Body */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.3, 0.9, 2.0, 32]} />
          <meshStandardMaterial color="#fafafa" roughness={0.1} metalness={0.1} />
        </mesh>

        {/* Cup Inner Wall */}
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[1.2, 0.8, 2.0, 32]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.2} side={THREE.BackSide} />
        </mesh>

        {/* Coffee Liquid */}
        <mesh position={[0, 0.85, 0]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1.18, 32]} />
          <meshStandardMaterial color="#2b1408" roughness={0.1} metalness={0.9} />
        </mesh>

        {/* Cup Handle */}
        <mesh position={[1.35, 0.1, 0]} rotation-z={-Math.PI / 2} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.65, 0.2, 16, 32]} />
          <meshStandardMaterial color="#fafafa" roughness={0.1} metalness={0.1} />
        </mesh>
        
        {/* Hot Steam (Floating Orbs) */}
        <group position={[0, 1.8, 0]}>
           <mesh position={[-0.3, 0.5, 0.2]}>
             <sphereGeometry args={[0.2, 16, 16]} />
             <meshStandardMaterial color="#ffffff" transparent opacity={0.15} />
           </mesh>
           <mesh position={[0.4, 0.2, -0.3]}>
             <sphereGeometry args={[0.25, 16, 16]} />
             <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
           </mesh>
           <mesh position={[0, 0.8, -0.1]} scale={[0.8, 0.8, 0.8]}>
             <sphereGeometry args={[0.3, 16, 16]} />
             <meshStandardMaterial color="#ffffff" transparent opacity={0.08} />
           </mesh>
        </group>

      </Float>
    </group>
  );
}

// Minimal fallback loader for Canvas (global loader handles the user-facing part)
function Loader() {
  const { progress } = useProgress();
  return <Html center><div className="hidden">Loading {Math.round(progress)}</div></Html>;
}

export default function Hero3D() {
  return (
    <div id="hero" className="relative w-full h-screen bg-black overflow-hidden flex items-center">
      {/* Gradient blob backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,var(--tw-gradient-stops))] from-amber-900/20 via-black to-black" />

      {/* 3D Canvas Context */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 9], fov: 45 }}>
          <Suspense fallback={<Loader />}>
            
            {/* Pure Native Lighting (Zero external downloads) */}
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 10]} intensity={3} color="#ffffff" castShadow />
            <directionalLight position={[-10, 10, -10]} intensity={1.5} color="#fef3c7" />
            <pointLight position={[0, -2, 5]} intensity={2} color="#f59e0b" />
            
            <PresentationControls
              global
              rotation={[0, 0, 0]}
              polar={[-0.2, 0.4]}
              azimuth={[-0.5, 0.5]}
            >
              <CoffeeCup />
            </PresentationControls>

            <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4.5} color="#000000" />
          </Suspense>
        </Canvas>
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pointer-events-none flex flex-col md:flex-row items-center justify-between">
        
        <div className="w-full md:w-1/2 space-y-8 mt-20 md:mt-0">
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter">
            Sip The <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">
              Future.
            </span>
          </h1>
          <p className="text-xl text-neutral-300 max-w-md leading-relaxed font-light">
            Welcome to Outlyn Cafe. Where premium roasts meet a modern digital experience. Order ahead on WhatsApp.
          </p>
          <div className="flex items-center gap-4 pointer-events-auto">
            <a 
              href="#order"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-transform hover:scale-105"
            >
              Order Now
            </a>
            <a 
              href="#menu"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur transition-all"
            >
              View Menu
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
