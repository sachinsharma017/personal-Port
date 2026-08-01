import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

/**
 * OrbitingOrbs Component
 * Design: Ethereal Minimalism
 * - Floating 3D spheres with soft, realistic shadows
 * - Responds to scroll position and mouse movement
 * - Creates sense of depth and immersion
 */

interface OrbProps {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  orbitRadius: number;
}

function Orb({ position, scale, color, speed, orbitRadius }: OrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += speed * 0.001;
    }

    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5) * 0.001;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef}>
        <Sphere args={[scale, 32, 32]}>
          <meshPhongMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            shininess={100}
          />
        </Sphere>
      </mesh>

      {/* Soft glow effect */}
      <mesh scale={scale * 1.3}>
        <Sphere args={[1, 32, 32]}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.1}
          />
        </Sphere>
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#4f46e5" />
    </>
  );
}

export default function OrbitingOrbs() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={canvasRef} className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Lights />

        {/* Primary orb - Deep Indigo */}
        <Orb
          position={[0, 0, 0]}
          scale={1.5}
          color="#4f46e5"
          speed={0.5}
          orbitRadius={3}
        />

        {/* Secondary orbs - Soft Gold accent */}
        <Orb
          position={[-3, 2, -2]}
          scale={0.8}
          color="#d4af37"
          speed={1}
          orbitRadius={2}
        />

        <Orb
          position={[3, -1.5, -1]}
          scale={0.6}
          color="#c9a961"
          speed={1.5}
          orbitRadius={2.5}
        />

        {/* Tertiary orb - Light accent */}
        <Orb
          position={[0, -2.5, -3]}
          scale={0.4}
          color="#e8d5b7"
          speed={2}
          orbitRadius={1.5}
        />
      </Canvas>
    </div>
  );
}
