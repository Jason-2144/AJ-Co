import React, { useEffect, useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, PerspectiveCamera, Environment, Grid, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Fix for missing R3F types in JSX.IntrinsicElements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      sphereGeometry: any;
      torusGeometry: any;
      coneGeometry: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      sphereGeometry: any;
      torusGeometry: any;
      coneGeometry: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

gsap.registerPlugin(ScrollTrigger);

const ArkStructure = () => {
  const group = useRef<THREE.Group>(null);

  // Dual clipping planes for the "blueprint" hover reveal
  const planeSolid = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []);
  const planeWire = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);

  useFrame((state) => {
    if (!group.current) return;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    // Subtle rotation tracking
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouseX * 0.3, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -mouseY * 0.1, 0.05);

    // Reveal mechanic: Mouse vertical position controls the split between solid and wireframe
    // Adjusted range to accommodate raised model position
    const targetHeight = mouseY * 6 + 3;
    planeSolid.constant = THREE.MathUtils.lerp(planeSolid.constant, targetHeight, 0.1);
    planeWire.constant = THREE.MathUtils.lerp(planeWire.constant, -targetHeight, 0.1);
  });

  const renderGeometry = (isWireframe: boolean) => {
    const matProps = {
      color: isWireframe ? "#00ff7f" : "#ffffff",
      wireframe: isWireframe,
      transparent: true,
      opacity: isWireframe ? 0.7 : 1,
      metalness: isWireframe ? 0 : 0.9,
      roughness: isWireframe ? 1 : 0.1,
      clippingPlanes: isWireframe ? [planeWire] : [planeSolid],
      clipShadows: true,
      side: THREE.DoubleSide
    };

    return (
      <group>
        {/* Foundation */}
        <mesh position={[0, -2.5, 0]}>
          <cylinderGeometry args={[2.8, 3.2, 0.8, 6]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        {/* Main Pylons */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * 2.2;
          const z = Math.sin(rad) * 2.2;
          return (
            <group key={i} position={[x, 1, z]}>
              <mesh>
                <boxGeometry args={[0.4, 6, 0.4]} />
                <meshStandardMaterial {...matProps} />
              </mesh>
              <mesh position={[0, 3.1, 0]}>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshStandardMaterial {...matProps} />
              </mesh>
            </group>
          );
        })}

        {/* Central Core Obelisk */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.8, 1.1, 7, 6]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        {/* Orbital Rings */}
        <mesh position={[0, 3.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.8, 0.05, 16, 100]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2, 0.03, 16, 100]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        {/* Capstone Spire */}
        <mesh position={[0, 5.5, 0]}>
          <coneGeometry args={[1, 2, 6]} />
          <meshStandardMaterial {...matProps} />
        </mesh>

        {/* Top Antennae Array */}
        <mesh position={[0, 7.5, 0]}>
          <boxGeometry args={[0.05, 4, 0.05]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
        <mesh position={[0, 8.5, 0]}>
          <boxGeometry args={[2, 0.05, 0.05]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
      </group>
    );
  };

  return (
    <group ref={group}>
      {renderGeometry(false)}
      {renderGeometry(true)}
    </group>
  );
};

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsWrapRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create the master scroll sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // Longer end for travel distance
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      // MatchMedia for responsive animations
      let mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Desktop: Horizontal Merge
        tl.to(leftWordRef.current, {
          x: '22vw', // Converge to center
          y: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 0);

        tl.to(rightWordRef.current, {
          x: '-22vw', // Converge to center
          y: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 0);
      });

      mm.add("(max-width: 767px)", () => {
        // Mobile: Vertical Merge
        // Words start centrally but we want them to stick to top/bottom initially or move effectively
        // Since we changed layout to justify-between, they start apart.
        // We move them towards the center (vertical convergence).

        tl.to(leftWordRef.current, {
          y: '16vh', // Move down less
          x: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 0);

        tl.to(rightWordRef.current, {
          y: '-16vh', // Move up less
          x: 0,
          duration: 1,
          ease: "power2.inOut"
        }, 0);
      });

      // 2. Travel phase (The pinned state handles this, but we can add minor effects)
      tl.to([leftWordRef.current, rightWordRef.current], {
        letterSpacing: '0.1em',
        duration: 0.5,
      }, 0.8);

      // 3. Smooth exit upwards
      tl.to(wordsWrapRef.current, {
        y: '-100vh',
        opacity: 0,
        filter: 'blur(30px)',
        duration: 1,
        ease: "expo.in"
      }, 0.9);

      tl.to(sceneRef.current, {
        y: '-80vh',
        opacity: 0,
        scale: 0.7,
        duration: 1,
        ease: "expo.in"
      }, 0.9);

      // Fade out secondary elements early
      tl.to('.hero-meta', {
        opacity: 0,
        y: 20,
        duration: 0.3
      }, 0.2);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-bg overflow-hidden flex flex-col items-center justify-center">

      {/* 3D Core - Centered and Slightly Zoomed Out */}
      <div ref={sceneRef} className="absolute inset-0 z-0">
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{ localClippingEnabled: true, antialias: true, stencil: true }}
        >
          {/* Zoomed out position (increased Z) and adjusted height (Y) to frame the raised model */}
          <PerspectiveCamera makeDefault position={[0, 4, 30]} fov={25} />

          <ambientLight intensity={0.5} />
          <spotLight position={[30, 30, 30]} angle={0.25} penumbra={1} intensity={600} color="#00ff7f" castShadow />
          <pointLight position={[-15, 15, -10]} intensity={200} color="#ffffff" />

          <Suspense fallback={null}>
            <Environment preset="night" />

            <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
              {/* Raised the model position from -4 to -1 for better visibility */}
              <group position={[0, -1, 0]}>
                <ArkStructure />
              </group>
            </Float>

            {/* Grid lowered to match the visual floor relative to the new model position if needed, keeping it low for depth */}
            <Grid
              position={[0, -5, 0]}
              args={[50, 50]}
              cellSize={0.5}
              cellThickness={0.5}
              cellColor="#1a1a1a"
              sectionSize={2.5}
              sectionThickness={1.2}
              sectionColor="#00ff7f"
              fadeDistance={50}
              infiniteGrid
            />

            <ContactShadows
              position={[0, -5, 0]}
              opacity={0.6}
              scale={35}
              blur={3}
              far={8}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Hero Typography - Split Layer */}
      <div ref={wordsWrapRef} className="absolute inset-0 z-10 flex flex-col md:flex-row items-center justify-between px-10 md:px-24 pointer-events-none pb-32 md:pb-0">
        <div ref={leftWordRef} className="w-full md:w-auto text-center md:text-left flex-shrink-0 pt-20 md:pt-0">
          <h1 className="text-6xl md:text-[12vw] font-black tracking-tighter text-white leading-none mix-blend-difference drop-shadow-[0_25px_25px_rgba(0,0,0,0.5)]">
            HYBRID
          </h1>
        </div>

        <div ref={rightWordRef} className="w-full md:w-auto text-center md:text-right flex-shrink-0">
          <h1 className="text-6xl md:text-[12vw] font-black tracking-tighter text-white leading-none mix-blend-difference drop-shadow-[0_25px_25px_rgba(0,0,0,0.5)]">
            ARKS
          </h1>
        </div>
      </div>

      {/* Floating Meta Data */}
      <div className="hero-meta absolute bottom-16 left-0 w-full px-12 md:px-24 flex justify-between items-end z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-4">
            <span className="text-4xl md:text-7xl font-black text-white tracking-tighter">10</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-primary/60">Projects</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-4xl md:text-7xl font-black text-white tracking-tighter">5+</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-primary/60">Years Exp.</span>
          </div>
        </div>

        <div className="hidden md:block text-right">
          <p className="text-text-secondary text-sm md:text-lg max-w-[320px] leading-relaxed">
            High-performance technical <span className="text-white">infrastructure</span> paired with ultra-premium digital <span className="text-app-primary">aesthetics</span>.
          </p>
          <div className="mt-4 flex flex-col items-end gap-1 opacity-40">
            <div className="w-[1px] h-12 bg-app-primary" />
            <span className="text-[7px] font-bold uppercase tracking-[0.6em]">Scroll to Enter</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;