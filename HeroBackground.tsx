import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';

export const HeroBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-black">
      <Canvas>
        <ambientLight intensity={1} />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 64, 64]} scale={2}>
            {/* 这里的蓝色发光扭曲球体模仿了视频 0:01 处的视觉中心 */}
            <MeshDistortMaterial
              color="#0066ff"
              attach="material"
              distort={0.5}
              speed={2}
              roughness={0}
              emissive="#0022ff"
              emissiveIntensity={2}
            />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
};