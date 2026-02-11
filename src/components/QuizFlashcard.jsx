import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Html, useCursor } from '@react-three/drei';
import * as THREE from 'three';

const QuizFlashcard = ({ question, onAnswer, disabled }) => {
    const groupRef = useRef();
    const [hovered, setHover] = useState(false);
    const prevQuestionId = useRef(question?.id);
    const transitionPhase = useRef(0); // 0=Idle, 1=Exiting, 2=Entering

    useCursor(hovered);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // Detect Question Change
        if (question?.id !== prevQuestionId.current && transitionPhase.current === 0) {
            transitionPhase.current = 1; // Start Exit
        }

        if (transitionPhase.current === 1) {
            // EXIT: Tilt backward and move into depth
            groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, -8, delta * 3);
            groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -1, delta * 3);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -Math.PI / 6, delta * 3);

            if (groupRef.current.position.z < -7) {
                transitionPhase.current = 2;
                prevQuestionId.current = question.id;

                // Reset for Entry from right
                groupRef.current.position.set(8, 0, -2);
                groupRef.current.rotation.set(0, Math.PI / 8, 0);
            }
        } else if (transitionPhase.current === 2) {
            // ENTER: Slide in from Right
            groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, delta * 4);
            groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0, delta * 4);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, delta * 4);

            if (Math.abs(groupRef.current.position.x) < 0.1) {
                groupRef.current.position.set(0, 0, 0);
                groupRef.current.rotation.set(0, 0, 0);
                transitionPhase.current = 0;
            }
        } else {
            // IDLE: Gentle Float & Subtle Mouse Interaction
            const time = state.clock.elapsedTime;
            groupRef.current.position.y = Math.sin(time * 0.5) * 0.15;

            // Very gentle Y rotation (≤ 2 degrees = ~0.035 radians)
            const targetRotY = Math.sin(time * 0.3) * 0.035 + (state.mouse.x * 0.02);
            const targetRotX = state.mouse.y * 0.02;

            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
        }
    });

    if (!question) return null;

    return (
        <group
            ref={groupRef}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
        >
            {/* Card Body */}
            <RoundedBox args={[6, 5.3, 0.2]} radius={0.15} smoothness={4} castShadow receiveShadow>
                <meshPhysicalMaterial
                    color="#ffffff"
                    roughness={0.1}
                    metalness={0.05}
                    transmission={0.02}
                    thickness={0.5}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                />
            </RoundedBox>

            {/* Text Content - Attached to Card using Html transform */}
            <Html
                transform
                center
                distanceFactor={4.5}
                position={[0, 0.15, 0.11]}
                style={{
                    width: '480px',
                    height: '410px',
                    overflow: 'hidden',
                    pointerEvents: disabled ? 'none' : 'auto',
                }}
            >
                <div className="flex flex-col items-center justify-start p-4 text-center h-full overflow-hidden">
                    {/* Difficulty Badge */}
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-2 ${question.difficulty === 'Hard' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                            question.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}>
                        {question.difficulty}
                    </span>

                    {/* Question Text Area - Fixed Height */}
                    <div className="w-full" style={{ minHeight: '60px', maxHeight: '80px' }}>
                        <h2 className="text-xl font-bold text-slate-900 leading-snug overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                            {question.question}
                        </h2>
                    </div>

                    {/* Code Block */}
                    {question.code && (
                        <div className="bg-slate-900 rounded-lg p-3 w-full overflow-hidden">
                            <pre className="font-mono text-sm text-cyan-300 text-left overflow-hidden">
                                {question.code}
                            </pre>
                        </div>
                    )}

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 gap-2.5 w-full">
                        {question.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => onAnswer && onAnswer(idx)}
                                disabled={disabled}
                                className="group p-2.5 text-left rounded-lg border border-slate-300 bg-white/90 hover:bg-cyan-50 hover:border-cyan-400 transition-all disabled:opacity-50"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-sm font-bold group-hover:bg-cyan-500 group-hover:text-white transition-colors flex-shrink-0">
                                        {String.fromCharCode(65 + idx)}
                                    </span>
                                    <span className="text-slate-800 font-medium text-sm leading-snug">
                                        {option}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </Html>
        </group>
    );
};

export default QuizFlashcard;
