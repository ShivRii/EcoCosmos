
import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  Stars,
  useTexture,
} from '@react-three/drei'
import * as THREE from 'three'

const EARTH_TEXTURE =
  'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'

const CLOUD_TEXTURE =
  'https://threejs.org/examples/textures/planets/earth_clouds_1024.png'

function Earth() {
  const earthRef = useRef()
  const cloudsRef = useRef()

  const [earthMap, cloudMap] = useTexture([
    EARTH_TEXTURE,
    CLOUD_TEXTURE,
  ])

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.04
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.045
    }
  })

  return (
    <group>
      {/* Earth Surface */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={earthMap}
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Cloud Layer */}
      <mesh ref={cloudsRef} scale={1.008}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.22}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Atmospheric Glow */}
      <mesh scale={1.045}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          color="#8CCFE8"
          transparent
          opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}

function EarthScene() {
  return (
    <div className="relative h-[320px] w-full sm:h-[400px] md:h-[480px] overflow-hidden rounded-2xl bg-[#08090B] md:h-[460px]">

      <Canvas
        camera={{
          position: [0, 0, 3.2],
          fov: 45,
        }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#08090B']} />

        <ambientLight intensity={0.8} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2.2}
        />

        <pointLight
          position={[-4, -2, -3]}
          intensity={0.5}
          color="#8CCFE8"
        />

        <Stars
          radius={80}
          depth={40}
          count={1200}
          factor={2}
          saturation={0}
          fade
          speed={0.3}
        />

        <Suspense fallback={null}>
          <Earth />
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={2.3}
          maxDistance={4.5}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-4">
        <p className="text-[10px] font-medium tracking-[0.2em] text-[#A9D9E8]">
          INTERACTIVE 3D EARTH
        </p>
        <p className="mt-1 text-[10px] text-[#737B85]">
          Drag to rotate · Scroll to zoom
        </p>
      </div>
    </div>
  )
}

export default EarthScene
