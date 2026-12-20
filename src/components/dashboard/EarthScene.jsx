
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
      earthRef.current.rotation.y += delta * 0.035
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.04
    }
  })

  return (
    <group position={[0.35, 0, 0]} scale={1.12}>
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={earthMap}
          roughness={0.9}
          metalness={0.02}
        />
      </mesh>

      <mesh ref={cloudsRef} scale={1.008}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.25}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh scale={1.045}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial
          color="#8CCFE8"
          transparent
          opacity={0.075}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}

function Satellite() {
  const orbitRef = useRef()

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.12
    }
  })

  return (
    <group position={[0.35, 0, 0]}>
      <group ref={orbitRef}>
        <group position={[1.55, 0.45, 0]}>
          {/* Satellite body */}
          <mesh>
            <boxGeometry args={[0.13, 0.12, 0.12]} />
            <meshStandardMaterial
              color="#C4D0DA"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          {/* Solar panels */}
          <mesh position={[-0.2, 0, 0]}>
            <boxGeometry args={[0.26, 0.12, 0.015]} />
            <meshStandardMaterial
              color="#527C9E"
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>

          <mesh position={[0.2, 0, 0]}>
            <boxGeometry args={[0.26, 0.12, 0.015]} />
            <meshStandardMaterial
              color="#527C9E"
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>
        </group>
      </group>
    </group>
  )
}

function Asteroids() {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.025
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[-1.55, 0.8, -0.5]}>
        <icosahedronGeometry args={[0.13, 1]} />
        <meshStandardMaterial color="#777C84" roughness={1} />
      </mesh>

      <mesh position={[1.7, -0.85, -0.6]} scale={0.7}>
        <dodecahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial color="#85817B" roughness={1} />
      </mesh>

      <mesh position={[-1.8, -0.9, -0.3]} scale={0.55}>
        <icosahedronGeometry args={[0.13, 1]} />
        <meshStandardMaterial color="#666D78" roughness={1} />
      </mesh>
    </group>
  )
}

function Spacecraft() {
  const rocketRef = useRef()

  useFrame((state) => {
    if (rocketRef.current) {
      rocketRef.current.position.y =
        0.72 + Math.sin(state.clock.elapsedTime * 0.55) * 0.035
    }
  })

  return (
    <group
      ref={rocketRef}
      position={[-1.35, 0.72, 0.15]}
      rotation={[0, 0, -0.55]}
      scale={0.8}
    >
      {/* Main rocket body */}
      <mesh>
        <cylinderGeometry args={[0.055, 0.07, 0.3, 12]} />
        <meshStandardMaterial
          color="#D8E0E8"
          metalness={0.55}
          roughness={0.35}
        />
      </mesh>

      {/* Nose cone */}
      <mesh position={[0, 0.2, 0]}>
        <coneGeometry args={[0.055, 0.13, 12]} />
        <meshStandardMaterial color="#A9D9E8" metalness={0.4} />
      </mesh>

      {/* Engine */}
      <mesh position={[0, -0.19, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 0.09, 10]} />
        <meshStandardMaterial color="#697B8C" metalness={0.7} />
      </mesh>

      {/* Engine glow */}
      <mesh position={[0, -0.26, 0]}>
        <coneGeometry args={[0.035, 0.1, 10]} />
        <meshBasicMaterial
          color="#83CDEB"
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  )
}

function EarthScene() {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-white/[0.10] bg-[#070B13] sm:h-[420px] md:h-[480px]">
      <Canvas
        camera={{
          position: [0, 0, 3.5],
          fov: 45,
        }}
        dpr={[1, 1.35]}
        gl={{
          antialias: true,
          powerPreference: 'low-power',
        }}
      >
        <color attach="background" args={['#070B13']} />

        <ambientLight intensity={0.65} />

        <directionalLight
          position={[5, 3, 5]}
          intensity={2}
        />

        <pointLight
          position={[-4, -2, -3]}
          intensity={0.65}
          color="#8CCFE8"
        />

        <Stars
          radius={70}
          depth={35}
          count={1000}
          factor={2}
          saturation={0}
          fade
          speed={0.2}
        />

        <Suspense fallback={null}>
          <Earth />
        </Suspense>

        <Satellite />
        <Asteroids />
        <Spacecraft />

        <OrbitControls
          enablePan={false}
          minDistance={2.8}
          maxDistance={4.5}
          autoRotate
          autoRotateSpeed={0.18}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-4">
        <p className="text-[10px] font-medium tracking-[0.2em] text-[#A9D9E8]">
          EARTH · ORBITAL ENVIRONMENT
        </p>
        <p className="mt-1 text-[10px] text-[#929EAE]">
          Drag to rotate · Scroll to zoom
        </p>
      </div>
    </div>
  )
}

export default EarthScene
