import { OrbitControls, Text } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { useState, useRef, useEffect } from 'react'
import { useMediaQuery } from 'react-responsive'
// import { Room } from './Room'
import HeroLights from './HeroLights'
import Particles from './Particles'
// import FloatingShapes from '../FloatingShapes'
import { Ring } from './Ring'
import * as THREE from 'three'
// import TechnologyLayer from './TechnologyLayer'
import LayerShapes from './LayerShapes'

const LayerExperience = ({onLayerChange}) => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)'})
    const isMobile = useMediaQuery({ query: '(max-width: 760px)'})

    const [activeLayer, setActiveLayer] = useState(0)
    
    // const layerTexts = [
    //     { title: "BASE LAYER", subtitle: "Blockchain", color: "#7B3FE4" },
    //     { title: "MIDDLE LAYER", subtitle: "Protocols", color: "#FF3CF0" },
    //     { title: "TOP LAYER", subtitle: "dApps", color: "#C8FF00" }
    // ]

    const handleLayerChange = (index) => {
      setActiveLayer(index)
      if (onLayerChange) onLayerChange(index)
    }

    // Auto-switch between layers every 3 seconds
    useEffect(() => {
      const interval = setInterval(() => {
        setActiveLayer((prev) => {
          const next = (prev + 1) % 3
          if (onLayerChange) onLayerChange(next)
          return next
        })
      }, 3000)
      
      return () => clearInterval(interval)
    }, [onLayerChange])

  return (
    <Canvas camera={{position: [0, 0, 15], fov: 45}}>
        
        <OrbitControls enablePan={false} enableZoom={!isTablet} maxDistance={20} minDistance={5} minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2} autoRotate autoRotateSpeed={0.3}/>

        <HeroLights />

        <Particles count={300}/>

        <group scale={isMobile ? 0.7 : 1} position={[0, -3.5, 0]} rotation={[0, -Math.PI /4, 0]}>
          <Ring scale={[2.2, 2.2, 2.2]}/>

          <group position={[0, 2.5, 0]}>
            <LayerShapes activeLayer={activeLayer} onLayerChange={handleLayerChange} />
          </group>
        </group>


{/* <Text
            position={[-4, 1.5, 0]}
            fontSize={0.4}
            color="white"
            anchorX="left"
            anchorY="middle"
        >
            {layerTexts[activeLayer].title}
        </Text>
        <Text
            position={[-4, 0.5, 0]}
            fontSize={0.7}
            color={layerTexts[activeLayer].color}
            anchorX="left"
            anchorY="middle"
        >
            {layerTexts[activeLayer].subtitle}
        </Text>

        <TechnologyLayer 
            activeLayer={activeLayer} 
            setActiveLayer={setActiveLayer}
            scale={isMobile ? 0.8 : isTablet ? 1 : 1.2}
        /> */}

    </Canvas>
  )
}

export default LayerExperience