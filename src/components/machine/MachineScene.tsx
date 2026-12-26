"use client";

import { Component, Suspense, useEffect, useRef, type ComponentRef, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Vector3 } from "three";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { EXPLODED_LIFT, HOTSPOTS } from "@/lib/hotspots";
import { GlbMachine, StylizedMachine } from "./MachineModel";

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

type Props = {
  useGlb: boolean;
  exploded: boolean;
  /** Appelé quand le modèle est chargé et affiché. */
  onReady: () => void;
  /** Boutons des hotspots (DOM), repositionnés à chaque image selon la caméra. */
  markers: MutableRefObject<(HTMLButtonElement | null)[]>;
};

const point = new Vector3();
const offset = new Vector3();

/** Projette chaque hotspot 3D à l'écran et déplace le bouton correspondant. */
function MarkerTracker({ markers, useGlb, exploded }: Omit<Props, "onReady">) {
  const lift = useRef(0);
  useFrame(({ camera, size }, delta) => {
    lift.current = MathUtils.damp(lift.current, exploded ? EXPLODED_LIFT : 0, 5, delta);
    HOTSPOTS.forEach((h, i) => {
      const el = markers.current[i];
      if (!el) return;
      const [px, py, pz] = useGlb ? h.position : h.stylizedPosition;
      point.set(px, py + lift.current, pz).project(camera);
      const x = (point.x * 0.5 + 0.5) * size.width;
      const y = (-point.y * 0.5 + 0.5) * size.height;
      // Le cercle numéroté (à gauche du bouton) est centré sur le point 3D.
      el.style.transform = `translate(${x}px, ${y}px) translate(-20px, -50%)`;
      el.style.visibility = point.z < 1 ? "visible" : "hidden";
    });
  });
  return null;
}

/** Cadre la machine selon la largeur de l'écran, puis recule et remonte la vue quand elle s'ouvre. */
function CameraFraming({ exploded }: Pick<Props, "exploded">) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as ComponentRef<typeof OrbitControls> | null;
  const aspect = useThree((s) => s.size.width / s.size.height);
  const moving = useRef(false);
  const distance = 18 * Math.max(exploded ? 1.4 : 1, 1.3 / aspect);
  const targetY = exploded ? 3.2 : 2;

  useEffect(() => {
    moving.current = true;
  }, [distance, targetY]);

  useEffect(() => {
    if (!controls) return;
    // Dès que le visiteur manipule la vue, on lui laisse la main.
    const stop = () => {
      moving.current = false;
    };
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  useFrame((_, delta) => {
    if (!moving.current || !controls) return;
    offset.copy(camera.position).sub(controls.target);
    const length = MathUtils.damp(offset.length(), distance, 5, delta);
    controls.target.y = MathUtils.damp(controls.target.y, targetY, 5, delta);
    camera.position.copy(controls.target).add(offset.setLength(length));
    if (Math.abs(length - distance) < 0.01 && Math.abs(controls.target.y - targetY) < 0.01) moving.current = false;
  });
  return null;
}

/** Placé dans le Suspense du modèle : son effet ne s'exécute qu'une fois le modèle chargé. */
function Ready({ onReady }: Pick<Props, "onReady">) {
  useEffect(onReady, [onReady]);
  return null;
}

export default function MachineScene({ useGlb, exploded, onReady, markers }: Props) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [7, 12, 13], fov: 38 }} aria-hidden="true">
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 10, 8]} intensity={1.6} />
      <directionalLight position={[-8, 4, -6]} intensity={0.5} color="#7be4f2" />

      {useGlb && (
        // Reflets de studio pour les métaux et les verres (calculés sur place, sans image à télécharger).
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.5} position={[0, 8, 0]} rotation-x={Math.PI / 2} scale={[12, 8, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[0, 3, 10]} scale={[14, 3, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#bfeaf5" position={[-10, 3, 0]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[10, 3, 0]} rotation-y={-Math.PI / 2} scale={[10, 4, 1]} />
        </Environment>
      )}

      <Suspense fallback={null}>
        {useGlb ? (
          <Boundary fallback={<StylizedMachine />}>
            <GlbMachine exploded={exploded} />
          </Boundary>
        ) : (
          <StylizedMachine />
        )}
        <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={20} blur={2.5} far={6} />
        <Ready onReady={onReady} />
      </Suspense>

      <MarkerTracker markers={markers} useGlb={useGlb} exploded={exploded} />
      <CameraFraming exploded={exploded} />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={10}
        maxDistance={42}
        maxPolarAngle={Math.PI / 2 - 0.05}
        target={[0, 2, 0]}
        enableDamping
      />
    </Canvas>
  );
}
