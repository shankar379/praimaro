import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// 3D Greek Letter Ψ (Psi) - Symbol of Mind/Intelligence/AI
function PsiLetter() {
  const meshRef = useRef()
  
  // Slow rotation animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  // Create Ψ shape using simple geometry
  const psiShape = useMemo(() => {
    const shape = new THREE.Shape()
    
    // Simplified Ψ (Psi) shape
    const w = 0.15 // stem width
    const h = 1.8  // height
    const spread = 0.7 // arm spread
    
    // Start bottom left of stem
    shape.moveTo(-w, -h/2)
    shape.lineTo(w, -h/2)
    shape.lineTo(w, 0.1)
    
    // Right arm curve up
    shape.bezierCurveTo(w + spread*0.5, 0.2, w + spread, 0.5, w + spread, h/2 - 0.2)
    shape.lineTo(w + spread + w, h/2 - 0.2)
    shape.lineTo(w + spread + w, h/2)
    shape.lineTo(w + spread - w*0.5, h/2)
    shape.bezierCurveTo(w + spread - w*0.5, 0.6, w + 0.2, 0.3, w, 0.25)
    
    // Top of stem
    shape.lineTo(w, h/2)
    shape.lineTo(-w, h/2)
    
    // Left side
    shape.lineTo(-w, 0.25)
    shape.bezierCurveTo(-w - 0.2, 0.3, -w - spread + w*0.5, 0.6, -w - spread + w*0.5, h/2)
    shape.lineTo(-w - spread - w, h/2)
    shape.lineTo(-w - spread - w, h/2 - 0.2)
    shape.lineTo(-w - spread, h/2 - 0.2)
    shape.bezierCurveTo(-w - spread, 0.5, -w - spread*0.5, 0.2, -w, 0.1)
    
    shape.lineTo(-w, -h/2)
    
    return shape
  }, [])

  const extrudeSettings = {
    depth: 0.35,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 4
  }

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
      <group ref={meshRef}>
        {/* Main Ψ */}
        <mesh castShadow>
          <extrudeGeometry args={[psiShape, extrudeSettings]} />
          <meshStandardMaterial
            color="#c8ff00"
            metalness={0.7}
            roughness={0.3}
            emissive="#c8ff00"
            emissiveIntensity={0.15}
          />
        </mesh>
        
        {/* Glow layer */}
        <mesh scale={1.03}>
          <extrudeGeometry args={[psiShape, extrudeSettings]} />
          <meshBasicMaterial color="#c8ff00" transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

// Simple particles
function Particles() {
  const ref = useRef()
  
  const particles = useMemo(() => {
    const positions = []
    for (let i = 0; i < 50; i++) {
      positions.push(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 3
      )
    }
    return new Float32Array(positions)
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={50}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#c8ff00" transparent opacity={0.4} />
    </points>
  )
}

// Main component
function GreekLetter3D() {
  return (
    <div className="greek-letter-3d">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[0, 0, 3]} intensity={0.5} color="#c8ff00" />
        
        <Suspense fallback={null}>
          <PsiLetter />
          <Particles />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default GreekLetter3D
