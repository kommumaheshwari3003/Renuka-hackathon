import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Capsule, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

const StudentAvatar = () => {
    return (
        <group position={[-1.2, -0.6, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                {/* Body */}
                <Capsule args={[0.25, 0.7, 4, 8]}>
                    <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.6} />
                </Capsule>
                {/* Head */}
                <Sphere args={[0.22, 32, 32]} position={[0, 0.65, 0]}>
                    <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.6} />
                </Sphere>
            </Float>
        </group>
    );
};

const AICompanion = () => {
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            const t = clock.getElapsedTime();
            ref.current.position.y = Math.sin(t * 2) * 0.1 + 0.5; // Hover
            ref.current.scale.setScalar(1 + Math.sin(t * 4) * 0.05); // Rapid pulse
        }
    });

    return (
        <group position={[-0.6, 0.2, 0.5]}>
            <mesh ref={ref}>
                <sphereGeometry args={[0.12, 32, 32]} />
                <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={3} toneMapped={false} />
            </mesh>
            <pointLight distance={3} intensity={2} color="#06b6d4" />
        </group>
    );
};

const SkillNode = ({ position, index }) => {
    const ref = useRef();
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        // Sequential lighting effect moving along the path
        const cycle = (t * 0.8) % 5; // 5 second cycle approx
        // Activate if cycle is near the index
        const dist = Math.abs(cycle - index);
        const active = dist < 0.5;

        if (ref.current) {
            ref.current.material.emissiveIntensity = active ? 2.5 : 0.2;
            ref.current.scale.setScalar(active ? 1.3 : 1);
        }
    });

    return (
        <mesh ref={ref} position={position}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.2} toneMapped={false} />
        </mesh>
    );
};

const Milestone = ({ position }) => {
    const ref = useRef();
    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.5;
            ref.current.rotation.z = Math.sin(clock.getElapsedTime()) * 0.2;
        }
    });

    return (
        <group position={position}>
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <group ref={ref}>
                    {/* Visual representation of a Career/Trophy/Goal */}
                    <mesh>
                        <icosahedronGeometry args={[0.25, 0]} />
                        <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={0.5} wireframe />
                    </mesh>
                    <mesh>
                        <icosahedronGeometry args={[0.15, 2]} />
                        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2} toneMapped={false} />
                    </mesh>
                </group>
                {/* Goal Light */}
                <pointLight distance={4} intensity={2} color="#fbbf24" />
            </Float>
        </group>
    );
}

const Roadmap = () => {
    // Curve points representing the learning path
    const curve = useMemo(() => {
        return new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.6, -0.4, 0), // Start near student
            new THREE.Vector3(0.2, -0.2, 0.2),
            new THREE.Vector3(0.8, 0.4, -0.2),
            new THREE.Vector3(1.4, 0.8, 0),
            new THREE.Vector3(2.0, 0.5, 0) // End milestone
        ]);
    }, []);

    const geometry = useMemo(() => {
        return new THREE.TubeGeometry(curve, 64, 0.015, 8, false);
    }, [curve]);

    // Skill Nodes positions at 20%, 40%, 60%, 80%
    const nodePositions = [0.1, 0.35, 0.6, 0.8];

    return (
        <group>
            {/* The Path Tube */}
            <mesh geometry={geometry}>
                <meshBasicMaterial color="#0e7490" transparent opacity={0.4} />
            </mesh>

            {/* Skill Nodes along path */}
            {nodePositions.map((t, i) => {
                const pos = curve.getPoint(t);
                return (
                    <SkillNode key={i} position={[pos.x, pos.y, pos.z]} index={i + 1} /> // +1 to offset cycle for student start
                );
            })}

            {/* Career Milestone at the end */}
            <Milestone position={curve.getPoint(1)} />
        </group>
    );
};

const NarrativeScene = () => {
    const groupRef = useRef();

    useFrame((state) => {
        if (groupRef.current) {
            // Gentle floating rotation for the whole scene
            groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <group ref={groupRef} rotation={[0.1, -0.2, 0]} position={[-0.2, -0.3, 0]}>
            <StudentAvatar />
            <AICompanion />
            <Roadmap />
            {/* Subtle particles for atmosphere */}
            <Sparkles count={40} scale={4} size={2} speed={0.4} opacity={0.3} color="#ccfbf1" />
        </group>
    )
}

const Hero3DInteraction = () => {
    return (
        <div className='w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing'>
            <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
                {/* Lighting Setup */}
                <ambientLight intensity={0.4} />
                {/* Rim light for student */}
                <pointLight position={[-3, 1, 3]} intensity={1} color="#e0f2fe" />
                {/* Fill light */}
                <pointLight position={[3, 2, 5]} intensity={0.5} color="#0891b2" />

                <NarrativeScene />

                {/* Environment for better reflections on avatar */}
                {/* <Environment preset="city" blur={1} /> */}
            </Canvas>
        </div>
    )
}

export default Hero3DInteraction;
