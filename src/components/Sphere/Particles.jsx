
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 250, intensity = 1 }) {
  const particlesRef = useRef([])
  const mouseTarget = useRef(new THREE.Vector3())
  const isHovering = useRef(false)

  const tempPosition = useMemo(() => new THREE.Vector3(), [])

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = i * Math.PI * (3 - Math.sqrt(5))
      const y = 1 - (i / (count - 1)) * 2
      const radiusXZ = Math.sqrt(1 - y * y)
      const radius = 2 + Math.random() * 0.5

      return {
        origin: [
          Math.cos(angle) * radiusXZ * radius,
          y * radius,
          Math.sin(angle) * radiusXZ * radius
        ],
        speed: 0.5 + Math.random() * 1.2,
        amplitude: 0.08 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2,
        size: 0.012 + Math.random() * 0.025,
        color: Math.random() > 0.8 ? '#06ffffc2' : '#0a0f10'
      }
    })
  }, [count])

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const radius = 2.5

    particles.forEach((particle, i) => {
      const mesh = particlesRef.current[i]
      if (!mesh) return

      const { origin, speed, amplitude, phase } = particle

      const x = origin[0] + Math.sin(time * speed + phase) * amplitude * intensity
      const y = origin[1] + Math.cos(time * speed * 0.8 + phase) * amplitude * intensity
      const z = origin[2] + Math.sin(time * speed * 1.2 + phase * 2) * amplitude * intensity

      let attraction = 0

      if (isHovering.current) {
        const dx = mouseTarget.current.x - x
        const dy = mouseTarget.current.y - y
        const dz = mouseTarget.current.z - z

        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < radius) {
          const influence = 1 - distance / radius
          attraction = influence * influence * 0.65
        }
      }

      tempPosition.set(
        x + (mouseTarget.current.x - x) * attraction,
        y + (mouseTarget.current.y - y) * attraction,
        z + (mouseTarget.current.z - z) * attraction
      )

      mesh.position.lerp(tempPosition, 1 - Math.exp(-5 * delta))
    })
  })

  return (
    <>
      {/* Invisible 3D mouse interaction surface */}
      <mesh
        onPointerMove={(event) => {
          mouseTarget.current.copy(event.point)
          isHovering.current = true
        }}
        onPointerLeave={() => {
          isHovering.current = false
        }}
      >
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group>
        {particles.map((particle, i) => (
          <mesh
            key={i}
            ref={(el) => (particlesRef.current[i] = el)}
            position={particle.origin}
          >
            <sphereGeometry args={[particle.size, 8, 8]} />
            <meshBasicMaterial color={particle.color} />
          </mesh>
        ))}
      </group>
    </>
  )
}

export default Particles
