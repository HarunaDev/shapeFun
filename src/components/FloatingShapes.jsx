import React, { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const FloatingShapes = () => {
  const shapesRef = useRef([])
  const clockRef = useRef(new THREE.Clock())

  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  
  // Shapes configuration
  const shapesConfig = useMemo(() => {
    const colors = ['#7B3FE4', '#FF3CF0', '#C8FF00']
    const geometries = [
      { type: 'box', create: () => new THREE.BoxGeometry(1, 1, 1) },
      { type: 'sphere', create: () => new THREE.SphereGeometry(0.8, 32, 16) },
      { type: 'torus', create: () => new THREE.TorusGeometry(0.6, 0.2, 16, 32) },
      { type: 'cone', create: () => new THREE.ConeGeometry(0.6, 1.2, 32) },
      { type: 'icosahedron', create: () => new THREE.IcosahedronGeometry(0.8) },
      { type: 'torusKnot', create: () => new THREE.TorusKnotGeometry(0.5, 0.2, 64, 8) }
    ]
    
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      ],
      scale: 0.4 + Math.random() * 0.8,
      scaleSpeed: 0.3 + Math.random() * 0.7,
      rotationSpeed: [
        Math.random() * 0.01,
        Math.random() * 0.01,
        Math.random() * 0.01
      ],
      floatSpeed: 0.5 + Math.random(),
      floatAmount: 0.5 + Math.random(),
      color: colors[Math.floor(Math.random() * colors.length)],
      geometry: geometries[Math.floor(Math.random() * geometries.length)],
      morphDuration: 3 + Math.random() * 7,
      nextMorphTime: Math.random() * 5
    }))
  }, [])

  // This hook MUST be inside Canvas
  useFrame(() => {
    const time = clockRef.current.getElapsedTime()
    
    shapesRef.current.forEach((shape, i) => {
      if (!shape) return
      const config = shapesConfig[i]
      
      // Floating animation
      const floatY = Math.sin(time * config.floatSpeed) * config.floatAmount
      shape.position.y = config.position[1] + floatY
      
      // Gentle drifting
      shape.position.x += Math.sin(time * 0.1 + i) * 0.01
      shape.position.z += Math.cos(time * 0.1 + i) * 0.01
      
      // Pulsing scale
      const scalePulse = 0.8 + 0.2 * Math.sin(time * config.scaleSpeed)
      shape.scale.setScalar(config.scale * scalePulse)
      
      // Rotation
      shape.rotation.x += config.rotationSpeed[0]
      shape.rotation.y += config.rotationSpeed[1]
      shape.rotation.z += config.rotationSpeed[2]
      
      // Color pulse
      const material = shape.material
      if (material.emissive) {
        const pulse = 0.1 + 0.05 * Math.sin(time * 2 + i)
        material.emissiveIntensity = pulse
      }

      const isActive = activeId === config.id;
      const isHovered = hoveredId === config.id;

      let activePulse = 1;
      if (isActive) {
        // A stronger, faster pulse for active state
        activePulse = 1 + 0.3 * Math.sin(time * 10);
      } else if (isHovered) {
        // A subtle pulse for hover state
        activePulse = 1 + 0.1 * Math.sin(time * 5);
      }
      shape.scale.setScalar(config.scale * scalePulse * activePulse);

      // Example: Change material color on hover
      if (shape.material) {
        // Reset to original color if not hovered
        if (!isHovered && shape.material.color.getHexString() !== config.color.replace('#', '')) {
          shape.material.color.set(config.color);
        }
      }
    })
  })

  return (
    <group>
      {shapesConfig.map((config, i) => (
        <mesh
          key={config.id}
          ref={el => shapesRef.current[i] = el}
          geometry={config.geometry.create()}
          position={config.position}
          scale={config.scale}

          onClick={(event) => {
            event.stopPropagation(); // Prevents event from affecting other shapes behind[citation:10]
            console.log(`Clicked shape ${config.id}`);
            setActiveId(activeId === config.id ? null : config.id); // Toggle active state
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            setHoveredId(config.id);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={(event) => {
            setHoveredId(null);
            document.body.style.cursor = 'default';
          }}

        >
          <meshPhysicalMaterial
            color={config.color}
            emissive={config.color}
            emissiveIntensity={0.1}
            roughness={0.2}
            metalness={0.7}
            clearcoat={1}
            clearcoatRoughness={0}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  )
}

export default FloatingShapes