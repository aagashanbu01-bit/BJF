"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type BeverageFlavor = "kulukky" | "kunafa" | "falooda";

interface FlavorPalette {
  top: THREE.Color;
  mid: THREE.Color;
  bot: THREE.Color;
  foam: THREE.Color;
  splash: THREE.Color;
  sliceOuter: string;
  sliceInner: string;
  seedColor: THREE.Color;
  strawColor: THREE.Color;
}

const FLAVORS: Record<BeverageFlavor, FlavorPalette> = {
  kulukky: {
    top: new THREE.Color("#FEF08A"),
    mid: new THREE.Color("#EAB308"),
    bot: new THREE.Color("#65A30D"),
    foam: new THREE.Color("#F7FEE7"),
    splash: new THREE.Color("#D9F99D"),
    sliceOuter: "#65A30D",
    sliceInner: "#BEF264",
    seedColor: new THREE.Color("#141914"),
    strawColor: new THREE.Color("#A3E635"),
  },
  kunafa: {
    top: new THREE.Color("#D9F99D"),
    mid: new THREE.Color("#34D399"),
    bot: new THREE.Color("#064E3B"),
    foam: new THREE.Color("#ECFDF5"),
    splash: new THREE.Color("#6EE7B7"),
    sliceOuter: "#047857",
    sliceInner: "#6EE7B7",
    seedColor: new THREE.Color("#F59E0B"),
    strawColor: new THREE.Color("#FDE68A"),
  },
  falooda: {
    top: new THREE.Color("#FFE4E6"),
    mid: new THREE.Color("#FB7185"),
    bot: new THREE.Color("#881337"),
    foam: new THREE.Color("#FFF1F2"),
    splash: new THREE.Color("#FDA4AF"),
    sliceOuter: "#BE123C",
    sliceInner: "#FDA4AF",
    seedColor: new THREE.Color("#1F2937"),
    strawColor: new THREE.Color("#F43F5E"),
  },
};

function createCitrusTexture(outerColor: string, innerColor: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = outerColor;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FAF8F0";
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 18, 0, Math.PI * 2);
  ctx.fill();

  const segments = 8;
  for (let i = 0; i < segments; i++) {
    const start = (i * Math.PI * 2) / segments + 0.06;
    const end = ((i + 1) * Math.PI * 2) / segments - 0.06;
    ctx.fillStyle = innerColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, cx - 28, start, end);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = "#FAF8F0";
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBjfGlassSealTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(247,246,241,0.85)";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 102, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(247,246,241,0.92)";
  ctx.font = "bold 92px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("bjf", 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function seededRand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface BeverageGlassModelProps {
  flavor: BeverageFlavor;
  scrollProgressRef?: React.MutableRefObject<number>;
  mouseTilt?: boolean;
  scale?: number;
}

export function BeverageGlassModel({
  flavor,
  scrollProgressRef,
  mouseTilt = true,
  scale = 1,
}: BeverageGlassModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);
  const seedsRef = useRef<THREE.InstancedMesh>(null);
  const garnishesRef = useRef<THREE.Group>(null);
  const splashRef = useRef<THREE.Mesh>(null);
  const strawRef = useRef<THREE.Mesh>(null);
  const crownRef = useRef<THREE.Mesh>(null);

  const targetPalette = FLAVORS[flavor];

  // Smooth color targets inside custom liquid shader
  const uniforms = useMemo(
    () => ({
      uTop: { value: FLAVORS.kulukky.top.clone() },
      uMid: { value: FLAVORS.kulukky.mid.clone() },
      uBot: { value: FLAVORS.kulukky.bot.clone() },
      uTime: { value: 0 },
    }),
    []
  );

  // Sculpted tapered tumbler silhouette (LatheGeometry)
  const { outerGlassGeo, liquidGeo, foamGeo, splashGeo } = useMemo(() => {
    const outerPts = [
      new THREE.Vector2(0.0, -1.55),
      new THREE.Vector2(0.76, -1.55),
      new THREE.Vector2(0.84, -1.42),
      new THREE.Vector2(0.95, -0.35),
      new THREE.Vector2(1.06, 0.95),
      new THREE.Vector2(1.09, 1.38),
      new THREE.Vector2(1.03, 1.42),
      new THREE.Vector2(0.98, 1.35),
      new THREE.Vector2(0.88, -0.3),
      new THREE.Vector2(0.74, -1.24),
      new THREE.Vector2(0.0, -1.28),
    ];
    const outerGlassGeo = new THREE.LatheGeometry(outerPts, 64);

    const liquidPts = [
      new THREE.Vector2(0.0, -1.22),
      new THREE.Vector2(0.72, -1.2),
      new THREE.Vector2(0.84, -0.25),
      new THREE.Vector2(0.94, 0.92),
      new THREE.Vector2(0.0, 0.96),
    ];
    const liquidGeo = new THREE.LatheGeometry(liquidPts, 56);

    const foamGeo = new THREE.CylinderGeometry(0.94, 0.92, 0.12, 48);

    // Dynamic liquid splash ribbon curving around glass
    const curvePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const angle = t * Math.PI * 1.9 - 0.5;
      const radius = 1.25 + Math.sin(t * Math.PI) * 0.65;
      const y = -0.9 + t * 2.25 + Math.sin(t * Math.PI * 2.5) * 0.28;
      curvePts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const splashGeo = new THREE.TubeGeometry(curve, 72, 0.036, 16, false);

    return { outerGlassGeo, liquidGeo, foamGeo, splashGeo };
  }, []);

  const sealTex = useMemo(() => createBjfGlassSealTexture(), []);
  const citrusTex = useMemo(
    () => createCitrusTexture(targetPalette.sliceOuter, targetPalette.sliceInner),
    [targetPalette.sliceOuter, targetPalette.sliceInner]
  );

  useEffect(() => {
    return () => {
      outerGlassGeo.dispose();
      liquidGeo.dispose();
      foamGeo.dispose();
      splashGeo.dispose();
      sealTex.dispose();
    };
  }, [outerGlassGeo, liquidGeo, foamGeo, splashGeo, sealTex]);

  useEffect(() => {
    return () => {
      citrusTex.dispose();
    };
  }, [citrusTex]);

  // Populate instanced condensation droplets along outer glass radius
  const dropletCount = 150;
  useEffect(() => {
    const mesh = dropletsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < dropletCount; i++) {
      const y = -1.1 + seededRand(i * 3.1) * 2.25;
      const theta = seededRand(i * 7.7) * Math.PI * 2;
      const t = (y + 1.42) / 2.8;
      const r = 0.85 + t * 0.245;
      dummy.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
      const s = 0.008 + seededRand(i * 11.3) * 0.014;
      dummy.scale.set(s, s * 1.35, s * 0.55);
      dummy.lookAt(0, y, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  // Precompute suspended sabja / pistachio / pearl seeds
  const seedCount = 65;
  const seedMeta = useMemo(
    () =>
      Array.from({ length: seedCount }, (_, i) => ({
        angle: seededRand(i * 4.3) * Math.PI * 2,
        radius: 0.14 + seededRand(i * 9.1) * 0.62,
        yOffset: seededRand(i * 5.9) * 1.9 - 0.95,
        speed: 0.25 + seededRand(i * 2.7) * 0.4,
        scale: 0.02 + seededRand(i * 13.7) * 0.026,
      })),
    []
  );

  const dummySeed = useMemo(() => new THREE.Object3D(), []);
  const foamMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const splashMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const seedMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const strawMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const progress = scrollProgressRef?.current ?? 0;

    uniforms.uTime.value = t;
    uniforms.uTop.value.lerp(targetPalette.top, dt * 3.5);
    uniforms.uMid.value.lerp(targetPalette.mid, dt * 3.5);
    uniforms.uBot.value.lerp(targetPalette.bot, dt * 3.5);

    foamMatRef.current?.color.lerp(targetPalette.foam, dt * 3.5);
    splashMatRef.current?.color.lerp(targetPalette.splash, dt * 3.5);
    seedMatRef.current?.color.lerp(targetPalette.seedColor, dt * 3.5);
    strawMatRef.current?.color.lerp(targetPalette.strawColor, dt * 3.5);

    // Whole glass choreography
    if (rootRef.current) {
      const targetRotY = progress * Math.PI * 1.65 + t * 0.16;
      const targetRotX =
        Math.sin(t * 0.45) * 0.04 +
        (mouseTilt ? -state.pointer.y * 0.14 : 0) +
        progress * 0.12;
      const targetRotZ =
        Math.cos(t * 0.38) * 0.03 + (mouseTilt ? -state.pointer.x * 0.12 : 0);

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 4
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 4
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        dt * 4
      );
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.08;
    }

    // Exploded floating garnishes driven by scroll progress
    if (garnishesRef.current) {
      const bloom = 1 + Math.sin(Math.min(progress, 1) * Math.PI) * 0.42;
      garnishesRef.current.scale.setScalar(bloom);
      garnishesRef.current.rotation.y = t * 0.22 + progress * 1.1;
    }

    // Splash ribbon fades in dynamically during scroll Lab Beat C
    if (splashRef.current && splashMatRef.current) {
      splashRef.current.rotation.y = t * 0.35;
      const splashStrength = scrollProgressRef
        ? THREE.MathUtils.clamp((progress - 0.35) / 0.45, 0.2, 0.92)
        : 0.36;
      splashMatRef.current.opacity = THREE.MathUtils.lerp(
        splashMatRef.current.opacity,
        splashStrength,
        dt * 3
      );
      splashMatRef.current.emissive.lerp(targetPalette.splash, dt * 3.5);
    }

    if (crownRef.current) {
      crownRef.current.rotation.y = -t * 0.18;
    }

    // Animate straw gentle lift on scroll
    if (strawRef.current) {
      strawRef.current.position.y = 0.85 + Math.sin(progress * Math.PI) * 0.3;
    }

    // Animate floating sabja / pistachio particles inside liquid
    if (seedsRef.current) {
      for (let i = 0; i < seedCount; i++) {
        const m = seedMeta[i];
        const y = ((m.yOffset + t * m.speed * 0.28 + 1.0) % 1.9) - 1.0;
        const driftAngle = m.angle + t * 0.2;
        dummySeed.position.set(
          Math.cos(driftAngle) * m.radius,
          y,
          Math.sin(driftAngle) * m.radius
        );
        dummySeed.rotation.set(t * m.speed, driftAngle, 0);
        dummySeed.scale.setScalar(m.scale);
        dummySeed.updateMatrix();
        seedsRef.current.setMatrixAt(i, dummySeed.matrix);
      }
      seedsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} scale={scale} position={[0, -0.05, 0]}>
      {/* Weighted inner liquid core with custom vertical Fresnel gradient shader */}
      <mesh geometry={liquidGeo}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={`
            varying vec3 vPos;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vPos = position;
              vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
              vNormal = normalize(normalMatrix * normal);
              vViewDir = normalize(-mvPos.xyz);
              gl_Position = projectionMatrix * mvPos;
            }
          `}
          fragmentShader={`
            uniform vec3 uTop;
            uniform vec3 uMid;
            uniform vec3 uBot;
            uniform float uTime;
            varying vec3 vPos;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              float h = clamp((vPos.y + 1.22) / 2.18, 0.0, 1.0);
              float wave = sin(vPos.x * 3.0 + uTime * 1.4) * 0.025;
              float hm = clamp(h + wave, 0.0, 1.0);
              vec3 col = hm < 0.5
                ? mix(uBot, uMid, hm * 2.0)
                : mix(uMid, uTop, (hm - 0.5) * 2.0);
              float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.2);
              col += uTop * fresnel * 0.38;
              gl_FragColor = vec4(col, 0.94);
            }
          `}
          transparent
        />
      </mesh>

      {/* Creamy foam meniscus crown */}
      <mesh ref={crownRef} geometry={foamGeo} position={[0, 0.96, 0]}>
        <meshPhysicalMaterial
          ref={foamMatRef}
          color="#F7FEE7"
          roughness={0.35}
          metalness={0.0}
          clearcoat={0.45}
        />
      </mesh>

      {/* Suspended sabja seeds / pistachio particles inside vessel */}
      <instancedMesh ref={seedsRef} args={[undefined, undefined, seedCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial ref={seedMatRef} color="#141914" roughness={0.4} metalness={0.1} />
      </instancedMesh>

      {/* Sculpted optical glass outer shell */}
      <mesh geometry={outerGlassGeo}>
        <meshPhysicalMaterial
          color="#f7fffb"
          transparent
          opacity={0.34}
          roughness={0.06}
          metalness={0.05}
          transmission={0.86}
          thickness={0.55}
          ior={1.52}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={0.95}
          depthWrite={false}
        />
      </mesh>

      {/* Embossed circular `bjf` emblem decal wrapped lightly forward */}
      <mesh position={[0, -0.08, 0.99]} rotation={[0.04, 0, 0]}>
        <planeGeometry args={[0.72, 0.72]} />
        <meshBasicMaterial map={sealTex} transparent opacity={0.82} depthWrite={false} />
      </mesh>

      {/* Instanced condensation micro-droplets */}
      <instancedMesh ref={dropletsRef} args={[undefined, undefined, dropletCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshPhysicalMaterial
          color="#f4fff9"
          roughness={0.02}
          metalness={0.0}
          transparent
          opacity={0.34}
          clearcoat={1}
          clearcoatRoughness={0.02}
          depthWrite={false}
        />
      </instancedMesh>

      {/* Tilted glossy straw */}
      <mesh ref={strawRef} position={[0.28, 0.85, 0.08]} rotation={[0.08, 0, -0.22]}>
        <cylinderGeometry args={[0.055, 0.055, 2.55, 24]} />
        <meshPhysicalMaterial
          ref={strawMatRef}
          color="#A3E635"
          roughness={0.22}
          metalness={0.1}
          clearcoat={0.9}
        />
      </mesh>

      {/* Helical liquid splash ribbon */}
      <mesh ref={splashRef} geometry={splashGeo}>
        <meshPhysicalMaterial
          ref={splashMatRef}
          color="#FEF08A"
          emissive="#A3E635"
          emissiveIntensity={0.28}
          transparent
          opacity={0.55}
          roughness={0.04}
          metalness={0.0}
          clearcoat={1}
          clearcoatRoughness={0.02}
          depthWrite={false}
        />
      </mesh>

      {/* Floating orbiting garnishes (citrus wheels + translucent ice cubes) */}
      <group ref={garnishesRef}>
        {/* Citrus Wheel 1 */}
        <mesh position={[-1.65, 0.78, 0.42]} rotation={[0.6, 0.4, 0.4]}>
          <cylinderGeometry args={[0.46, 0.46, 0.08, 36]} />
          <meshStandardMaterial map={citrusTex} roughness={0.35} metalness={0.02} />
        </mesh>

        {/* Citrus Wheel 2 */}
        <mesh position={[1.72, -0.45, -0.35]} rotation={[1.1, -0.5, 0.2]}>
          <cylinderGeometry args={[0.38, 0.38, 0.075, 36]} />
          <meshStandardMaterial map={citrusTex} roughness={0.35} metalness={0.02} />
        </mesh>

        {/* Floating Ice Cube 1 */}
        <mesh position={[1.38, 1.08, 0.55]} rotation={[0.5, 0.8, 0.3]}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshPhysicalMaterial
            color="#e0f7ff"
            emissive="#7dd3fc"
            emissiveIntensity={0.18}
            transparent
            opacity={0.38}
            roughness={0.04}
            metalness={0.05}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>

        {/* Floating Ice Cube 2 */}
        <mesh position={[-1.35, -0.78, 0.58]} rotation={[0.9, 0.2, 0.7]}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshPhysicalMaterial
            color="#e0f7ff"
            emissive="#7dd3fc"
            emissiveIntensity={0.16}
            transparent
            opacity={0.34}
            roughness={0.04}
            metalness={0.05}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>

        {/* Floating glossy pearl drops */}
        <mesh position={[-1.12, 1.48, -0.25]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshPhysicalMaterial color={targetPalette.splash} roughness={0.06} clearcoat={1} />
        </mesh>
        <mesh position={[1.25, -1.05, 0.75]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshPhysicalMaterial color={targetPalette.top} roughness={0.06} clearcoat={1} />
        </mesh>
        <mesh position={[0.45, 1.62, -0.65]}>
          <sphereGeometry args={[0.065, 20, 20]} />
          <meshPhysicalMaterial color="#A3E635" roughness={0.06} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}
