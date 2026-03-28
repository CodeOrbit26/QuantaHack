'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload, PointMaterial, Points, Float } from '@react-three/drei';
import * as THREE from 'three';

// ─── Morphing presets ─────────────────────────────────────────────────────────
// Each preset defines 3 ring rotation vectors and a scale factor.
// We cycle through them and LERP between them for the morphing effect.
const PRESETS = [
  { rotations: [[Math.PI / 2, 0, 0], [0, Math.PI / 3, 0], [0, -Math.PI / 3, 0]],    scale: 1.0 },
  { rotations: [[0, 0, 0], [Math.PI / 2, 0, Math.PI / 4], [0, Math.PI / 2, 0]],       scale: 0.85 },
  { rotations: [[Math.PI / 4, Math.PI / 4, 0], [0, Math.PI / 2, Math.PI / 2], [-Math.PI / 4, 0, Math.PI / 4]], scale: 1.0 },
  { rotations: [[0, 0, Math.PI / 2], [Math.PI / 3, 0, Math.PI / 3], [Math.PI / 2, Math.PI / 4, 0]], scale: 0.9 },
];

// ─── Static ring particle data (generated at module scope — pure) ────────────
function buildRingPositions(radius: number, tube: number, segs: number, wSegs: number) {
  const pts: number[] = [];
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < wSegs; j++) {
      const u = (i / segs) * Math.PI * 2;
      const v = (j / wSegs) * Math.PI * 2;
      const jitter = 0.15;
      pts.push(
        (radius + tube * Math.cos(v)) * Math.cos(u) + (Math.random() - 0.5) * jitter,
        (radius + tube * Math.cos(v)) * Math.sin(u) + (Math.random() - 0.5) * jitter,
        tube * Math.sin(v) + (Math.random() - 0.5) * jitter,
      );
    }
  }
  return new Float32Array(pts);
}

function buildSpherePositions(count: number, spread: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    const r = spread * Math.cbrt(Math.random());
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i]     = r * Math.sin(phi) * Math.cos(theta);
    pos[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i + 2] = r * Math.cos(phi);
  }
  return pos;
}

// Smaller radius: 3.5 instead of 5.5
const RING_POSITIONS = [
  buildRingPositions(3.5, 0.12, 180, 12),
  buildRingPositions(3.5, 0.12, 180, 12),
  buildRingPositions(3.5, 0.12, 180, 12),
];
const SPHERE_DATA = buildSpherePositions(1800, 14);

// ─── Ring component ────────────────────────────────────────────────────────────
const AtomRing = ({
  positions,
  ringIndex,
  selfSpin,
}: {
  positions: Float32Array;
  ringIndex: number;
  selfSpin: number;
}) => {
  const ref = useRef<THREE.Points>(null);
  // Track current morphed rotation
  const currentRot = useRef(new THREE.Euler());
  const presetIndex = useRef(0);
  const morphProgress = useRef(0);

  useFrame((_s, delta) => {
    if (!ref.current) return;

    // Advance morph progress (each preset lasts 3s, transition takes 1.5s)
    morphProgress.current += delta / 3;
    if (morphProgress.current >= 1) {
      morphProgress.current = 0;
      presetIndex.current = (presetIndex.current + 1) % PRESETS.length;
    }

    const fromPreset = PRESETS[presetIndex.current];
    const toPreset   = PRESETS[(presetIndex.current + 1) % PRESETS.length];
    // Use smooth-step easing for the morph
    const t = morphProgress.current;
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const fromRot = fromPreset.rotations[ringIndex] as [number, number, number];
    const toRot   = toPreset.rotations[ringIndex]   as [number, number, number];

    currentRot.current.x = THREE.MathUtils.lerp(fromRot[0], toRot[0], ease);
    currentRot.current.y = THREE.MathUtils.lerp(fromRot[1], toRot[1], ease);
    currentRot.current.z = THREE.MathUtils.lerp(fromRot[2], toRot[2], ease) + (_s.clock.elapsedTime * selfSpin);

    ref.current.rotation.copy(currentRot.current);

    // Morph scale between presets
    const fromScale = fromPreset.scale;
    const toScale   = toPreset.scale;
    const s = THREE.MathUtils.lerp(fromScale, toScale, ease);
    ref.current.scale.setScalar(s);
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ef4444"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

// ─── Ambient particle field ───────────────────────────────────────────────────
const QuantumField = () => {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => SPHERE_DATA, []);
  useFrame((_s, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta / 12;
    ref.current.rotation.x -= delta / 18;
  });
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#dc2626" size={0.025} sizeAttenuation depthWrite={false} opacity={0.3} blending={THREE.AdditiveBlending} />
    </Points>
  );
};

// ─── Central octahedron core ──────────────────────────────────────────────────
const Core = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.6;
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.3;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={ref} scale={[0.55, 1.1, 0.55]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#ffffff" wireframe />
        <mesh scale={[0.8, 0.8, 0.8]}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#dc2626" transparent opacity={0.45} blending={THREE.AdditiveBlending} />
        </mesh>
      </mesh>
    </Float>
  );
};

// ─── Whole scene with mouse parallax ─────────────────────────────────────────
const AtomSystem = () => {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    const tx = (state.pointer.x * Math.PI) / 10;
    const ty = (state.pointer.y * Math.PI) / 10;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, tx, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -ty, 0.04);
  });
  return (
    <group ref={groupRef}>
      <Core />
      {RING_POSITIONS.map((pos, i) => (
        <AtomRing key={i} positions={pos} ringIndex={i} selfSpin={[0.004, -0.006, 0.005][i]} />
      ))}
      <QuantumField />
    </group>
  );
};

// ─── Exported component ───────────────────────────────────────────────────────
export default function AtomParticles() {
  return (
    <div className="absolute inset-0 z-0 bg-background overflow-hidden">
      {/* Ambient red glow orbs — smaller to match smaller atom */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-900/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-red-700/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none animate-pulse" />
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} className="w-full h-full opacity-85">
        <AtomSystem />
        <Preload all />
      </Canvas>
    </div>
  );
}
