
import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Sphere, PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

const FloatingShapes = ({ exploded }: { exploded: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = time * 0.1;
      groupRef.current.position.y = Math.sin(time) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Box (The UI Shape) */}
      <mesh position={exploded ? [2, 1, 0] : [0, 0, 0]} rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[1, 1, 0.1]} />
        <MeshWobbleMaterial factor={0.5} speed={2} color="#22d3ee" wireframe={!exploded} />
      </mesh>

      {/* Sphere (The Data Shape) */}
      <mesh position={exploded ? [-2, -1, 1] : [0, 0, 0.5]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial factor={0.4} speed={5} color="#a855f7" wireframe={!exploded} />
      </mesh>

      {/* Torus (The Process Shape) */}
      <mesh position={exploded ? [0, 2, -1] : [0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.7, 0.1, 16, 100]} />
        <meshStandardMaterial color="#ffffff" wireframe={!exploded} opacity={0.3} transparent />
      </mesh>
    </group>
  );
};

const Hero: React.FC = () => {
  const [exploded, setExploded] = useState(false);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#22d3ee" />
          <pointLight position={[-10, -10, -10]} intensity={1.5} color="#a855f7" />
          
          <Suspense fallback={null}>
            <FloatingShapes exploded={exploded} />
            <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
              {/* Central object */}
            </Float>
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      <div 
        className="relative z-10 text-center max-w-4xl px-4 pointer-events-none"
        style={{ cursor: 'pointer' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-cyan-400 font-bold tracking-[0.2em] text-sm uppercase mb-4">The Architect's Desk</h2>
          <h1 className="text-6xl md:text-8xl font-heading font-bold mb-6 tracking-tighter leading-none">
            Architecting Clarity <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              from Chaos.
            </span>
          </h1>
        </motion.div>

        <AnimatePresence>
          {exploded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-8 flex flex-col items-center gap-4"
            >
              <h3 className="text-2xl font-heading font-medium text-white">Alex Rivera</h3>
              <p className="text-slate-400 max-w-md">Senior Product Engineer & Creative Technologist. Specializing in bridging the gap between design vision and technical execution.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {!exploded && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setExploded(true)}
            className="mt-12 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-bold text-white transition-all pointer-events-auto backdrop-blur-md"
          >
            Click to Reveal Process
          </motion.button>
        )}
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-400 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
