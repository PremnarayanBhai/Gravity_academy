"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { M } from "./materials";
import { BookStack, FloatingBook, GradCap, OrbitRing, PaperPlane, PencilHolder, Symbol3D, Globe } from "./Props";
import type { SceneQuality } from "./StudyScene";

type Props = { animate: boolean; track: boolean; quality: SceneQuality; eventSource?: React.RefObject<HTMLElement | null>; onReady?: () => void };

function Composition({ animate, track, quality }: Omit<Props, "eventSource" | "onReady">) {
  const g = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const dist = Math.max(1.12 / halfH, 1.45 / (halfH * (size.width / size.height)));
    cam.position.set(0, 0.6 + dist * 0.28, dist);
    cam.lookAt(0, 0.55, 0);
  }, [camera, size]);
  useFrame((state) => {
    if (!g.current) return;
    const t = animate ? state.clock.elapsedTime : 0;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, (track ? state.pointer.x * 0.15 : 0) + Math.sin(t * 0.25) * 0.08, 0.05);
  });
  return (
    <>
      <hemisphereLight args={["#ffffff", "#cbc8ee", 1.4]} />
      <directionalLight position={[-3, 5, 4]} intensity={2} color="#fff4e2" />
      <directionalLight position={[3, 2.5, -4]} intensity={1.5} color="#c9cbff" />
      <group ref={g}>
        <BookStack position={[-0.15, 0, 0]} rotation={[0, 0.5, 0]} />
        <group position={[-0.15, 0.27, 0]} rotation={[0, -0.3, 0]}>
          <BookStack scale={0.85} />
        </group>
        <PencilHolder position={[0.55, 0, 0.15]} />
        <Globe position={[-0.75, 0, 0.25]} animate={animate} />
        <GradCap position={[0.05, 1.35, 0]} animate={animate} scale={1.6} />
        <FloatingBook position={[0.95, 1.05, -0.2]} animate={animate} cover={M.indigo} />
        <FloatingBook position={[-1.0, 1.3, -0.3]} animate={animate} cover={M.gold} />
        <PaperPlane animate={animate} radius={[1.5, 0.3, 0.9]} center={[0, 1.0, -0.2]} speed={0.25} />
        <OrbitRing radius={1.45} y={0.65} tilt={[1.25, 0, 0.2]} speed={0.3} animate={animate} />
        {quality === "high" && (
          <>
            <Symbol3D kind="plus" position={[1.25, 1.7, -0.6]} mat={M.indigo} animate={animate} />
            <Symbol3D kind="star" position={[-1.35, 0.6, -0.3]} mat={M.gold} animate={animate} />
            <Symbol3D kind="divide" position={[1.35, 0.35, -0.2]} mat={M.mist} animate={animate} />
          </>
        )}
        <ContactShadows position={[0, 0, 0]} scale={4} resolution={256} far={1.2} blur={2.2} opacity={0.4} color="#1b1d55" frames={1} />
      </group>
    </>
  );
}

export default function CoursesScene({ animate, track, quality, eventSource, onReady }: Props) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={quality === "high" ? [1, 2] : [1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      camera={{ fov: 28, position: [0, 1.5, 6], near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping }}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <Composition animate={animate} track={track} quality={quality} />
    </Canvas>
  );
}
