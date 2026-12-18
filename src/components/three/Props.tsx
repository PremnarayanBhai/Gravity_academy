"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { M, globeTexture, woodTexture } from "./materials";

type V3 = [number, number, number];
type GroupProps = { position?: V3; rotation?: V3; scale?: number };

/* ── Desk ─────────────────────────────────────────────────────────────── */
export const DESK = { width: 2.6, depth: 1.05, centerZ: 0.12 };

export function Desk() {
  const tex = useMemo(() => woodTexture(), []);
  const top = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), [tex]);
  const { width, depth, centerZ } = DESK;
  return (
    <group>
      <RoundedBox args={[width, 0.1, depth]} radius={0.045} smoothness={4} position={[0, -0.05, centerZ]} material={top} />
      {/* soft lighter lip along the front edge */}
      <RoundedBox args={[width - 0.04, 0.04, 0.06]} radius={0.02} position={[0, -0.075, centerZ + depth / 2 - 0.02]} material={M.woodLight} />
      {/* front modesty panel and side legs */}
      <RoundedBox args={[width - 0.3, 0.5, 0.07]} radius={0.03} position={[0, -0.34, centerZ + depth / 2 - 0.12]} material={M.wood} />
      <RoundedBox args={[width - 0.55, 0.3, 0.04]} radius={0.02} position={[0, -0.33, centerZ + depth / 2 - 0.08]} material={M.woodLight} />
      {[-1, 1].map((s) => (
        <RoundedBox key={s} args={[0.1, 0.72, depth - 0.12]} radius={0.04} position={[s * (width / 2 - 0.16), -0.42, centerZ]} material={M.woodDark} />
      ))}
      {/* gold inlay stripe on the panel: a quiet brand detail */}
      <mesh position={[0, -0.155, centerZ + depth / 2 - 0.08]} material={M.gold}>
        <boxGeometry args={[width - 0.55, 0.03, 0.01]} />
      </mesh>
    </group>
  );
}

/* ── Pencil (tip at origin, body along +Y) ───────────────────────────── */
export function Pencil({ length = 0.3, body = M.gold, ...g }: GroupProps & { length?: number; body?: THREE.Material }) {
  const r = 0.014;
  const bodyLen = length - 0.09;
  return (
    <group {...g}>
      <mesh position={[0, 0.012, 0]} material={M.graphite}>
        <coneGeometry args={[r * 0.35, 0.024, 8]} />
      </mesh>
      <mesh position={[0, 0.042, 0]} material={M.woodLight}>
        <cylinderGeometry args={[r * 0.35, r, 0.04, 6]} />
      </mesh>
      <mesh position={[0, 0.062 + bodyLen / 2, 0]} material={body}>
        <cylinderGeometry args={[r, r, bodyLen, 6]} />
      </mesh>
      <mesh position={[0, 0.062 + bodyLen + 0.012, 0]} material={M.metal}>
        <cylinderGeometry args={[r * 1.05, r * 1.05, 0.024, 10]} />
      </mesh>
      <mesh position={[0, 0.062 + bodyLen + 0.032, 0]} material={M.eraser}>
        <capsuleGeometry args={[r, 0.008, 4, 10]} />
      </mesh>
    </group>
  );
}

/* ── Books ────────────────────────────────────────────────────────────── */
export function Book({ size = [0.4, 0.07, 0.3], cover = M.indigo, ...g }: GroupProps & { size?: V3; cover?: THREE.Material }) {
  const [w, h, d] = size;
  return (
    <group {...g}>
      <RoundedBox args={[w, h, d]} radius={0.012} smoothness={2} material={cover} />
      <mesh position={[0.012, 0, 0]} material={M.paper}>
        <boxGeometry args={[w - 0.012, h * 0.72, d - 0.03]} />
      </mesh>
    </group>
  );
}

export function BookStack(g: GroupProps) {
  return (
    <group {...g}>
      <Book size={[0.46, 0.075, 0.32]} cover={M.indigo} position={[0, 0.0375, 0]} rotation={[0, 0.06, 0]} />
      <Book size={[0.42, 0.065, 0.3]} cover={M.gold} position={[0.01, 0.108, 0.005]} rotation={[0, -0.12, 0]} />
      <Book size={[0.38, 0.06, 0.27]} cover={M.mist} position={[-0.005, 0.17, 0]} rotation={[0, 0.2, 0]} />
      <Book size={[0.33, 0.05, 0.24]} cover={M.coral} position={[0.01, 0.225, 0.01]} rotation={[0, 0.04, 0]} />
    </group>
  );
}

/** Open book / notebook lying flat; pages meet at a spine along local Z. */
export function OpenBook({ pageMat, cover = M.indigo, ...g }: GroupProps & { pageMat: THREE.Material; cover?: THREE.Material }) {
  return (
    <group {...g}>
      <RoundedBox args={[0.52, 0.012, 0.34]} radius={0.005} position={[0, 0.006, 0]} material={cover} />
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.123, 0.02, 0]} rotation={[0, 0, s * -0.05]} material={pageMat}>
          <boxGeometry args={[0.245, 0.014, 0.32]} />
        </mesh>
      ))}
    </group>
  );
}

export function PencilHolder(g: GroupProps) {
  return (
    <group {...g}>
      <mesh position={[0, 0.085, 0]} material={M.indigo}>
        <cylinderGeometry args={[0.07, 0.064, 0.17, 24]} />
      </mesh>
      <mesh position={[0, 0.171, 0]} material={M.gold}>
        <torusGeometry args={[0.067, 0.008, 8, 24]} />
      </mesh>
      <Pencil position={[0.02, 0.36, 0.01]} rotation={[Math.PI, 0, 0.18]} body={M.gold} length={0.3} />
      <Pencil position={[-0.025, 0.33, -0.01]} rotation={[Math.PI, 0, -0.22]} body={M.coral} length={0.28} />
      <Pencil position={[0.0, 0.35, 0.03]} rotation={[Math.PI + 0.2, 0, 0.02]} body={M.mist} length={0.3} />
    </group>
  );
}

export function Globe({ animate = true, ...g }: GroupProps & { animate?: boolean }) {
  const tex = useMemo(() => globeTexture(), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }), [tex]);
  const ball = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (animate && ball.current) ball.current.rotation.y += Math.min(dt, 0.05) * 0.35;
  });
  return (
    <group {...g}>
      <mesh position={[0, 0.015, 0]} material={M.gold}>
        <cylinderGeometry args={[0.1, 0.12, 0.03, 32]} />
      </mesh>
      <mesh position={[0, 0.07, 0]} material={M.goldDeep}>
        <cylinderGeometry args={[0.012, 0.012, 0.08, 8]} />
      </mesh>
      <group position={[0, 0.25, 0]} rotation={[0, 0, 0.4]}>
        <mesh ref={ball} material={mat}>
          <sphereGeometry args={[0.15, 40, 24]} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} material={M.goldDeep}>
          <torusGeometry args={[0.172, 0.009, 8, 40, Math.PI * 1.25]} />
        </mesh>
      </group>
    </group>
  );
}

export function DeskLamp(g: GroupProps) {
  return (
    <group {...g}>
      <mesh position={[0, 0.02, 0]} material={M.gold}>
        <cylinderGeometry args={[0.11, 0.13, 0.04, 32]} />
      </mesh>
      <mesh position={[0, 0.2, -0.04]} rotation={[-0.25, 0, 0]} material={M.gold}>
        <capsuleGeometry args={[0.018, 0.34, 4, 10]} />
      </mesh>
      <mesh position={[0, 0.37, -0.085]} material={M.goldDeep}>
        <sphereGeometry args={[0.03, 16, 12]} />
      </mesh>
      <mesh position={[0, 0.43, 0.02]} rotation={[1.0, 0, 0]} material={M.gold}>
        <capsuleGeometry args={[0.017, 0.15, 4, 10]} />
      </mesh>
      <group position={[0, 0.47, 0.11]} rotation={[2.1, 0, 0]}>
        <mesh material={M.gold}>
          <cylinderGeometry args={[0.06, 0.13, 0.15, 28, 1, true]} />
        </mesh>
        <mesh position={[0, -0.04, 0]} material={M.bulb}>
          <sphereGeometry args={[0.045, 16, 12]} />
        </mesh>
      </group>
      <pointLight position={[0, 0.38, 0.22]} color="#ffd48a" intensity={0.9} distance={1.6} decay={2} />
    </group>
  );
}

export function Backpack(g: GroupProps) {
  return (
    <group {...g}>
      <RoundedBox args={[0.44, 0.56, 0.26]} radius={0.11} smoothness={4} position={[0, 0.28, 0]} material={M.indigo} />
      <RoundedBox args={[0.34, 0.22, 0.1]} radius={0.05} smoothness={3} position={[0, 0.17, 0.14]} material={M.indigoDeep} />
      <mesh position={[0, 0.275, 0.185]} material={M.gold}>
        <boxGeometry args={[0.26, 0.016, 0.012]} />
      </mesh>
      <mesh position={[0.1, 0.272, 0.195]} material={M.gold}>
        <sphereGeometry args={[0.018, 10, 8]} />
      </mesh>
      <mesh position={[0, 0.58, 0]} rotation={[0, 0, 0]} material={M.indigoDeep}>
        <torusGeometry args={[0.06, 0.014, 8, 20, Math.PI]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.205, 0.3, -0.02]} material={M.gold}>
          <boxGeometry args={[0.025, 0.4, 0.06]} />
        </mesh>
      ))}
      {/* round G patch */}
      <mesh position={[0, 0.42, 0.13]} rotation={[0, 0, 0]} material={M.gold}>
        <cylinderGeometry args={[0.05, 0.05, 0.012, 24]} />
      </mesh>
    </group>
  );
}

/* ── Floating, gently animated objects ───────────────────────────────── */
function useBob(ref: React.RefObject<THREE.Group | null>, base: V3, amp = 0.06, speed = 0.8, spin = 0.2, animate = true) {
  useFrame(({ clock }) => {
    if (!animate || !ref.current) return;
    const t = clock.elapsedTime * speed + base[0] * 3;
    ref.current.position.y = base[1] + Math.sin(t) * amp;
    ref.current.rotation.y += spin * 0.01;
    ref.current.rotation.z = Math.sin(t * 0.7) * 0.08;
  });
}

export function GradCap({ position = [0, 0, 0], animate = true, scale = 1 }: { position?: V3; animate?: boolean; scale?: number }) {
  const ref = useRef<THREE.Group>(null);
  useBob(ref, position, 0.07, 0.7, 0.25, animate);
  return (
    <group ref={ref} position={position} scale={scale} rotation={[0.25, 0.6, 0]}>
      <RoundedBox args={[0.46, 0.035, 0.46]} radius={0.012} rotation={[0, Math.PI / 4, 0]} material={M.navy} />
      <mesh position={[0, -0.075, 0]} material={M.navy}>
        <cylinderGeometry args={[0.15, 0.17, 0.13, 28]} />
      </mesh>
      <mesh position={[0, 0.025, 0]} material={M.gold}>
        <sphereGeometry args={[0.022, 12, 10]} />
      </mesh>
      <mesh position={[0.13, -0.03, 0.13]} rotation={[0, 0, 0.1]} material={M.gold}>
        <cylinderGeometry args={[0.006, 0.006, 0.18, 6]} />
      </mesh>
      <mesh position={[0.14, -0.13, 0.13]} material={M.gold}>
        <coneGeometry args={[0.025, 0.07, 10]} />
      </mesh>
    </group>
  );
}

export function FloatingBook({ position = [0, 0, 0], animate = true, cover = M.indigo }: { position?: V3; animate?: boolean; cover?: THREE.Material }) {
  const ref = useRef<THREE.Group>(null);
  useBob(ref, position, 0.08, 0.9, 0.15, animate);
  return (
    <group ref={ref} position={position} rotation={[0.5, -0.4, 0.1]}>
      {[-1, 1].map((s) => (
        <group key={s} rotation={[0, 0, s * 0.42]}>
          <RoundedBox args={[0.24, 0.014, 0.32]} radius={0.006} position={[s * 0.12, 0, 0]} material={cover} />
          <mesh position={[s * 0.115, 0.012, 0]} material={M.paper}>
            <boxGeometry args={[0.22, 0.014, 0.3]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Folded paper-plane geometry pointing along +X. */
export function usePlaneGeometry() {
  return useMemo(() => {
    const g = new THREE.BufferGeometry();
    // nose, tail-left-wing, tail-centre (keel), tail-right-wing, keel bottom
    const v = [
      0.26, 0, 0, -0.2, 0.01, 0.17, -0.16, 0.0, 0,
      0.26, 0, 0, -0.16, 0.0, 0, -0.2, 0.01, -0.17,
      0.26, 0, 0, -0.16, 0.0, 0, -0.18, -0.07, 0,
    ];
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    return g;
  }, []);
}

export function PaperPlane({ animate = true, radius = [2.0, 0.35, 1.1] as V3, center = [0, 1.55, -0.6] as V3, speed = 0.18 }) {
  const ref = useRef<THREE.Group>(null);
  const geo = usePlaneGeometry();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#fff27a", roughness: 0.6, side: THREE.DoubleSide }), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const place = (t: number, target: THREE.Vector3) =>
    target.set(center[0] + Math.cos(t) * radius[0], center[1] + Math.sin(t * 2) * radius[1] * 0.5 + Math.sin(t) * 0.12, center[2] + Math.sin(t) * radius[2]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (animate ? clock.elapsedTime : 2) * speed;
    place(t, ref.current.position);
    place(t + 0.02, tmp);
    ref.current.lookAt(tmp);
    ref.current.rotateY(-Math.PI / 2);
    ref.current.rotateX(-0.35);
  });
  return (
    <group ref={ref}>
      <mesh geometry={geo} material={mat} />
    </group>
  );
}

function Plus({ mat }: { mat: THREE.Material }) {
  return (
    <group>
      <RoundedBox args={[0.16, 0.045, 0.045]} radius={0.018} material={mat} />
      <RoundedBox args={[0.045, 0.16, 0.045]} radius={0.018} material={mat} />
    </group>
  );
}
function Divide({ mat }: { mat: THREE.Material }) {
  return (
    <group>
      <RoundedBox args={[0.16, 0.04, 0.04]} radius={0.016} material={mat} />
      <mesh position={[0, 0.065, 0]} material={mat}>
        <sphereGeometry args={[0.024, 12, 10]} />
      </mesh>
      <mesh position={[0, -0.065, 0]} material={mat}>
        <sphereGeometry args={[0.024, 12, 10]} />
      </mesh>
    </group>
  );
}
function Equals({ mat }: { mat: THREE.Material }) {
  return (
    <group>
      <RoundedBox args={[0.16, 0.04, 0.04]} radius={0.016} position={[0, 0.035, 0]} material={mat} />
      <RoundedBox args={[0.16, 0.04, 0.04]} radius={0.016} position={[0, -0.035, 0]} material={mat} />
    </group>
  );
}
function Star({ mat }: { mat: THREE.Material }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.04 : 0.09;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
    g.center();
    return g;
  }, []);
  return <mesh geometry={geo} material={mat} />;
}
function Triangle({ mat }: { mat: THREE.Material }) {
  return (
    <mesh material={mat} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.07, 0.018, 8, 3]} />
    </mesh>
  );
}

const SYMBOLS = { plus: Plus, divide: Divide, equals: Equals, star: Star, triangle: Triangle } as const;

export function Symbol3D({ kind, position, mat, animate = true, scale = 1 }: { kind: keyof typeof SYMBOLS; position: V3; mat: THREE.Material; animate?: boolean; scale?: number }) {
  const ref = useRef<THREE.Group>(null);
  useBob(ref, position, 0.05, 0.6 + position[0] * 0.05, 0.6, animate);
  const C = SYMBOLS[kind];
  return (
    <group ref={ref} position={position} scale={scale}>
      <C mat={mat} />
    </group>
  );
}

/** Decorative orbit ring with a small planet travelling along it. */
export function OrbitRing({ radius = 2, tilt = [1.3, 0, 0.25] as V3, y = 0.5, speed = 0.25, animate = true, gold = false }) {
  const dot = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!dot.current) return;
    const t = (animate ? clock.elapsedTime : 1.2) * speed;
    dot.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
  });
  return (
    <group position={[0, y, -0.6]} rotation={tilt}>
      <mesh material={gold ? M.ringGold : M.ring}>
        <torusGeometry args={[radius, 0.006, 6, 160]} />
      </mesh>
      <mesh ref={dot} material={gold ? M.indigo : M.gold}>
        <sphereGeometry args={[0.045, 16, 12]} />
      </mesh>
    </group>
  );
}

/** Pencil drifting slowly on a wide orbit behind the characters. */
export function OrbitingPencil({ animate = true }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (animate ? clock.elapsedTime : 3.5) * 0.22;
    ref.current.position.set(Math.cos(t) * 1.75, 1.05 + Math.sin(t * 1.3) * 0.25, -1.1 + Math.sin(t) * 0.25);
    ref.current.rotation.set(0.4, 0, t + Math.PI * 0.7);
  });
  return (
    <group ref={ref}>
      <Pencil length={0.42} body={M.indigo} />
    </group>
  );
}
