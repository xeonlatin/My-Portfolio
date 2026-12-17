
import { Canvas } from '@react-three/fiber'
import Sphere from './components/Sphere/Sphere'

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2} />

      <Sphere />
    </Canvas>
  )
}

export default Scene
