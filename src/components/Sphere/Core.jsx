
import { Sphere } from '@react-three/drei'

function Core() {
  return (
    <Sphere args={[0.7, 64, 64]}>
      <meshStandardMaterial
        color="#00d9ff"
        emissive="#0077ff"
        emissiveIntensity={2}
        metalness={0.6}
        roughness={0.2}
      />
    </Sphere>
  )
}

export default Core
