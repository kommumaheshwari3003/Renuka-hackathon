import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Torus, Float } from '@react-three/drei';
import * as THREE from 'three';

const BeeGuide = ({ state = 'idle', cardPosition = [0, 0, 0] }) => {
    const groupRef = useRef();
    const leftWingRef = useRef();
    const rightWingRef = useRef();
    const bodyRef = useRef();
    const leftEyeRef = useRef();
    const rightEyeRef = useRef();

    // Animation state
    const targetPos = useRef(new THREE.Vector3(3.5, 0.5, 1));
    const blinkTimer = useRef(0);
    const isBlinking = useRef(false);

    useEffect(() => {
        // Position bee relative to card
        const baseX = cardPosition[0] + 3.5;
        const baseY = cardPosition[1] + 0.5;
        const baseZ = cardPosition[2] + 1;

        if (state === 'idle') {
            targetPos.current.set(baseX, baseY, baseZ);
        } else if (state === 'thinking') {
            targetPos.current.set(baseX - 0.3, baseY + 0.3, baseZ + 0.3);
        } else if (state === 'happy') {
            targetPos.current.set(baseX, baseY + 0.8, baseZ);
        } else if (state === 'wrong') {
            targetPos.current.set(baseX, baseY, baseZ);
        }
    }, [state, cardPosition]);

    useFrame((stateThree, delta) => {
        const time = stateThree.clock.getElapsedTime();

        // Wing flutter
        if (leftWingRef.current && rightWingRef.current) {
            const wingSpeed = state === 'happy' ? 40 : state === 'thinking' ? 30 : 25;
            const wingAmp = 0.6;
            leftWingRef.current.rotation.z = Math.sin(time * wingSpeed) * wingAmp + 0.3;
            rightWingRef.current.rotation.z = -Math.sin(time * wingSpeed) * wingAmp - 0.3;
        }

        // Eye blink (random)
        blinkTimer.current += delta;
        if (blinkTimer.current > 3 && !isBlinking.current) {
            isBlinking.current = true;
            blinkTimer.current = 0;
        }
        if (isBlinking.current && blinkTimer.current > 0.15) {
            isBlinking.current = false;
            blinkTimer.current = 0;
        }

        if (leftEyeRef.current && rightEyeRef.current) {
            const eyeScale = isBlinking.current ? 0.1 : 1;
            leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScale, 0.3);
            rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScale, 0.3);
        }

        if (groupRef.current) {
            // Smooth position lerp
            const lerpSpeed = state === 'happy' ? 0.15 : 0.05;
            groupRef.current.position.lerp(targetPos.current, lerpSpeed);

            // State-specific rotational behavior
            if (state === 'thinking') {
                groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -0.3, 0.1);
                groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, -0.5, 0.1);
            } else if (state === 'happy') {
                // Spin with glow
                groupRef.current.rotation.y += 0.15;
                groupRef.current.position.y += Math.sin(time * 20) * 0.01;
            } else if (state === 'wrong') {
                // Gentle side wobble
                groupRef.current.rotation.z = Math.sin(time * 15) * 0.15;
                groupRef.current.rotation.y = -0.3 + Math.sin(time * 10) * 0.2;
            } else {
                // Idle
                groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.05);
                groupRef.current.rotation.y = THREE.MathUtils.lerp(
                    groupRef.current.rotation.y,
                    -0.3 + Math.sin(time * 0.5) * 0.1,
                    0.05
                );
            }
        }
    });

    return (
        <Float speed={state === 'thinking' ? 3 : 2} rotationIntensity={0.3} floatIntensity={0.8} floatingRange={[-0.15, 0.15]}>
            <group ref={groupRef} scale={0.35}>

                {/* Body - Rounder, softer with gradient effect */}
                <group ref={bodyRef}>
                    {/* Main Body - Yellow with subtle gradient */}
                    <Sphere args={[1, 32, 32]} scale={[1, 1.3, 1]} castShadow>
                        <meshStandardMaterial
                            color="#fbbf24"
                            metalness={0.2}
                            roughness={0.3}
                            emissive={state === 'happy' ? '#fbbf24' : '#000000'}
                            emissiveIntensity={state === 'happy' ? 0.3 : 0}
                        />
                    </Sphere>

                    {/* Black Stripes - using Torus for softer look */}
                    <Torus args={[1, 0.15, 16, 32]} position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
                        <meshStandardMaterial color="#1e293b" />
                    </Torus>
                    <Torus args={[1, 0.15, 16, 32]} position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
                        <meshStandardMaterial color="#1e293b" />
                    </Torus>

                    {/* Eyes - Larger, rounder, more expressive */}
                    <group ref={leftEyeRef}>
                        <Sphere args={[0.2, 16, 16]} position={[-0.35, 0.6, 0.75]} castShadow>
                            <meshStandardMaterial color="#ffffff" roughness={0.2} />
                        </Sphere>
                        <Sphere args={[0.12, 16, 16]} position={[-0.32, 0.6, 0.85]}>
                            <meshStandardMaterial color="#000000" />
                        </Sphere>
                    </group>

                    <group ref={rightEyeRef}>
                        <Sphere args={[0.2, 16, 16]} position={[0.35, 0.6, 0.75]} castShadow>
                            <meshStandardMaterial color="#ffffff" roughness={0.2} />
                        </Sphere>
                        <Sphere args={[0.12, 16, 16]} position={[0.38, 0.6, 0.85]}>
                            <meshStandardMaterial color="#000000" />
                        </Sphere>
                    </group>

                    {/* Stinger - Smaller, cuter */}
                    <Sphere args={[0.08, 8, 8]} position={[0, -1.4, 0]} scale={[1, 2, 1]}>
                        <meshStandardMaterial color="#1e293b" />
                    </Sphere>

                    {/* Antennae */}
                    <group position={[0, 1, 0]}>
                        <Sphere args={[0.03, 8, 8]} position={[-0.2, 0.3, 0]} scale={[1, 4, 1]}>
                            <meshStandardMaterial color="#1e293b" />
                        </Sphere>
                        <Sphere args={[0.06, 8, 8]} position={[-0.2, 0.5, 0]}>
                            <meshStandardMaterial color="#fbbf24" />
                        </Sphere>

                        <Sphere args={[0.03, 8, 8]} position={[0.2, 0.3, 0]} scale={[1, 4, 1]}>
                            <meshStandardMaterial color="#1e293b" />
                        </Sphere>
                        <Sphere args={[0.06, 8, 8]} position={[0.2, 0.5, 0]}>
                            <meshStandardMaterial color="#fbbf24" />
                        </Sphere>
                    </group>
                </group>

                {/* Wings - More organic, translucent */}
                <group position={[0, 0.5, -0.3]}>
                    <group ref={leftWingRef} position={[-0.7, 0, 0]} rotation={[0, 0, 0.3]}>
                        <Sphere args={[0.7, 32, 16]} scale={[1.2, 0.05, 0.8]} castShadow>
                            <meshPhysicalMaterial
                                color="#e0f2fe"
                                transparent
                                opacity={0.4}
                                transmission={0.6}
                                roughness={0.1}
                                metalness={0.1}
                                side={THREE.DoubleSide}
                            />
                        </Sphere>
                    </group>
                    <group ref={rightWingRef} position={[0.7, 0, 0]} rotation={[0, 0, -0.3]}>
                        <Sphere args={[0.7, 32, 16]} scale={[1.2, 0.05, 0.8]} castShadow>
                            <meshPhysicalMaterial
                                color="#e0f2fe"
                                transparent
                                opacity={0.4}
                                transmission={0.6}
                                roughness={0.1}
                                metalness={0.1}
                                side={THREE.DoubleSide}
                            />
                        </Sphere>
                    </group>
                </group>

                {/* Happy Glow Effect */}
                {state === 'happy' && (
                    <pointLight position={[0, 0, 0]} intensity={1.5} distance={3} color="#fbbf24" />
                )}
            </group>
        </Float>
    );
};

export default BeeGuide;
