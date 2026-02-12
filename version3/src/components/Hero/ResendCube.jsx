import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Environment, useAnimations } from '@react-three/drei'
import * as THREE from 'three'
import './ResendCube.css'

// Golden/Bronze color palette
const colors = {
  lightGold: '#FEF0C8',
  cream: '#FDE0AB',
  golden: '#FBBF72',
  orange: '#F59E42',
  bronze: '#EA8A32',
  darkBronze: '#D97728',
  darkerBronze: '#C27832',
  darkest: '#B46428',
}

function Model({ onReady, introComplete }) {
  const location = useLocation()
  const group = useRef()
  const modelRef = useRef()
  const { scene, animations } = useGLTF('/praimero_log.glb')
  const { actions, mixer } = useAnimations(animations, scene)
  const [animationPlayed, setAnimationPlayed] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const hasInitialPlayRef = useRef(false)

  // Debug: Log state
  useEffect(() => {
    console.log('=== Model Debug ===')
    console.log('Animations found:', animations.length)
    console.log('Actions:', Object.keys(actions || {}))
    console.log('introComplete:', introComplete)
    console.log('isReady:', isReady)
  }, [animations, actions, introComplete, isReady])

  // Apply materials to inner and outer meshes
  useEffect(() => {
    if (!scene) return

    scene.traverse((child) => {
      if (child.isMesh) {
        const name = child.name.toLowerCase()

        if (name.includes('inner')) {
          child.material = new THREE.MeshStandardMaterial({
            color: colors.cream,
            metalness: 0.9,
            roughness: 0.2,
            envMapIntensity: 1.5,
          })
          child.material.emissive = new THREE.Color(colors.lightGold)
          child.material.emissiveIntensity = 0.15
        } else if (name.includes('outer')) {
          child.material = new THREE.MeshStandardMaterial({
            color: colors.darkBronze,
            metalness: 0.85,
            roughness: 0.25,
            envMapIntensity: 1.2,
          })
          child.material.emissive = new THREE.Color(colors.darkerBronze)
          child.material.emissiveIntensity = 0.08
        }

        child.castShadow = true
        child.receiveShadow = true
      }
    })

    // Lock scale and position to prevent animation from changing them
    const originalScale = new THREE.Vector3(3.6, 3.6, 3.6)
    const originalPosition = new THREE.Vector3(0.8, -3.2, 0)

    // Store original values
    scene.userData.originalScale = originalScale
    scene.userData.originalPosition = originalPosition

    // Lock position on all children to prevent any movement
    scene.traverse((child) => {
      if (child.isObject3D) {
        child.userData.originalPosition = child.position.clone()
        child.userData.originalScale = child.scale.clone()
      }
    })

    // Mark model as ready after materials are applied (with small delay for actions to initialize)
    const readyTimer = setTimeout(() => {
      console.log('Setting isReady to true')
      setIsReady(true)
      if (onReady) onReady()
    }, 100)

    return () => clearTimeout(readyTimer)
  }, [scene, onReady])

  // Play animation when model is ready AND intro is complete
  useEffect(() => {
    console.log('=== Play Effect ===')
    console.log('pathname:', location.pathname)
    console.log('isReady:', isReady)
    console.log('introComplete:', introComplete)
    console.log('actions:', Object.keys(actions || {}))
    console.log('animationPlayed:', animationPlayed)

    // Only play on home page
    if (location.pathname !== '/') {
      console.log('Not on home page, skipping')
      return
    }

    // Wait for model to be ready
    if (!isReady) {
      console.log('Model not ready, skipping')
      return
    }

    // Wait for intro to complete (only on initial load, introComplete will be undefined on navigation)
    if (introComplete === false) {
      console.log('Intro not complete, skipping')
      return
    }

    // Wait for actions to be ready
    if (!actions || Object.keys(actions).length === 0) {
      console.log('No actions available, skipping')
      return
    }

    // Don't play if already played
    if (animationPlayed) {
      console.log('Already played, skipping')
      return
    }

    console.log('>>> PLAYING ANIMATION <<<')

    // Play immediately since model is confirmed ready
    if (mixer) {
      mixer.timeScale = 1.0
    }

    // Play all animations
    Object.values(actions).forEach((action) => {
      if (action) {
        console.log('Playing action:', action.getClip().name)
        action.reset()
        action.setLoop(THREE.LoopOnce, 1)
        action.clampWhenFinished = true
        action.play()
      }
    })

    setAnimationPlayed(true)
    hasInitialPlayRef.current = true
  }, [actions, mixer, animationPlayed, location.pathname, isReady, introComplete])

  // Reset animation when navigating back to home from another page
  const prevPathRef = useRef(location.pathname)
  useEffect(() => {
    // Detect navigation TO home page from another page
    if (prevPathRef.current !== '/' && location.pathname === '/') {
      console.log('=== Navigation to home detected ===')
      // Reset for replay
      if (actions) {
        Object.values(actions).forEach((action) => {
          if (action) {
            action.stop()
            action.reset()
          }
        })
      }
      if (mixer) {
        mixer.stopAllAction()
      }
      setAnimationPlayed(false)
    }
    prevPathRef.current = location.pathname
  }, [location.pathname, actions, mixer])

  // Track animation frames
  const frameCountRef = useRef(0)
  const lastLogTimeRef = useRef(0)

  // Update animation mixer every frame and lock scale/position
  useFrame((state, delta) => {
    if (mixer) {
      mixer.update(delta)

      // Log animation progress every second
      frameCountRef.current++
      const now = state.clock.elapsedTime
      if (now - lastLogTimeRef.current >= 1) {
        lastLogTimeRef.current = now

        // Log each action's progress
        if (actions) {
          Object.entries(actions).forEach(([name, action]) => {
            if (action) {
              const clip = action.getClip()
              const time = action.time
              const duration = clip.duration
              const progress = ((time / duration) * 100).toFixed(1)
              console.log(`Animation "${name}": ${time.toFixed(2)}s / ${duration.toFixed(2)}s (${progress}%) - Frame ${frameCountRef.current}`)
            }
          })
        }
      }
    }

    // Lock scale and position on scene and all children
    if (scene) {
      if (scene.userData.originalScale) {
        scene.scale.copy(scene.userData.originalScale)
      }
      if (scene.userData.originalPosition) {
        scene.position.copy(scene.userData.originalPosition)
      }

      scene.traverse((child) => {
        if (child.isObject3D && child.userData.originalPosition) {
          const lockedY = child.userData.originalPosition.y
          child.position.y = lockedY
          if (child.userData.originalScale) {
            child.scale.copy(child.userData.originalScale)
          }
        }
      })
    }

    // Slow floating animation - small vertical movement
    if (group.current) {
      const time = state.clock.elapsedTime
      const floatAmount = Math.sin(time * 0.5) * 0.15 // Small floating distance (0.15 units)
      group.current.position.y = floatAmount
      // Small horizontal drift
      group.current.position.x = Math.cos(time * 0.3) * 0.1 // Very small horizontal movement
    }
  })

  return (
    <group ref={group} dispose={null} position={[0, 0, 0]}>
      <primitive
        ref={modelRef}
        object={scene}
        scale={[3.6, 3.6, 3.6]}
        position={[0.8, -3.2, 0]}
      />
    </group>
  )
}

function ResendCube({ introComplete }) {
  const [modelReady, setModelReady] = useState(false)

  return (
    <div className="hex-cube">
      {/* Ambient glow */}
      <div className="hex-cube__glow" />
      <div className="hex-cube__glow hex-cube__glow--orange" />

      <div
        className="hex-cube__canvas"
        style={{ opacity: modelReady ? 1 : 0, transition: 'opacity 0.3s ease' }}
      >
        <Canvas
          camera={{ position: [0, 0, 9], fov: 55 }}
          gl={{ antialias: true, alpha: true }}
          shadows
        >
          <Suspense fallback={null}>
            {/* Lighting */}
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
            <pointLight position={[-5, -5, -5]} intensity={0.6} color={colors.orange} />
            <pointLight position={[5, -5, 5]} intensity={0.4} color={colors.cream} />

            {/* Environment for reflections */}
            <Environment preset="sunset" />

            {/* Model */}
            <Model onReady={() => setModelReady(true)} introComplete={introComplete} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}

// Preload the model
useGLTF.preload('/praimero_log.glb')

export default ResendCube
