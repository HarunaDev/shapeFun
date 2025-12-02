// import { OrbitControls } from '@react-three/drei'
// import { Canvas } from '@react-three/fiber'
// import React from 'react'
// import { useMediaQuery } from 'react-responsive'
// import { Room } from './Room'
// import HeroLights from './HeroLights'
// import Particles from './Particles'
// import FloatingShapes from '../FloatingShapes'

// const HeroExperience = () => {
//     const isTablet = useMediaQuery({ query: '(max-width: 1024px)'})
//     const isMobile = useMediaQuery({ query: '(max-width: 760px)'})
//   return (
//     <Canvas camera={{position: [0, 0, 15], fov: 45}}>
        
//         <OrbitControls enablePan={false} enableZoom={!isTablet} maxDistance={20} minDistance={5} minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2}/>

//         <HeroLights />

//         <Particles count={300}/>

//         <group scale={isMobile ? 0.7 : 1} position={[0, -3.5, 0]} rotation={[0, -Math.PI /4, 0]}>
//         {/* <Room /> */}
//         <FloatingShapes />
//         </group>
//     </Canvas>
//   )
// }

// export default HeroExperience

import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import React, { useRef, useState, useEffect } from 'react'
import { useMediaQuery } from 'react-responsive'
import HeroLights from './HeroLights'
import Particles from './Particles'
import FloatingShapes from '../FloatingShapes'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const HeroExperience = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)'})
    const isMobile = useMediaQuery({ query: '(max-width: 760px)'})
    const [sequenceStep, setSequenceStep] = useState(0) // 0=block, 1=transition, 2=final
    const cameraRef = useRef()
    const blockRef = useRef()
    
    return (
        <Canvas camera={{position: [0, 0, 15], fov: 45}}>
            <OrbitControls 
                enablePan={false} 
                enableZoom={!isTablet} 
                maxDistance={20} 
                minDistance={5} 
                minPolarAngle={Math.PI / 5} 
                maxPolarAngle={Math.PI / 2}
                enabled={sequenceStep === 2} // Only enable after sequence
            />
            
            <HeroLights />
            
            {/* Main scene sequence */}
            <SceneSequence 
                sequenceStep={sequenceStep}
                setSequenceStep={setSequenceStep}
                blockRef={blockRef}
                cameraRef={cameraRef}
                isMobile={isMobile}
            />
        </Canvas>
    )
}

// Main scene controller
const SceneSequence = ({ sequenceStep, setSequenceStep, blockRef, isMobile }) => {
    const { camera } = useThree()
    const animationCompleted = useRef(false)
    
    useGSAP(() => {
        if (animationCompleted.current) return
        
        const timeline = gsap.timeline({
            onStart: () => {
                console.log("Sequence started")
                setSequenceStep(1) // Transition phase
            },
            onComplete: () => {
                console.log("Sequence completed")
                setSequenceStep(2) // Final phase
                animationCompleted.current = true
            }
        })
        
        // 1. Initial camera setup (already looking at center)
        // 2. Zoom into the block (2 seconds)
        timeline.to(camera.position, {
            z: 0.5,
            duration: 3,
            ease: "power2.inOut"
        }, 0)
        
        // 3. Make block disappear (fade out while zoomed in)
        timeline.to(blockRef.current?.material || {}, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out"
        }, 1.5)
        
        // 4. Reset camera to original position
        timeline.to(camera.position, {
            z: 15,
            duration: 0.1,
            ease: "power2.inOut"
        }, 2)
        
        return () => {
            timeline.kill()
        }
    }, [])
    
    return (
        <>
            {/* Step 0 & 1: Single big block (visible during sequence) */}
            {(sequenceStep === 0 || sequenceStep === 1) && (
                <mesh 
                    ref={blockRef} 
                    position={[0, 0, 0]} 
                    scale={isMobile ? 3 : 5}
                >
                    <boxGeometry args={[1, 1, 1]} />
                    <meshPhysicalMaterial
                        color="#7B3FE4"
                        emissive="#7B3FE4"
                        emissiveIntensity={0.5}
                        roughness={0.1}
                        metalness={0.9}
                        transparent
                        opacity={1}
                    />
                </mesh>
            )}
            
            {/* Step 2: Final scene (particles and floating shapes) */}
            {sequenceStep === 2 && (
                <>
                    <Particles count={300} />
                    <group scale={isMobile ? 0.7 : 1} position={[0, -3.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
                        <FloatingShapes />
                    </group>
                </>
            )}
        </>
    )
}

export default HeroExperience