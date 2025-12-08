import React, { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const LayerShapes = ({ activeLayer = 0 }) => {
  const glowRef = useRef()
  const shapeRef = useRef()
  
  // Define the three shapes with their properties
  const layers = [
    {
      name: 'BLOCKCHAIN',
      shape: 'sphere',
      color: '#7B3FE4',
      scale: 1.2
    },
    {
      name: 'PROTOCOLS', 
      shape: 'cylinder',
      color: '#FF3CF0',
      scale: 1.2
    },
    {
      name: 'dAPPS',
      shape: 'cube',
      color: '#C8FF00',
      scale: 1.2
    }
  ]

  const currentLayer = layers[activeLayer]

  // Animation loop
  useFrame((state) => {
    if (!shapeRef.current) return
    
    const time = state.clock.getElapsedTime()
    
    // floating animation
    shapeRef.current.position.y = Math.sin(time * 1.5) * 0.1
    
    // rotation
    shapeRef.current.rotation.y = time * 0.5
    shapeRef.current.rotation.x = time * 0.3

    // Scale pulse
    const pulse = Math.sin(time * 2) * 0.05 + 1
    shapeRef.current.scale.setScalar(currentLayer.scale * pulse)

    // Glow animation
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.2)
      glowRef.current.rotation.z = time * 0.2
    }

    // Animate each shape
    // shapesRef.current.forEach((shape, index) => {
    //   if (!shape) return
      
    //   // Active shape floats higher and pulses
    //   if (index === activeLayer) {
    //     shape.position.y = layers[index].position[1] + Math.sin(time * 2) * 0.1
    //     shape.scale.setScalar(layers[index].scale * (1 + Math.sin(time * 3) * 0.1))
    //   } else {
    //     shape.position.y = layers[index].position[1]
    //     shape.scale.setScalar(layers[index].scale)
    //   }
      
    //   // Rotate each shape individually
    //   shape.rotation.y += 0.01
    //   shape.rotation.x += 0.005
    // })
  })

  const createShape = (layer, index) => {
    // const shapeProps = {
    //   position: layer.position,
    //   scale: layer.scale,
    //   onClick: () => onLayerChange && onLayerChange(index),
    //   onPointerOver: () => document.body.style.cursor = 'pointer',
    //   onPointerOut: () => document.body.style.cursor = 'auto'
    // }

    switch(currentLayer.shape) {
      case 'sphere':
        return <sphereGeometry args={[1, 32, 32]} />
      case 'cylinder':
        return <cylinderGeometry args={[0.8, 0.8, 1.2, 8]} />
      case 'cube':
        return <boxGeometry args={[1, 1, 1]} />
      default:
        return <sphereGeometry args={[1, 32, 32]} />
    }
  }

  return (
    <group ref={shapeRef} position={[0, 1.2, 0]}>
      {/* Main shape */}
      <mesh ref={shapeRef}>
        {createShape()}
        <meshStandardMaterial
          color={currentLayer.color}
          emissive={currentLayer.color}
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Bottom glow */}
      <mesh ref={glowRef} position={[0, -1.5, 0]}>
        <ringGeometry args={[0.5, 1.5, 32]} />
        <meshBasicMaterial
          color={currentLayer.color}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Additional outer glow */}
      <mesh position={[0, -1.5, 0.1]}>
        <ringGeometry args={[1.2, 1.8, 32]} />
        <meshBasicMaterial
          color={currentLayer.color}
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

    </group>
  )
}

// Custom material with glow effect
const ShapeMaterial = ({ color, isActive }) => {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={isActive ? 0.5 : 0.1}
      metalness={0.9}
      roughness={0.1}
      transparent
      opacity={0.9}
    />
  )
}

// Bottom glow effect
const BottomGlow = ({ position, color }) => {
  return (
    <mesh position={position}>
      <circleGeometry args={[0.8, 32]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.3}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default LayerShapes