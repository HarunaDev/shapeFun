// import { useRef, useMemo } from "react";
// import { useFrame } from "@react-three/fiber";

// const Particles = ({ count = 200 }) => {
//   const mesh = useRef();

//   const particles = useMemo(() => {
//     const temp = [];
//     for (let i = 0; i < count; i++) {
//       temp.push({
//         position: [
//           (Math.random() - 0.5) * 10,
//           Math.random() * 10 + 5, // higher starting point
//           (Math.random() - 0.5) * 10,
//         ],
//         speed: 0.005 + Math.random() * 0.001,
//       });
//     }
//     return temp;
//   }, [count]);

//   useFrame(() => {
//     const positions = mesh.current.geometry.attributes.position.array;
//     for (let i = 0; i < count; i++) {
//       let y = positions[i * 3 + 1];
//       y -= particles[i].speed;
//       if (y < -2) y = Math.random() * 10 + 5;
//       positions[i * 3 + 1] = y;
//     }
//     mesh.current.geometry.attributes.position.needsUpdate = true;
//   });

//   const positions = new Float32Array(count * 3);
//   particles.forEach((p, i) => {
//     positions[i * 3] = p.position[0];
//     positions[i * 3 + 1] = p.position[1];
//     positions[i * 3 + 2] = p.position[2];
//   });

//   return (
//     <points ref={mesh}>
//       <bufferGeometry>
//         <bufferAttribute
//           attach="attributes-position"
//           count={count}
//           array={positions}
//           itemSize={3}
//         />
//       </bufferGeometry>
//       <pointsMaterial
//         color="#ffffff"
//         size={0.05}
//         transparent
//         opacity={0.9}
//         depthWrite={false}
//       />
//     </points>
//   );
// };

// export default Particles;

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

const Particles = ({ count = 500 }) => {
  const mesh = useRef();

  // Create scattered particles in 3D space
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,  // Wider spread on X axis
          (Math.random() - 0.5) * 20,  // Even spread on Y axis  
          (Math.random() - 0.5) * 20,  // Wider spread on Z axis
        ],
        size: 0.01 + Math.random() * 0.01, // Varying sizes for stars
        opacity: 0.3 + Math.random() * 0.7, // Varying brightness
        twinkleSpeed: 0.5 + Math.random() * 2, // Different twinkle speeds
      });
    }
    return temp;
  }, [count]);

  // Optional: Add subtle twinkling effect
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    const positions = mesh.current.geometry.attributes.position.array;
    const sizes = mesh.current.geometry.attributes.size.array;
    
    for (let i = 0; i < count; i++) {
      // Subtle twinkling effect
      const twinkle = Math.sin(time * particles[i].twinkleSpeed) * 0.5 + 0.5;
      sizes[i] = particles[i].size * (0.8 + twinkle * 0.4);
    }
    
    mesh.current.geometry.attributes.size.needsUpdate = true;
  });

  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const opacities = new Float32Array(count);

  particles.forEach((p, i) => {
    positions[i * 3] = p.position[0];
    positions[i * 3 + 1] = p.position[1];
    positions[i * 3 + 2] = p.position[2];
    sizes[i] = p.size;
    opacities[i] = p.opacity;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.03}
        transparent
        opacity={0.8}
        depthWrite={false}
        sizeAttenuation={true}
        vertexColors={false}
      />
    </points>
  );
};

export default Particles;