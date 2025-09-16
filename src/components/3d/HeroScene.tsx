import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useAppStore } from '../../store/useAppStore';
import { CoreModel } from './CoreModel';
import { ParticleField } from './ParticleField';

export const HeroScene = () => {
  const { sceneIntensity, isPresentationMode } = useAppStore();
  const cameraRef = useRef();

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        camera={{ position: [0, 0, 5], fov: 60 }}
      >
        <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 5]} />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.2} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00bfff" />
        <pointLight position={[10, -10, -5]} intensity={0.5} color="#00ffff" />

        {/* 3D Scene Content */}
        <Suspense fallback={null}>
          <ParticleField count={200} />
          <CoreModel />
          <Environment preset="night" />
        </Suspense>

        {/* Camera Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={!isPresentationMode}
          enableRotate={!isPresentationMode}
          minDistance={3}
          maxDistance={10}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI - Math.PI / 6}
          autoRotate={isPresentationMode}
          autoRotateSpeed={0.5}
        />

        {/* Post Processing Effects */}
        {/* <EffectComposer>
          <Bloom
            intensity={sceneIntensity * 0.8}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
          <Vignette
            offset={0.3}
            darkness={0.5}
          />
        </EffectComposer> */}
      </Canvas>
    </div>
  );
};