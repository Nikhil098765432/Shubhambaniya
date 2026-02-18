import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float, Stars } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.cjs";

function ParticleField(props: any) {
  const ref = useRef<any>();
  // Generate random points in a sphere
  const sphere = useMemo(() => random.inSphere(new Float32Array(3000), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00ff88"
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

function FloatingShapes() {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef}>
        {/* Abstract geometric representations of finance/data */}
        <mesh position={[1, 1, 0]}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshBasicMaterial wireframe color="#00ff88" transparent opacity={0.3} />
        </mesh>
        <mesh position={[-1.5, -0.5, 1]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshBasicMaterial wireframe color="#ffffff" transparent opacity={0.2} />
        </mesh>
        <mesh position={[0.5, -1.5, -1]}>
          <tetrahedronGeometry args={[0.1, 0]} />
          <meshBasicMaterial wireframe color="#00ff88" transparent opacity={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ParticleField />
        <FloatingShapes />
        <ambientLight intensity={0.5} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
    </div>
  );
}
