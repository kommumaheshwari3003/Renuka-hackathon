import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Line = ({ start, end }) => {
    const ref = useRef();
    useFrame(() => {
        if (ref.current) {
            ref.current.geometry.setFromPoints([new THREE.Vector3(...start), new THREE.Vector3(...end)]);
        }
    });

    return (
        <line ref={ref}>
            <bufferGeometry />
            <lineBasicMaterial color="#a5f3fc" transparent opacity={0.05} linewidth={1} />
        </line>
    );
};

const Network = () => {
    const group = useRef();

    // Generate random nodes - Reduced count for subtlety
    const count = 40;
    const nodes = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            temp.push({
                position: [
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 15
                ],
                scale: Math.random() * 0.04 + 0.01 // Varied small sizes
            });
        }
        return temp;
    }, []);

    // Generate connections between nearby nodes
    const connections = useMemo(() => {
        const lines = [];
        nodes.forEach((node, i) => {
            nodes.forEach((other, j) => {
                if (i !== j) {
                    const dist = new THREE.Vector3(...node.position).distanceTo(new THREE.Vector3(...other.position));
                    if (dist < 4) {
                        lines.push([node.position, other.position]);
                    }
                }
            });
        });
        return lines;
    }, [nodes]);

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y = state.clock.getElapsedTime() * 0.05; // Gentle rotation
        }
    });

    return (
        <group ref={group}>
            {nodes.map((node, i) => (
                <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.2, 0.2]}>
                    <mesh position={node.position}>
                        <sphereGeometry args={[node.scale, 8, 8]} />
                        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
                    </mesh>
                </Float>
            ))}
            {connections.map((line, i) => (
                <Line key={i} start={line[0]} end={line[1]} />
            ))}
        </group>
    );
};

const ThreeBackground = () => {
    return (
        <div className="absolute inset-0 z-0 h-full w-full bg-[#020617]"> {/* Deep navy/black background */}
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                {/* Background Stars for depth */}
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.5} />

                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#a5f3fc" />
                <Network />
            </Canvas>
        </div>
    );
};

export default ThreeBackground;
