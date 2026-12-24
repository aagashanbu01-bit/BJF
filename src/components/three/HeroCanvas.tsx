"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { BeverageGlassModel, type BeverageFlavor } from "./BeverageGlassModel";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

interface HeroCanvasProps {
  flavor?: BeverageFlavor;
  scrollProgressRef?: React.MutableRefObject<number>;
  className?: string;
}

function StudioFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.32),rgba(245,158,11,0.12)_48%,transparent_72%)] blur-2xl" />
    </div>
  );
}

export default function HeroCanvas({
  flavor = "kulukky",
  scrollProgressRef,
  className,
}: HeroCanvasProps) {
  return (
    <SceneErrorBoundary fallback={<StudioFallback />}>
      <div className={className ?? "h-full w-full"}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.15, 5.4], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 6, 4]} intensity={1.8} color="#fff6db" />
          <pointLight position={[-4, 2, 2]} intensity={1.4} color="#a3e635" distance={12} />
          <pointLight position={[3, -2, -2]} intensity={1.2} color="#f59e0b" distance={10} />

          {/* Procedural studio softbox environment (zero external HDR fetch) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.6}
              color="#ffffff"
              position={[-4, 2, 3]}
              rotation={[0, 0.7, 0]}
              scale={[1.2, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.9}
              color="#d9f99d"
              position={[4.5, 1.5, 2.5]}
              rotation={[0, -0.8, 0]}
              scale={[1.5, 5, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.4}
              color="#fde68a"
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={4}
            />
          </Environment>

          <Suspense fallback={null}>
            <BeverageGlassModel
              flavor={flavor}
              scrollProgressRef={scrollProgressRef}
              mouseTilt
              scale={1.06}
            />
            <ContactShadows
              position={[0, -1.78, 0]}
              opacity={0.42}
              scale={6.5}
              blur={2.8}
              far={3.5}
              color="#000000"
            />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
