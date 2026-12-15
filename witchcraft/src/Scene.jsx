import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, Environment, Lightformer, Sparkles } from '@react-three/drei';

const GOLD = { color: '#C9A464', metalness: 1, roughness: 0.28 };
const GOLD_DARK = { color: '#9C7A42', metalness: 1, roughness: 0.38 };

function starShape(points, outer, inner) {
  const s = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  s.closePath();
  return s;
}

function useCanvasTexture(draw, size = 512) {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
}

/* leather with a faint grain, and page edges with fine lines */
function useBookTextures() {
  const leather = useCanvasTexture((g, n) => {
    g.fillStyle = '#8A3330'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(${Math.random() < 0.5 ? '60,18,16' : '170,80,70'},${Math.random() * 0.12})`;
      g.fillRect(Math.random() * n, Math.random() * n, 2, 2);
    }
  });
  const pages = useCanvasTexture((g, n) => {
    g.fillStyle = '#F1E4CB'; g.fillRect(0, 0, n, n);
    for (let y = 0; y < n; y += 3) { g.fillStyle = `rgba(150,120,80,${0.08 + Math.random() * 0.12})`; g.fillRect(0, y, n, 1); }
  });
  return { leather, pages };
}

function Spellbook({ reduce }) {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  const spin = useRef(0);
  const { leather, pages } = useBookTextures();
  const star = useMemo(() => new THREE.ExtrudeGeometry(starShape(8, 0.5, 0.17), { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), []);
  const small = useMemo(() => new THREE.ExtrudeGeometry(starShape(4, 0.13, 0.04), { depth: 0.02, bevelEnabled: false }), []);
  useFrame((s, dt) => {
    if (!ref.current) return;
    spin.current = THREE.MathUtils.damp(spin.current, 0, 2.2, dt);
    const ty = (hover ? 0.35 : -0.42) + s.pointer.x * 0.25 + spin.current;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, ty, 4, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -s.pointer.y * 0.18 + 0.12, 4, dt);
  });
  const W = 2.3, H = 3.0;
  const leatherMat = <meshStandardMaterial map={leather} roughness={0.72} metalness={0.05} />;
  return (
    <group ref={ref} rotation={[0.12, -0.42, 0.08]}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}
      onClick={(e) => { e.stopPropagation(); if (!reduce) spin.current += Math.PI * 2; }}>
      {/* covers and spine */}
      <RoundedBox args={[W, H, 0.09]} radius={0.035} position={[0, 0, 0.28]} castShadow>{leatherMat}</RoundedBox>
      <RoundedBox args={[W, H, 0.09]} radius={0.035} position={[0, 0, -0.28]} castShadow>{leatherMat}</RoundedBox>
      <RoundedBox args={[0.16, H, 0.65]} radius={0.06} position={[-W / 2 + 0.03, 0, 0]} castShadow>{leatherMat}</RoundedBox>
      {/* page block */}
      <mesh position={[0.05, 0, 0]} castShadow><boxGeometry args={[W - 0.16, H - 0.12, 0.47]} /><meshStandardMaterial map={pages} roughness={0.9} /></mesh>
      {/* gold tooling on the front cover */}
      <group position={[0.05, 0, 0.33]}>
        <mesh><torusGeometry args={[0.66, 0.022, 12, 96]} /><meshStandardMaterial {...GOLD} /></mesh>
        <mesh><torusGeometry args={[0.78, 0.01, 8, 96]} /><meshStandardMaterial {...GOLD_DARK} /></mesh>
        <mesh geometry={star} position={[0, 0, -0.01]}><meshStandardMaterial {...GOLD} /></mesh>
        <mesh position={[0, 0, 0.05]}><sphereGeometry args={[0.07, 24, 24]} /><meshPhysicalMaterial color="#F4E9D2" roughness={0.05} clearcoat={1} /></mesh>
        {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y], i) => (
          <mesh key={i} geometry={small} position={[x * 0.82, y * 1.15, -0.01]}><meshStandardMaterial {...GOLD} /></mesh>
        ))}
        {/* inset frame */}
        {[[0, 1.32, 1.8, 0.02], [0, -1.32, 1.8, 0.02], [-0.92, 0, 0.02, 2.64], [0.92, 0, 0.02, 2.64]].map(([x, y, w, h], i) => (
          <mesh key={'f' + i} position={[x, y, 0]}><boxGeometry args={[w, h, 0.015]} /><meshStandardMaterial {...GOLD_DARK} /></mesh>
        ))}
      </group>
      {/* metal corners */}
      {[[1, 1], [1, -1]].map(([x, y], i) => (
        <mesh key={'c' + i} position={[x * (W / 2 - 0.12), y * (H / 2 - 0.12), 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <boxGeometry args={[0.22, 0.22, 0.66]} /><meshStandardMaterial {...GOLD} />
        </mesh>
      ))}
      {/* spine bands and clasp */}
      {[-1.05, -0.35, 0.35, 1.05].map((y) => (
        <mesh key={y} position={[-W / 2 - 0.05, y, 0]}><boxGeometry args={[0.04, 0.07, 0.66]} /><meshStandardMaterial {...GOLD} /></mesh>
      ))}
      <mesh position={[W / 2 + 0.02, 0, 0]} castShadow><boxGeometry args={[0.1, 0.42, 0.72]} /><meshStandardMaterial {...GOLD} /></mesh>
    </group>
  );
}

function OrbitRings({ reduce }) {
  const g = useRef();
  const rings = [[2.05, [1.25, 0.25, 0], 0.5], [2.4, [1.5, -0.5, 0.3], -0.35], [2.75, [1.1, 0.7, -0.2], 0.25]];
  useFrame((_, dt) => { if (!reduce && g.current) g.current.children.forEach((c, i) => { c.rotation.z += dt * rings[i][2] * 0.35; }); });
  return (
    <group ref={g}>
      {rings.map(([r, rot], i) => (
        <group key={i} rotation={rot}>
          <mesh><torusGeometry args={[r, 0.012, 8, 200]} /><meshStandardMaterial {...GOLD} /></mesh>
          <mesh position={[r, 0, 0]}><sphereGeometry args={[0.075, 24, 24]} /><meshStandardMaterial {...GOLD} /></mesh>
          <mesh position={[-r * 0.7, r * 0.71, 0]}><icosahedronGeometry args={[0.11, 0]} /><meshPhysicalMaterial color="#FFF8EC" roughness={0.04} metalness={0} clearcoat={1} transparent opacity={0.75} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Armillary({ reduce, ...p }) {
  const spin = useRef();
  const [hover, setHover] = useState(false);
  useFrame((_, dt) => { if (spin.current && !reduce) spin.current.rotation.y += dt * (hover ? 0.9 : 0.18); });
  const ring = (r, t, rot, mat = GOLD) => (
    <mesh rotation={rot} castShadow><torusGeometry args={[r, t, 12, 120]} /><meshStandardMaterial {...mat} /></mesh>
  );
  return (
    <group {...p} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      <group position={[0, 1.25, 0]} rotation={[0, 0, 0.41]}>
        <group ref={spin}>
          {ring(1, 0.035, [Math.PI / 2, 0, 0])}
          {ring(1, 0.035, [0, 0, 0])}
          {ring(1, 0.03, [0, Math.PI / 2, 0], GOLD_DARK)}
          {ring(0.98, 0.07, [Math.PI / 2 + 0.41, 0, 0], GOLD_DARK)}
          {ring(0.72, 0.02, [Math.PI / 2, 0, 0])}
          <mesh castShadow><sphereGeometry args={[0.24, 32, 32]} /><meshStandardMaterial color="#8DB9DC" metalness={0.3} roughness={0.35} /></mesh>
        </group>
        <mesh><cylinderGeometry args={[0.02, 0.02, 2.5, 8]} /><meshStandardMaterial {...GOLD} /></mesh>
      </group>
      <mesh position={[0, 0.08, 0]} castShadow><cylinderGeometry args={[0.05, 0.09, 0.45, 16]} /><meshStandardMaterial {...GOLD_DARK} /></mesh>
      <mesh position={[0, -0.18, 0]} castShadow><cylinderGeometry args={[0.38, 0.48, 0.12, 48]} /><meshStandardMaterial {...GOLD} /></mesh>
    </group>
  );
}

/* a pale marble plinth for the instrument, so it has something to cast a shadow on */
function Plinth(p) {
  return (
    <group {...p}>
      <mesh receiveShadow castShadow position={[0, 0, 0]}><cylinderGeometry args={[1.05, 1.1, 0.35, 64]} /><meshStandardMaterial color="#F3EADB" roughness={0.35} /></mesh>
      <mesh receiveShadow position={[0, -0.24, 0]}><cylinderGeometry args={[1.22, 1.22, 0.12, 64]} /><meshStandardMaterial color="#E7D9C2" roughness={0.4} /></mesh>
      <mesh position={[0, 0.18, 0]}><torusGeometry args={[1.05, 0.02, 8, 120]} /><meshStandardMaterial {...GOLD} /></mesh>
    </group>
  );
}

function CelestialGlobe({ reduce, ...p }) {
  const ref = useRef();
  const pts = useMemo(() => {
    const a = [];
    for (let i = 0; i < 220; i++) {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = 0.985;
      a.push(r * Math.sqrt(1 - u * u) * Math.cos(t), r * u, r * Math.sqrt(1 - u * u) * Math.sin(t));
    }
    return new Float32Array(a);
  }, []);
  useFrame((_, dt) => { if (ref.current && !reduce) ref.current.rotation.y += dt * 0.12; });
  return (
    <group {...p}>
      <group ref={ref}>
        <mesh><sphereGeometry args={[1, 48, 48]} /><meshPhysicalMaterial color="#FFF7EA" roughness={0.08} clearcoat={1} transparent opacity={0.28} /></mesh>
        <points><bufferGeometry><bufferAttribute attach="attributes-position" count={pts.length / 3} array={pts} itemSize={3} /></bufferGeometry><pointsMaterial color="#C9A04A" size={0.04} sizeAttenuation /></points>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.01, 0.012, 8, 120]} /><meshStandardMaterial {...GOLD} /></mesh>
        <mesh rotation={[Math.PI / 2 + 0.41, 0, 0]}><torusGeometry args={[1.02, 0.008, 8, 120]} /><meshStandardMaterial {...GOLD_DARK} /></mesh>
      </group>
    </group>
  );
}

function Moon(p) {
  const tex = useCanvasTexture((g, n) => {
    g.fillStyle = '#F6ECDC'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 140; i++) {
      const x = Math.random() * n, y = Math.random() * n, r = Math.random() * 26 + 3;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(160,140,120,.22)'); gr.addColorStop(1, 'rgba(160,140,120,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
  });
  return <mesh {...p}><sphereGeometry args={[1, 64, 64]} /><meshStandardMaterial map={tex} roughness={1} emissive="#FBF1DE" emissiveIntensity={0.55} transparent opacity={0.8} /></mesh>;
}

function Crystal({ reduce, ...p }) {
  return (
    <Float speed={reduce ? 0 : 1.6} rotationIntensity={reduce ? 0 : 0.8} floatIntensity={reduce ? 0 : 0.8}>
      <mesh {...p} castShadow><octahedronGeometry args={[0.28, 0]} /><meshPhysicalMaterial color="#FFF4E0" roughness={0.03} clearcoat={1} transparent opacity={0.7} /></mesh>
    </Float>
  );
}

function World({ reduce }) {
  const { viewport, size } = useThree();
  const wide = size.width > 860;
  const root = useRef();
  useFrame((s, dt) => {
    if (!root.current) return;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, s.pointer.x * 0.12, 2.5, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -s.pointer.y * 0.06, 2.5, dt);
  });
  const ox = wide ? Math.min(viewport.width * 0.25, 3.6) : 0;
  const sc = wide ? Math.min(0.9, viewport.width / 12) : Math.min(1.05, viewport.width / 5.8);
  return (
    <group ref={root}>
      <Moon position={[ox + 1.6, 2.2, -10]} scale={2.6} />
      <group position={[ox, wide ? 0.25 : -0.1, 0]} scale={sc}>
        <Float speed={reduce ? 0 : 1.2} rotationIntensity={reduce ? 0 : 0.25} floatIntensity={reduce ? 0 : 0.6}>
          <Spellbook reduce={reduce} />
          <OrbitRings reduce={reduce} />
        </Float>
        <CelestialGlobe reduce={reduce} position={[-2.3, 1.8, -2.2]} scale={0.75} />
        <Crystal reduce={reduce} position={[2.6, 1.9, 0.5]} />
        <Crystal reduce={reduce} position={[-2.4, -1.4, 0.8]} />
        {wide && <>
          <Plinth position={[3.2, -3.05, -1.8]} scale={0.8} />
          <Armillary reduce={reduce} position={[3.2, -2.77, -1.8]} scale={0.66} />
        </>}
      </group>
      <Sparkles count={wide ? 70 : 36} scale={[wide ? 12 : 7, 7, 5]} position={[ox, 0.4, 0]} size={3.2} speed={reduce ? 0 : 0.35} color="#F0CF7E" opacity={0.95} />
      <Sparkles count={wide ? 40 : 20} scale={[wide ? 14 : 8, 8, 6]} position={[ox, 0.6, -2]} size={1.8} speed={reduce ? 0 : 0.2} color="#FFF4DA" opacity={0.9} />
    </group>
  );
}

export default function Scene({ active, reduce }) {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0, 10], fov: 34 }} frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <hemisphereLight args={['#FFF6E6', '#C9A98E', 0.9]} />
      <directionalLight position={[-4, 7, 6]} intensity={1.7} color="#FFF1DC" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} />
      <pointLight position={[3, 2, 4]} intensity={8} color="#FFD9A0" distance={12} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.2} color="#FFF3DF" position={[0, 5, -6]} scale={[12, 4, 1]} />
        <Lightformer intensity={1.4} color="#FFE2B8" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1} color="#CFE4F5" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1.3} color="#FFEBCB" position={[0, 0, 9]} rotation-y={Math.PI} scale={[10, 8, 1]} />
      </Environment>
      <World reduce={reduce} />
    </Canvas>
  );
}
