import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React from 'react'
import { useMediaQuery } from 'react-responsive'
import { Room } from './Room'
import HeroLights from './HeroLights'
import { Earth } from './Earth'
import Particles from './Particles'

const HeroExperience = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)'})
    const isMobile = useMediaQuery({ query: '(max-width: 760px)'})
  return (
    <Canvas camera={{position: [0, 0, 20], fov: 50}}>
        
        <OrbitControls enablePan={false} enableZoom={!isTablet} maxDistance={10} minDistance={4} minPolarAngle={Math.PI / 6} maxPolarAngle={Math.PI / 1.8}/>

        <HeroLights />

        <Particles count={300}/>

        <group scale={isMobile ? 0.7 : 1} position={[0, 0, 0]} rotation={[0, -Math.PI /4, 0]}>
        {/* <Room /> */}
        <Earth />
        </group>
    </Canvas>
  )
}

export default HeroExperience