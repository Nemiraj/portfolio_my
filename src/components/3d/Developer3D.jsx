import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, PerspectiveCamera, Environment, MeshDistortMaterial } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

const AbstractModel = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#3b82f6"
          emissiveIntensity={0.5}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          wireframe={true}
        />
      </mesh>
      
      <mesh position={[2, -1, -1]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={2} roughness={0.2} metalness={0.9} />
      </mesh>

      <mesh position={[-1.5, 1.5, 0.5]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1} roughness={0.1} metalness={0.8} />
      </mesh>
    </Float>
  );
};

const Developer3D = () => {
  return (
    <div className="w-full h-full relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <Suspense fallback={null}>
          <AbstractModel />
          <Environment preset="night" />
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[-10, -10, -5]} intensity={1} color="#06b6d4" />
          
          <EffectComposer>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Developer3D;
