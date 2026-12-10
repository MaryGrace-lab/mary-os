"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  MathUtils,
  type Mesh,
  type MeshStandardMaterial,
  type Points,
  type Sprite,
  type SpriteMaterial,
} from "three";
import { OrbFallback } from "./orb-fallback";

const STAR_COUNT = 1400;
const ORB_Y = 0.7;

// Generated once per page load, outside React rendering.
const starPositions = (() => {
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    const radius = 20 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
})();

const targetColour = new Color();

function createGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.45)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  return new CanvasTexture(canvas);
}

function Starfield() {
  const stars = useRef<Points>(null);

  useFrame((_, delta) => {
    if (stars.current) stars.current.rotation.y += delta * 0.012;
  });

  return (
    <points ref={stars}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.12} sizeAttenuation color="#ffffff" transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}

type OrbProps = { colour: string; exploding: boolean };

function Orb({ colour, exploding }: OrbProps) {
  const core = useRef<Mesh>(null);
  const coreMaterial = useRef<MeshStandardMaterial>(null);
  const halo = useRef<Sprite>(null);
  const haloMaterial = useRef<SpriteMaterial>(null);
  const glowTexture = useMemo(() => createGlowTexture(), []);

  useFrame((state, delta) => {
    if (!core.current || !coreMaterial.current || !halo.current || !haloMaterial.current) return;

    targetColour.set(colour);
    const blend = 1 - Math.exp(-delta * 6);
    coreMaterial.current.color.lerp(targetColour, blend);
    coreMaterial.current.emissive.lerp(targetColour, blend);
    haloMaterial.current.color.lerp(targetColour, blend);

    const breathing = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.04;
    const scale = MathUtils.damp(core.current.scale.x, exploding ? 18 : breathing, exploding ? 2.6 : 6, delta);
    core.current.scale.setScalar(scale);
    core.current.rotation.y += delta * 0.25;
    halo.current.scale.setScalar(scale * 4.2);
  });

  return (
    <group position={[0, ORB_Y, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1, 12]} />
        <meshStandardMaterial ref={coreMaterial} emissiveIntensity={1.1} roughness={0.35} metalness={0.1} />
      </mesh>
      <sprite ref={halo}>
        <spriteMaterial
          ref={haloMaterial}
          map={glowTexture}
          blending={AdditiveBlending}
          transparent
          depthWrite={false}
          opacity={0.9}
        />
      </sprite>
    </group>
  );
}

export function OrbScene({ colour, exploding }: OrbProps) {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      fallback={<OrbFallback colour={colour} />}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 5, 6]} intensity={60} />
      <Starfield />
      <Orb colour={colour} exploding={exploding} />
    </Canvas>
  );
}
