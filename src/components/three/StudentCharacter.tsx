"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { M, linedPaperTexture, printedPageTexture, skinMaterial, skinShade } from "./materials";
import { OpenBook, Pencil } from "./Props";

/*
 * Original stylised student characters built from smooth primitives (clay look).
 * Character-local frame: origin at the hips, facing +Z. The desk top sits at local y = DESK_Y.
 * Arms are solved each frame with a two-bone IK so hands stay exactly on the notebook / book.
 */

type V3 = [number, number, number];
export type Variant = "boy" | "girl";

export const DESK_Y = 0.36;
const L1 = 0.3; // upper arm
const L2 = 0.3; // forearm
const UP = new THREE.Vector3(0, 1, 0);

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Two-bone IK: returns elbow and (reachable) wrist for shoulder S → target T, bending toward `pole`. */
function solveArm(S: THREE.Vector3, T: THREE.Vector3, pole: THREE.Vector3, elbow: THREE.Vector3, wrist: THREE.Vector3) {
  const dir = T.clone().sub(S);
  const dist = Math.min(Math.max(dir.length(), 0.05), L1 + L2 - 0.002);
  dir.normalize();
  const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const bend = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  elbow.copy(S).addScaledVector(dir, a).addScaledVector(bend, h);
  wrist.copy(S).addScaledVector(dir, dist);
}

function alignY(obj: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) {
  obj.position.copy(from);
  obj.quaternion.setFromUnitVectors(UP, to.clone().sub(from).normalize());
}

/* ── Body parts ─────────────────────────────────────────────────────── */

function Hand({ skin, grip = false }: { skin: THREE.Material; grip?: boolean }) {
  // Local +Y runs along the forearm; local +Z points to the palm side (down when resting).
  const fingers = [-0.033, -0.011, 0.011, 0.032];
  return (
    <group>
      <mesh position={[0, 0.045, 0]} scale={[0.058, 0.062, 0.034]} material={skin}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      {fingers.map((x, i) => (
        <mesh
          key={x}
          position={[x, grip ? 0.09 : 0.1 - Math.abs(i - 1.5) * 0.006, grip ? 0.025 : 0.012]}
          rotation={[grip ? 1.1 : 0.35, 0, x * -2]}
          material={skin}
        >
          <capsuleGeometry args={[0.0125, grip ? 0.03 : 0.04, 4, 8]} />
        </mesh>
      ))}
      <mesh position={[0.05, 0.05, 0.012]} rotation={[0.5, 0, -0.9]} material={skin}>
        <capsuleGeometry args={[0.014, 0.04, 4, 8]} />
      </mesh>
    </group>
  );
}

function Eye({ side, girl, skin }: { side: 1 | -1; girl: boolean; skin: THREE.Material }) {
  return (
    <group position={[side * 0.105, 0, 0.255]} rotation={[0, side * 0.32, 0]}>
      <mesh scale={[0.058, girl ? 0.068 : 0.062, 0.03]} material={M.eyeWhite}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      <mesh position={[0, -0.016, 0.017]} scale={[0.039, 0.043, 0.02]} material={M.iris}>
        <sphereGeometry args={[1, 18, 12]} />
      </mesh>
      <mesh position={[side * -0.012 + 0.006, 0.0, 0.035]} material={M.glint}>
        <sphereGeometry args={[0.0095, 8, 6]} />
      </mesh>
      {/* relaxed upper eyelid gives a calm, focused expression */}
      <mesh rotation={[0.42, 0, 0]} scale={[0.067, girl ? 0.077 : 0.071, 0.04]} material={skin}>
        <sphereGeometry args={[1, 22, 10, 0, Math.PI * 2, 0, Math.PI * 0.4]} />
      </mesh>
      <mesh position={[0, 0.026, 0.024]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.6]} material={M.brow}>
        <capsuleGeometry args={[0.0055, girl ? 0.07 : 0.06, 4, 8]} />
      </mesh>
      {girl && (
        <mesh position={[side * 0.05, 0.05, 0.008]} rotation={[0, 0, side * -0.7]} material={M.brow}>
          <capsuleGeometry args={[0.007, 0.025, 4, 6]} />
        </mesh>
      )}
    </group>
  );
}

function Face({ skin, girl, mouthRef, eyesRef }: { skin: THREE.Material; girl: boolean; mouthRef: React.RefObject<THREE.Mesh | null>; eyesRef: React.RefObject<THREE.Group | null> }) {
  return (
    <group>
      <group ref={eyesRef} position={[0, 0.03, 0]}>
        <Eye side={-1} girl={girl} skin={skin} />
        <Eye side={1} girl={girl} skin={skin} />
      </group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.11, 0.122, 0.25]} rotation={[0.1, s * 0.3, Math.PI / 2 - s * (girl ? 0.16 : 0.08)]} material={M.brow}>
          <capsuleGeometry args={[girl ? 0.009 : 0.012, 0.065, 4, 8]} />
        </mesh>
      ))}
      <mesh position={[0, -0.045, 0.29]} scale={[0.034, 0.03, 0.03]} material={skin}>
        <sphereGeometry args={[1, 14, 10]} />
      </mesh>
      <mesh ref={mouthRef} position={[0, -0.112, 0.262]} rotation={[0.25, 0, -Math.PI / 2 - Math.PI * 0.32]} material={M.mouth}>
        <torusGeometry args={[0.042, 0.01, 8, 18, Math.PI * 0.64]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.175, -0.065, 0.225]} rotation={[0, s * 0.6, 0]} scale={[0.05, 0.034, 0.01]} material={M.blush}>
          <sphereGeometry args={[1, 14, 10]} />
        </mesh>
      ))}
    </group>
  );
}

function BoyHair() {
  return (
    <group>
      <mesh rotation={[-0.42, 0, 0]} position={[0, 0.015, -0.01]} material={M.hair}>
        <sphereGeometry args={[0.318, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.47]} />
      </mesh>
      {/* soft side-swept fringe */}
      {(
        [
          [-0.18, 0.17, 0.2, 0.1, 0.055, 0.45],
          [-0.09, 0.2, 0.23, 0.11, 0.055, 0.3],
          [0.01, 0.205, 0.235, 0.11, 0.052, 0.12],
          [0.1, 0.195, 0.225, 0.1, 0.05, -0.1],
          [0.19, 0.165, 0.19, 0.09, 0.05, -0.35],
        ] as [number, number, number, number, number, number][]
      ).map(([x, y, z, sx, sy, rz], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.5, 0, rz]} scale={[sx, sy, 0.08]} material={M.hair}>
          <sphereGeometry args={[1, 18, 12]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.275, 0.07, -0.02]} scale={[0.06, 0.13, 0.12]} material={M.hair}>
          <sphereGeometry args={[1, 14, 10]} />
        </mesh>
      ))}
    </group>
  );
}

function GirlHair() {
  const tail = useMemo(
    () =>
      [
        [0.06, 0.3, -0.3, 0.085],
        [0.12, 0.2, -0.36, 0.08],
        [0.17, 0.08, -0.37, 0.074],
        [0.2, -0.04, -0.35, 0.066],
        [0.21, -0.15, -0.31, 0.056],
        [0.2, -0.24, -0.27, 0.044],
      ] as [number, number, number, number][],
    [],
  );
  return (
    <group>
      <mesh rotation={[-0.3, 0, 0]} position={[0, 0.01, -0.01]} material={M.hair}>
        <sphereGeometry args={[0.322, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
      </mesh>
      {/* centre-parted front sweeping to the sides */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.12, 0.2, 0.2]} rotation={[0.55, 0, s * -0.55]} scale={[0.15, 0.07, 0.085]} material={M.hair}>
            <sphereGeometry args={[1, 18, 12]} />
          </mesh>
          <mesh position={[s * 0.262, 0.07, -0.0]} rotation={[0, 0, s * 0.12]} scale={[0.05, 0.14, 0.13]} material={M.hair}>
            <sphereGeometry args={[1, 16, 12]} />
          </mesh>
        </group>
      ))}
      {/* neat ponytail */}
      <mesh position={[0.02, 0.3, -0.25]} rotation={[0.9, 0, 0]} material={M.gold}>
        <torusGeometry args={[0.06, 0.022, 10, 24]} />
      </mesh>
      {tail.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[r, r * 1.25, r]} material={M.hair}>
          <sphereGeometry args={[1, 16, 12]} />
        </mesh>
      ))}
      {/* small hair clip */}
      <mesh position={[0.2, 0.2, 0.19]} rotation={[0.5, 0.3, -0.6]} material={M.gold}>
        <capsuleGeometry args={[0.012, 0.05, 4, 8]} />
      </mesh>
    </group>
  );
}

type GroupRef = React.RefObject<THREE.Group | null>;
function Arm({ u, f, h, grip, skin, shirt, accent }: { u: GroupRef; f: GroupRef; h: GroupRef; grip?: boolean; skin: THREE.Material; shirt: THREE.Material; accent: THREE.Material }) {
  return (
    <>
      <group ref={u}>
        <mesh position={[0, L1 / 2, 0]} material={skin}>
          <capsuleGeometry args={[0.057, L1, 6, 14]} />
        </mesh>
        <mesh position={[0, 0.06, 0]} material={shirt}>
          <capsuleGeometry args={[0.083, 0.1, 6, 16]} />
        </mesh>
        <mesh position={[0, 0.142, 0]} rotation={[Math.PI / 2, 0, 0]} material={accent}>
          <torusGeometry args={[0.078, 0.014, 8, 24]} />
        </mesh>
      </group>
      <group ref={f}>
        <mesh position={[0, L2 / 2, 0]} material={skin}>
          <capsuleGeometry args={[0.051, L2, 6, 14]} />
        </mesh>
      </group>
      <group ref={h}>
        <Hand skin={skin} grip={grip} />
      </group>
    </>
  );
}

/* ── Character ───────────────────────────────────────────────────────── */

type Props = {
  variant: Variant;
  position: V3;
  rotationY?: number;
  animate?: boolean;
  track?: boolean;
  phase?: number;
};

export function StudentCharacter({ variant, position, rotationY = 0, animate = true, track = true, phase = 0 }: Props) {
  const girl = variant === "girl";
  const skinColor = girl ? "#c98b63" : "#b07650";
  const skin = useMemo(() => skinMaterial(skinColor), [skinColor]);
  const skinDark = useMemo(() => skinShade(skinColor), [skinColor]);
  const shirt = girl ? M.gold : M.indigo;
  const accent = girl ? M.indigo : M.gold;

  const paperMat = useMemo(() => {
    const map = girl ? printedPageTexture() : linedPaperTexture();
    return new THREE.MeshStandardMaterial({ map, roughness: 0.9 });
  }, [girl]);

  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const lu = useRef<THREE.Group>(null);
  const lf = useRef<THREE.Group>(null);
  const lh = useRef<THREE.Group>(null);
  const ru = useRef<THREE.Group>(null);
  const rf = useRef<THREE.Group>(null);
  const rh = useRef<THREE.Group>(null);
  const pencil = useRef<THREE.Group>(null);
  const page = useRef<THREE.Group>(null);

  // Task layout (character-local)
  const book = useMemo(() => new THREE.Vector3(girl ? -0.02 : -0.08, DESK_Y, girl ? 0.56 : 0.6), [girl]);
  const tmp = useMemo(
    () => ({
      S: new THREE.Vector3(),
      T: new THREE.Vector3(),
      E: new THREE.Vector3(),
      W: new THREE.Vector3(),
      tip: new THREE.Vector3(),
      pdir: new THREE.Vector3(-0.32, 1, -0.6).normalize(),
      poleR: new THREE.Vector3(-1, -0.35, -0.5).normalize(),
      poleL: new THREE.Vector3(1, -0.35, -0.5).normalize(),
      look: new THREE.Vector2(),
    }),
    [],
  );

  useFrame((state) => {
    const t = (animate ? state.clock.elapsedTime : 0) + phase;
    const { S, T, E, W, tip, pdir, poleR, poleL, look } = tmp;

    // Breathing and posture
    const breath = Math.sin(t * 1.7) * 0.5 + 0.5;
    const lean = (girl ? 0.1 : 0.13) + breath * 0.01;
    if (torso.current) {
      torso.current.rotation.x = lean;
      torso.current.scale.set(1 + breath * 0.012, 1 + breath * 0.014, 1 + breath * 0.012);
    }
    const shoulderY = 0.6 + breath * 0.008;
    const neck = new THREE.Vector3(0, 0.735 + breath * 0.008, 0.02).applyAxisAngle(new THREE.Vector3(1, 0, 0), lean);

    // Head: attention on the work, with an occasional glance at the visitor (boy) or a soft tilt (girl)
    let pitch = girl ? 0.34 : 0.42;
    let yaw = girl ? 0.08 : -0.12;
    let roll = 0;
    if (!girl) {
      const c = t % 9;
      const glance = animate ? smooth(5.6, 6.1, c) * (1 - smooth(7.6, 8.2, c)) : 0;
      const px = track ? THREE.MathUtils.clamp(state.pointer.x, -1, 1) : 0.2;
      const py = track ? THREE.MathUtils.clamp(state.pointer.y, -1, 1) : 0;
      pitch = THREE.MathUtils.lerp(pitch, 0.02 - py * 0.12, glance);
      yaw = THREE.MathUtils.lerp(yaw + Math.sin(t * 0.9) * 0.03, 0.08 + px * 0.38, glance);
      roll = Math.sin(t * 0.6) * 0.03;
    } else {
      yaw += Math.sin(t * 0.45) * 0.06;
      roll = 0.1 + Math.sin(t * 0.5) * 0.05;
      pitch += Math.sin(t * 0.8) * 0.02;
    }
    if (head.current) {
      head.current.position.copy(neck);
      const h = head.current.rotation;
      h.x = THREE.MathUtils.lerp(h.x, pitch, 0.12);
      h.y = THREE.MathUtils.lerp(h.y, yaw, 0.12);
      h.z = THREE.MathUtils.lerp(h.z, roll, 0.12);
    }
    look.set(yaw, pitch);

    // Blink every few seconds (with an occasional double blink)
    if (eyes.current) {
      const b = (t + (girl ? 1.7 : 0)) % (girl ? 4.6 : 3.8);
      const closed = b < 0.12 || (b > 0.3 && b < 0.4 && Math.floor(t / 4) % 3 === 0);
      eyes.current.scale.y = THREE.MathUtils.lerp(eyes.current.scale.y, closed && animate ? 0.08 : 1, 0.5);
    }
    if (mouth.current) {
      const smile = girl ? 1 + Math.sin(t * 0.35) * 0.12 : 1;
      mouth.current.scale.set(smile, smile, 1);
    }

    const shoulder = (side: 1 | -1) => S.set(side * 0.255, shoulderY, 0.0).applyAxisAngle(new THREE.Vector3(1, 0, 0), lean);
    const pose = (u: THREE.Group | null, f: THREE.Group | null, hnd: THREE.Group | null) => {
      if (!u || !f || !hnd) return;
      alignY(u, S, E);
      alignY(f, E, W);
      hnd.position.copy(W);
      hnd.quaternion.copy(f.quaternion);
    };

    if (!girl) {
      // RIGHT hand writes: pencil tip glides along a notebook line and stays on the page.
      const stroke = animate ? (t * 0.06) % 0.11 : 0.05;
      const line = animate ? Math.floor((t * 0.06) / 0.11) % 3 : 0;
      tip.set(book.x - 0.17 + stroke + Math.sin(t * 15) * 0.004, DESK_Y + 0.028, book.z - 0.06 + line * 0.035 + Math.sin(t * 9) * 0.003);
      if (pencil.current) {
        pencil.current.position.copy(tip);
        pencil.current.quaternion.setFromUnitVectors(UP, pdir);
      }
      T.copy(tip).addScaledVector(pdir, 0.1).add(new THREE.Vector3(-0.015, 0.02, -0.05));
      shoulder(-1);
      solveArm(S, T, poleR, E, W);
      pose(ru.current, rf.current, rh.current);
      // LEFT hand rests on the desk beside the notebook, steadying the page.
      T.set(book.x + 0.24, DESK_Y + 0.045 + breath * 0.004, book.z - 0.1);
      shoulder(1);
      solveArm(S, T, poleL, E, W);
      pose(lu.current, lf.current, lh.current);
    } else {
      // Page turn every 7s: her right hand lifts the page edge and carries it across.
      const c = animate ? (t + 3) % 7 : 6;
      const flip = smooth(0, 1.4, c);
      const theta = flip * Math.PI;
      if (page.current) page.current.rotation.z = -theta;
      const follow = 1 - smooth(0.85, 1.4, c);
      const edge = new THREE.Vector3(-0.245 * Math.cos(theta), 0.03 + 0.245 * Math.sin(theta), 0.07);
      const rest = new THREE.Vector3(-0.255, 0.035, 0.08);
      const handOnBook = rest.lerp(edge, c < 1.4 ? follow : 0);
      T.copy(book).add(handOnBook).add(new THREE.Vector3(-0.01, 0.03, -0.075));
      shoulder(-1);
      solveArm(S, T, poleR, E, W);
      pose(ru.current, rf.current, rh.current);
      T.copy(book).add(new THREE.Vector3(0.265, 0.065 + breath * 0.004, -0.0));
      shoulder(1);
      solveArm(S, T, poleL, E, W);
      pose(lu.current, lf.current, lh.current);
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Torso pivots at the hips */}
      <group ref={torso}>
        <mesh position={[0, 0.38, 0]} scale={[1.12, 1, 0.74]} material={shirt}>
          <capsuleGeometry args={[0.235, 0.28, 10, 24]} />
        </mesh>
        {/* collar and chest emblem */}
        <mesh position={[0, 0.69, 0.01]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={accent}>
          <torusGeometry args={[0.095, 0.026, 10, 28]} />
        </mesh>
        <mesh position={[0, 0.72, 0.01]} material={skinDark}>
          <cylinderGeometry args={[0.07, 0.078, 0.12, 18]} />
        </mesh>
        <group position={[girl ? 0.1 : 0.1, 0.5, 0.17]} rotation={[-0.35, 0.25, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={accent}>
            <cylinderGeometry args={[0.036, 0.036, 0.012, 24]} />
          </mesh>
          <mesh position={[0, 0, 0.008]} material={shirt}>
            <torusGeometry args={[0.018, 0.006, 6, 18, Math.PI * 1.5]} />
          </mesh>
        </group>
        {girl && (
          // indigo pinafore straps over the yellow top
          [-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.13, 0.5, 0.155]} rotation={[-0.32, 0, s * -0.12]} material={M.indigo}>
              <boxGeometry args={[0.05, 0.34, 0.02]} />
            </mesh>
          ))
        )}
      </group>

      <group ref={head}>
        <group position={[0, 0.27, 0.03]}>
          <mesh scale={[1, 0.97, 0.94]} material={skin}>
            <sphereGeometry args={[0.3, 48, 32]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.292, 0.0, -0.01]} scale={[0.035, 0.06, 0.045]} material={skin}>
              <sphereGeometry args={[1, 14, 10]} />
            </mesh>
          ))}
          {girl &&
            [-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.3, -0.06, 0.0]} material={M.gold}>
                <sphereGeometry args={[0.014, 10, 8]} />
              </mesh>
            ))}
          <Face skin={skin} girl={girl} mouthRef={mouth} eyesRef={eyes} />
          {girl ? <GirlHair /> : <BoyHair />}
        </group>
      </group>

      <Arm u={ru} f={rf} h={rh} grip={!girl} skin={skin} shirt={shirt} accent={accent} />
      <Arm u={lu} f={lf} h={lh} skin={skin} shirt={shirt} accent={accent} />

      {/* Task props live in the character frame so hand contact is exact */}
      {girl ? (
        <group position={book.toArray()} rotation={[0, 0, 0]}>
          <OpenBook pageMat={paperMat} cover={M.coral} />
          <group ref={page} position={[0, 0.03, 0]}>
            <mesh position={[-0.122, 0, 0]} material={paperMat}>
              <boxGeometry args={[0.24, 0.004, 0.31]} />
            </mesh>
          </group>
        </group>
      ) : (
        <>
          <group position={book.toArray()} rotation={[0, 0.12, 0]}>
            <OpenBook pageMat={paperMat} cover={M.indigo} />
          </group>
          <group ref={pencil}>
            <Pencil length={0.26} />
          </group>
        </>
      )}
    </group>
  );
}
