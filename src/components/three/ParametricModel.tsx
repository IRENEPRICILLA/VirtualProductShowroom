import { useMemo } from 'react';
import * as THREE from 'three';

export interface ModelVariant {
  kind: string;
  fabricColor?: string;
  frameColor?: string;
  legColor?: string;
  ceramicColor?: string;
  shadeColor?: string;
  stemColor?: string;
  cupColor?: string;
}

interface BuildEnvProps {
  kind: string;
  accent?: string;
  variant?: ModelVariant | null;
}

function useMaterials(v: ModelVariant, accent: string) {
  return useMemo(
    () => ({
      wood: new THREE.MeshStandardMaterial({ color: v.frameColor ?? '#a6805f', roughness: 0.65, metalness: 0.05 }),
      darkWood: new THREE.MeshStandardMaterial({ color: v.legColor ?? '#5e4a38', roughness: 0.6, metalness: 0.05 }),
      fabric: new THREE.MeshStandardMaterial({ color: v.fabricColor ?? '#8d8172', roughness: 0.95 }),
      brass: new THREE.MeshStandardMaterial({ color: accent, roughness: 0.3, metalness: 0.8 }),
      matte: new THREE.MeshStandardMaterial({ color: '#2e2a26', roughness: 0.7 }),
      light: new THREE.MeshStandardMaterial({ color: v.shadeColor ?? '#efece6', roughness: 0.5 }),
      ceramic: new THREE.MeshStandardMaterial({ color: v.ceramicColor ?? '#e9e2d4', roughness: 0.35 }),
      speakerGrill: new THREE.MeshStandardMaterial({ color: '#4a453f', roughness: 0.85 }),
      cup: new THREE.MeshStandardMaterial({ color: v.cupColor ?? '#efece6', roughness: 0.55 }),
    }),
    [v, accent]
  );
}

type Materials = ReturnType<typeof useMaterials>;

function Chair({ m, arms = false }: { m: Materials; arms?: boolean }) {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, 0.45, 0]} material={m.fabric} castShadow>
        <boxGeometry args={[0.85, 0.12, 0.8]} />
      </mesh>
      <mesh position={[0, 0.75, -0.38]} rotation={[-0.08, 0, 0]} material={m.fabric} castShadow>
        <boxGeometry args={[0.85, 0.55, 0.1]} />
      </mesh>
      {arms && (
        <>
          {[-0.46, 0.46].map((x) => (
            <mesh key={x} position={[x, 0.62, 0]} material={m.wood} castShadow>
              <boxGeometry args={[0.07, 0.34, 0.78]} />
            </mesh>
          ))}
        </>
      )}
      {(
        [
          [-0.35, -0.35],
          [0.35, -0.35],
          [-0.35, 0.35],
          [0.35, 0.35],
        ] as const
      ).map(([x, z], i) => (
        <mesh key={i} position={[x, 0.2, z]} rotation={[z * 0.12, 0, -x * 0.12]} material={m.wood} castShadow>
          <cylinderGeometry args={[0.035, 0.03, 0.42, 12]} />
        </mesh>
      ))}
    </group>
  );
}

function Stool({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, 0.62, 0]} material={m.wood} castShadow>
        <cylinderGeometry args={[0.34, 0.32, 0.09, 24]} />
      </mesh>
      {(
        [
          [-0.22, -0.22],
          [0.22, -0.22],
          [-0.22, 0.22],
          [0.22, 0.22],
        ] as const
      ).map(([x, z], i) => (
        <mesh key={i} position={[x, 0.28, z]} material={m.darkWood} castShadow>
          <cylinderGeometry args={[0.03, 0.025, 0.6, 12]} />
        </mesh>
      ))}
      {[
        [-0.22, 0.22],
        [0.22, -0.22],
      ].map(([x, z], i) => (
        <mesh key={`s${i}`} position={[(x + (x > 0 ? -0.22 : 0.22)) / 1, 0.35, z]} rotation={[0, 0, x > 0 ? -0.35 : 0.35]} material={m.darkWood}>
          <cylinderGeometry args={[0.018, 0.018, 0.62, 8]} />
        </mesh>
      ))}
    </group>
  );
}

function Table({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.6, 0]}>
      <mesh position={[0, 0.72, 0]} material={m.wood} castShadow>
        <cylinderGeometry args={[0.62, 0.62, 0.06, 48]} />
      </mesh>
      <mesh position={[0, 0.36, 0]} material={m.darkWood} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.72, 16]} />
      </mesh>
      <mesh position={[0, 0.04, 0]} material={m.brass} castShadow>
        <cylinderGeometry args={[0.3, 0.34, 0.05, 32]} />
      </mesh>
    </group>
  );
}

function Console({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.6, 0]}>
      <mesh position={[0, 0.55, 0]} material={m.darkWood} castShadow>
        <boxGeometry args={[1.4, 0.9, 0.42]} />
      </mesh>
      <mesh position={[0, 0.55, 0.22]} material={m.wood} castShadow>
        <boxGeometry args={[1.3, 0.8, 0.02]} />
      </mesh>
      <mesh position={[0, 1.02, 0]} material={m.wood} castShadow>
        <boxGeometry args={[1.44, 0.05, 0.46]} />
      </mesh>
      <mesh position={[0.5, 0.5, 0.24]} material={m.brass} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.2, 12]} />
      </mesh>
    </group>
  );
}

function FloorLamp({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.9, 0]}>
      <mesh position={[0, 0.03, 0]} material={m.matte} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.06, 32]} />
      </mesh>
      <mesh position={[0, 0.9, 0]} material={m.brass} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 1.8, 12]} />
      </mesh>
      <mesh position={[0, 1.85, 0]} rotation={[Math.PI, 0, 0]} material={m.light} castShadow>
        <coneGeometry args={[0.32, 0.4, 32, 1, true]} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff3d6" emissive="#ffd98a" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function TableLamp({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.7, 0]}>
      <mesh position={[0, 0.04, 0]} material={m.matte} castShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.08, 32]} />
      </mesh>
      <mesh position={[0, 0.3, 0]} material={m.brass} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 12]} />
      </mesh>
      <mesh position={[0, 0.72, 0]} material={m.light} castShadow>
        <sphereGeometry args={[0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fff3d6" emissive="#ffd98a" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function Speaker({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.5, 0]} rotation={[0, Math.PI / 6, 0]}>
      <mesh position={[0, 0.6, 0]} material={m.matte} castShadow>
        <cylinderGeometry args={[0.32, 0.36, 1.2, 32]} />
      </mesh>
      <mesh position={[0, 0.95, 0.01]} material={m.speakerGrill} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.5, 32]} />
      </mesh>
      <mesh position={[0, 0.95, 0.27]} rotation={[Math.PI / 2, 0, 0]} material={m.brass} castShadow>
        <torusGeometry args={[0.16, 0.02, 12, 32]} />
      </mesh>
      <mesh position={[0, 0.3, 0.3]} rotation={[Math.PI / 2, 0, 0]} material={m.brass}>
        <torusGeometry args={[0.1, 0.015, 12, 32]} />
      </mesh>
    </group>
  );
}

function Headphones({ m }: { m: Materials }) {
  return (
    <group position={[0, -0.3, 0]} rotation={[0.2, 0, 0]}>
      <mesh material={m.matte} castShadow>
        <torusGeometry args={[0.65, 0.06, 16, 64, Math.PI]} />
      </mesh>
      {[-0.65, 0.65].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[x > 0 ? 0.03 : -0.03, -0.25, 0]} material={m.cup} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.12, 32]} />
          </mesh>
          <mesh position={[0, -0.3, 0]} rotation={[0, Math.PI / 2, 0]} material={m.brass}>
            <torusGeometry args={[0.18, 0.015, 12, 32]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function RibbedVase({ m }: { m: Materials }) {
  const points = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const r = 0.3 + 0.26 * Math.sin(t * Math.PI) + 0.045 * Math.cos(t * 12);
      pts.push(new THREE.Vector2(Math.max(0.06, r), t * 1.15));
    }
    pts.push(new THREE.Vector2(0.2, 1.2));
    pts.push(new THREE.Vector2(0.18, 1.28));
    return pts;
  }, []);
  return (
    <group position={[0, -0.75, 0]}>
      <mesh material={m.ceramic} castShadow>
        <latheGeometry args={[points, 48]} />
      </mesh>
    </group>
  );
}

function SphereVase({ m }: { m: Materials }) {
  const points = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      // Full sphere body then a tall narrow neck.
      if (t < 0.72) {
        const a = t / 0.72;
        pts.push(new THREE.Vector2(Math.max(0.02, 0.42 * Math.sin(a * Math.PI)), a * 0.84));
      } else {
        const n = (t - 0.72) / 0.28;
        pts.push(new THREE.Vector2(Math.max(0.05, 0.42 * Math.PI * 0.014 * (1 - n * 0.86)), 0.84 + n * 0.5));
      }
    }
    pts.push(new THREE.Vector2(0.05, 1.36));
    return pts;
  }, []);
  return (
    <group position={[0, -0.75, 0]}>
      <mesh material={m.ceramic} castShadow>
        <latheGeometry args={[points, 48]} />
      </mesh>
    </group>
  );
}

function FallbackShape({ m }: { m: Materials }) {
  return (
    <mesh position={[0, -0.2, 0]} castShadow>
      <icosahedronGeometry args={[0.8, 1]} />
      <primitive object={m.brass} attach="material" />
    </mesh>
  );
}

export default function BuildEnvironment({ kind, accent = '#c48a33', variant }: BuildEnvProps) {
  const m = useMaterials(variant ?? { kind }, accent);
  const k = variant?.kind ?? kind;
  switch (k) {
    case 'chair_arms':
      return <Chair m={m} arms />;
    case 'chair':
      return <Chair m={m} />;
    case 'stool':
      return <Stool m={m} />;
    case 'table':
      return <Table m={m} />;
    case 'console':
      return <Console m={m} />;
    case 'floor_lamp':
      return <FloorLamp m={m} />;
    case 'table_lamp':
      return <TableLamp m={m} />;
    case 'speaker':
      return <Speaker m={m} />;
    case 'headphones':
      return <Headphones m={m} />;
    case 'vase_ribbed':
      return <RibbedVase m={m} />;
    case 'vase_sphere':
      return <SphereVase m={m} />;
    default:
      return <FallbackShape m={m} />;
  }
}
