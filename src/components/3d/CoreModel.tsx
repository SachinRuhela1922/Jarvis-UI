import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAppStore } from '../../store/useAppStore';
import * as THREE from 'three';

export const CoreModel = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { modelRotation, sceneIntensity, isDemoMode } = useAppStore();
  
  // Create a futuristic core geometry
  const coreGeometry = new THREE.IcosahedronGeometry(1, 1);
  
  // Create glowing material
  const coreMaterial = new THREE.MeshPhysicalMaterial({
    color: '#00bfff',
    emissive: '#001a33',
    roughness: 0.1,
    metalness: 0.9,
    transmission: 0.1,
    thickness: 0.5,
  });

  // Animation loop
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Auto rotation when in demo mode
      if (isDemoMode) {
        meshRef.current.rotation.x += delta * 0.3;
        meshRef.current.rotation.y += delta * 0.2;
      } else {
        // Subtle floating animation
        meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
        meshRef.current.rotation.y += delta * 0.1;
      }
      
      // Pulse effect based on scene intensity
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05 * sceneIntensity;
      meshRef.current.scale.setScalar(scale);
    }
  });

  // Handle interactions
  const handlePointerOver = () => {
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
  };

  const handleClick = () => {
    console.log('Core clicked!');
  };

  return (
    <group>
      {/* Main Core */}
      <mesh
        ref={meshRef}
        geometry={coreGeometry}
        material={coreMaterial}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
        castShadow
        receiveShadow
      >
        {/* Inner glow sphere */}
        <mesh scale={0.8}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#00ffff"
            transparent
            opacity={0.2 * sceneIntensity}
          />
        </mesh>
      </mesh>

      {/* Orbiting Elements */}
      <OrbitingRings />
    </group>
  );
};

const OrbitingRings = () => {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.5;
      ring1Ref.current.rotation.z = Math.PI / 4;
    }
    
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = time * 0.3;
      ring2Ref.current.rotation.z = Math.PI / 2;
    }
    
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = time * 0.7;
      ring3Ref.current.rotation.x = Math.PI / 3;
    }
  });

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: '#00bfff',
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide,
  });

  return (
    <>
      <mesh ref={ring1Ref} material={ringMaterial}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
      </mesh>
      <mesh ref={ring2Ref} material={ringMaterial}>
        <torusGeometry args={[2.5, 0.02, 16, 100]} />
      </mesh>
      <mesh ref={ring3Ref} material={ringMaterial}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
      </mesh>
    </>
  );
};