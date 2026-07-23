import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Spores({ count = 240 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.03;
    ref.current.position.y = Math.sin(t * 0.2) * 0.3;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#1A3626" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Seed() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.12;
    ref.current.rotation.z = Math.sin(t * 0.15) * 0.1;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.9}>
      <mesh ref={ref} scale={1.35} position={[2.9, 1.0, -0.5]}>
        <sphereGeometry args={[1, 96, 96]} />
        <MeshDistortMaterial
          color="#1A3626"
          distort={0.42}
          speed={1.4}
          roughness={0.35}
          metalness={0.05}
          opacity={0.9}
          transparent
        />
      </mesh>
    </Float>
  );
}

export default function SeedCanvas() {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} color="#D48924" />
        <directionalLight position={[-5, -3, 2]} intensity={0.6} color="#2f4c3a" />
        {!reduce && <Seed />}
        <Spores count={reduce ? 120 : 240} />
        <fog attach="fog" args={["#F5F3E9", 8, 16]} />
      </Suspense>
    </Canvas>
  );
}
