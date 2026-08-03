import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function FilmReel() {
  const ref = useRef<Group>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * 0.35;
  });
  return (
    <group ref={ref} position={[1.6, -0.5, 0]} rotation={[0.5, 0.3, 0]} scale={0.9}>
      <mesh>
        <torusGeometry args={[0.9, 0.09, 16, 64]} />
        <meshStandardMaterial color="#F97316" metalness={0.9} roughness={0.25} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 5]} position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 0.05, 0.05]} />
          <meshStandardMaterial color="#FFB84D" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function CameraBody() {
  return (
    <group position={[-1.3, 0.35, 0]} rotation={[0.2, -0.6, 0.05]}>
      <mesh>
        <boxGeometry args={[1.5, 0.95, 1]} />
        <meshStandardMaterial color="#0F172A" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.4, 0.7, 40]} />
        <meshStandardMaterial color="#111827" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[1.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.06, 40]} />
        <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.55} metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[-0.35, 0.72, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.16, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.4, 0.72, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.16, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.5} />
      <spotLight position={[5, 6, 5]} angle={0.5} penumbra={1} intensity={90} color="#FFB84D" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#F97316" />
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.1}>
        <CameraBody />
      </Float>
      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={1.4}>
        <FilmReel />
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}