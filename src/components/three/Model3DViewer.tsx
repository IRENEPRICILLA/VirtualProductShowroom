import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { RotateCcw, Play, Pause } from 'lucide-react';
import BuildEnvironment, { type ModelVariant } from './ParametricModel';

export interface Model3DViewerProps {
  modelKind: string;
  accentColor?: string;
  variant?: ModelVariant | null;
}

function Lights() {
  return (
    <>
      {/* Fully local lighting: no HDR environment fetch, nothing remote to fail. */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]}>
        <orthographicCamera attach="shadow-camera" args={[-4, 4, 4, -4, 0.1, 20]} />
      </directionalLight>
      <directionalLight position={[-4, 3, -4]} intensity={0.5} color="#cdd8e6" />
      <directionalLight position={[0, 2, -6]} intensity={0.35} color="#e6d8c4" />
    </>
  );
}

function Ground() {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]}>
      <circleGeometry args={[5, 48]} />
      <shadowMaterial opacity={0.16} />
    </mesh>
  );
}

function LoadingOverlay() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink-100">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-ink-200 border-t-brass-500" />
        <p className="text-xs font-medium text-ink-500">Preparing 3D view…</p>
      </div>
    </div>
  );
}

export default function Model3DViewer({ modelKind, accentColor = '#c48a33', variant }: Model3DViewerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [ready, setReady] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    setReady(false);
  }, [modelKind]);

  const resetView = () => {
    const controls = controlsRef.current;
    if (controls) {
      controls.reset();
    }
  };

  return (
    <div className="relative h-full w-full touch-pan-y">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [3.2, 1.6, 3.6], fov: 42 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', touchAction: 'none' }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={['#eef0f2']} />
        <fog attach="fog" args={['#eef0f2', 12, 30]} />
        <Lights />
        <Suspense fallback={null}>
          <group position={[0, 0.15, 0]}>
            <BuildEnvironment kind={modelKind} accent={accentColor} variant={variant} />
          </group>
          <Ground />
        </Suspense>
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.9}
          zoomSpeed={0.8}
          autoRotate={autoRotate}
          autoRotateSpeed={1.4}
          minDistance={2}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2.02}
          target={[0, 0, 0]}
        />
      </Canvas>

      {!ready && <LoadingOverlay />}

      <div className="absolute bottom-3 right-3 z-10 flex gap-2">
        <button
          type="button"
          onClick={() => setAutoRotate((a) => !a)}
          className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-xs font-medium text-ink-700 shadow backdrop-blur transition hover:bg-white"
          aria-label={autoRotate ? 'Pause rotation' : 'Resume rotation'}
        >
          {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {autoRotate ? 'Pause spin' : 'Auto spin'}
        </button>
        <button
          type="button"
          onClick={resetView}
          className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-xs font-medium text-ink-700 shadow backdrop-blur transition hover:bg-white"
          aria-label="Reset camera"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset view
        </button>
      </div>
    </div>
  );
}
