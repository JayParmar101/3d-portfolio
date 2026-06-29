"use client";
import { Float, MeshTransmissionMaterial, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function Camera({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, pointer }, delta) => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = scrollY / max;
    const y = .3 - progress * 7.5;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, reduced ? 0 : pointer.x * .35 + Math.sin(progress * 12) * .45, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 3, delta);
    camera.lookAt(0, y, 0);
  });
  return null;
}
function Crystal({ position, color, size }: { position: [number, number, number]; color: string; size: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ref.current) { ref.current.rotation.x += delta * .08; ref.current.rotation.y += delta * .12; } });
  return <Float speed={1.4} rotationIntensity={.35}><mesh ref={ref} position={position} scale={size}><icosahedronGeometry args={[1, 1]} /><MeshTransmissionMaterial color={color} transmission={.88} roughness={.16} thickness={1.4} /></mesh></Float>;
}
export function JourneyCanvas() {
  const reduced = useReducedMotion();
  return <div className="world" aria-hidden><Canvas dpr={[1, 1.5]} camera={{ position: [0, .3, 7], fov: 45 }} gl={{ powerPreference: "high-performance" }}><fog attach="fog" args={["#05090d", 6, 15]} /><ambientLight intensity={.35} /><pointLight position={[3, 2, 4]} intensity={30} color="#62b5ff" /><pointLight position={[-3, -5, 2]} intensity={24} color="#ff9a62" /><Stars radius={35} depth={15} count={700} factor={2} fade /><Sparkles count={70} scale={[9, 12, 7]} size={1.2} speed={.25} /><Crystal position={[2.8, 0, -1.5]} color="#8ad8ff" size={.55} /><Crystal position={[-2.8, -2.4, -.5]} color="#f9b572" size={.42} /><Crystal position={[2.5, -4.8, -1]} color="#b89cff" size={.7} /><Crystal position={[-2.2, -7.2, -1]} color="#7ce4c1" size={.5} /><gridHelper args={[18, 22, "#274968", "#10202d"]} position={[0, -8.4, 0]} /><Camera reduced={reduced} /></Canvas></div>;
}
