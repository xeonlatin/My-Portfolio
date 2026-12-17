
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Torus } from '@react-three/drei'

function Rings() {
  const ring1 = useRef()
  const ring2 = useRef()
  const ring3 = useRef()

useFrame((state, delta) => {
  if (!ring1.current || !ring2.current || !ring3.current) return

  ring1.current.rotation.x += delta * 0.5
  ring2.current.rotation.y += delta * 0.3
  ring3.current.rotation.x += delta * 0.8
})

  return (
    <group>
      <Torus ref={ring1} args={[1.2, 0.025, 16, 100]}>
        <meshStandardMaterial color="#b8c7d9" metalness={0.9} roughness={0.2} />
      </Torus>

      <Torus ref={ring2} args={[1.4, 0.025, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#00d9ff" metalness={0.8} roughness={0.2} />
      </Torus>

      <Torus ref={ring3} args={[1.6, 0.02, 16, 100]} rotation={[0, Math.PI / 3, 0]}>
        <meshStandardMaterial color="#d7e3f4" metalness={1} roughness={0.25} />
      </Torus>
    </group>
  )
}

export default Rings
