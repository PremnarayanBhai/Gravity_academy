"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { M } from "./materials";
import { StudentCharacter, DESK_Y } from "./StudentCharacter";
import { Backpack, BookStack, Desk, DeskLamp, FloatingBook, Globe, GradCap, OrbitRing, OrbitingPencil, PaperPlane, PencilHolder, Symbol3D } from "./Props";

export type SceneQuality = "high" | "low";

type Props = {
  animate: boolean;
  track: boolean;
  quality: SceneQuality;
  eventSource?: React.RefObject<HTMLElement | null>;
  onReady?: () => void;
};

function Scene({ animate, track, quality }: Omit<Props, "eventSource" | "onReady">) {
  const high = quality === "high";
  const parallax = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!parallax.current) return;
    const tx = track ? state.pointer.x * 0.1 : 0;
    const ty = track ? -state.pointer.y * 0.035 : 0;
    parallax.current.rotation.y = THREE.MathUtils.lerp(parallax.current.rotation.y, tx, 0.04);
    parallax.current.rotation.x = THREE.MathUtils.lerp(parallax.current.rotation.x, ty, 0.04);
  });
  const charY = -DESK_Y;
  return (
    <>
      <hemisphereLight args={["#ffffff", "#cbc8ee", 1.35]} />
      <directionalLight position={[-3, 5, 4]} intensity={2.1} color="#fff4e2" />
      <directionalLight position={[3.5, 2.5, -4]} intensity={1.7} color="#c9cbff" />
      <directionalLight position={[0, -2, 3]} intensity={0.25} color="#ffe9b0" />

      <group ref={parallax}>
        <group position={[0, 0, 0]}>
          <Desk />
          <StudentCharacter variant="boy" position={[-0.56, charY, -0.64]} rotationY={0.1} animate={animate} track={track} />
          <StudentCharacter variant="girl" position={[0.56, charY, -0.64]} rotationY={-0.12} animate={animate} track={false} phase={2.3} />

          <BookStack position={[-1.02, 0, 0.22]} rotation={[0, 0.3, 0]} />
          <PencilHolder position={[0.0, 0, -0.22]} />
          <Globe position={[1.05, 0, 0.1]} animate={animate} />
          <DeskLamp position={[-1.02, 0, -0.26]} rotation={[0, 0.55, 0]} />
          <Backpack position={[1.55, -0.78, 0.45]} rotation={[0, -0.5, 0]} />

          <ContactShadows position={[0, 0.002, 0.12]} scale={[2.6, 1.05]} resolution={high ? 512 : 256} far={0.5} blur={1.6} opacity={0.55} color="#3a2410" frames={animate && high ? Infinity : 1} />
          <ContactShadows position={[0, -0.78, 0.2]} scale={[5, 2.4]} resolution={256} far={1.2} blur={2.6} opacity={0.42} color="#1b1d55" frames={1} />
        </group>

        {/* Floating learning objects */}
        <GradCap position={[-1.45, 1.45, -0.35]} animate={animate} />
        <FloatingBook position={[1.5, 1.3, -0.4]} animate={animate} cover={M.gold} />
        <PaperPlane animate={animate} />
        <OrbitRing radius={2.05} y={-0.15} tilt={[1.38, 0, 0.12]} speed={0.22} animate={animate} />
        {high && (
          <>
            <OrbitRing radius={1.55} y={1.62} tilt={[1.3, 0, -0.18]} speed={-0.3} animate={animate} gold />
            <OrbitingPencil animate={animate} />
            <Symbol3D kind="plus" position={[-0.95, 1.6, -0.9]} mat={M.indigo} animate={animate} />
            <Symbol3D kind="divide" position={[0.95, 1.75, -1.0]} mat={M.mist} animate={animate} />
            <Symbol3D kind="equals" position={[1.9, 0.6, -0.6]} mat={M.indigo} animate={animate} scale={0.9} />
            <Symbol3D kind="triangle" position={[-2.0, 0.75, -0.7]} mat={M.gold} animate={animate} />
            <Symbol3D kind="star" position={[0.05, 1.95, -1.2]} mat={M.gold} animate={animate} />
            <Symbol3D kind="star" position={[-1.95, 1.35, -0.2]} mat={M.sun} animate={animate} scale={0.7} />
          </>
        )}
      </group>
    </>
  );
}

export default function StudyScene({ animate, track, quality, eventSource, onReady }: Props) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={quality === "high" ? [1, 2] : [1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      camera={{ fov: 26, position: [0, 1.5, 7], near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping }}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <Framing />
      <Scene animate={animate} track={track} quality={quality} />
    </Canvas>
  );
}

function Framing() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    // Fit ~4.3 units wide and ~3.3 tall
    const dist = Math.max(1.4 / halfH, 1.85 / (halfH * aspect));
    cam.position.set(0, 0.5 + dist * 0.36, dist);
    cam.lookAt(0, 0.42, 0);
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

