import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, PerspectiveCamera, ContactShadows, OrbitControls } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import { generateMockQuestions } from '../utils/quizLogic';
import QuizFlashcard from '../components/QuizFlashcard';
import BeeGuide from '../components/BeeGuide';
import * as THREE from 'three';

// Custom Stars Component with depth variation
const CustomStars = () => {
    return (
        <Stars
            radius={150}
            depth={80}
            count={2000}
            factor={3}
            saturation={0}
            fade
            speed={0.3}
        />
    );
};

const SkillAssessment = () => {
    const navigate = useNavigate();

    // Quiz State
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [quizStarted, setQuizStarted] = useState(false);
    const [beeState, setBeeState] = useState('idle');
    const [feedback, setFeedback] = useState({ streak: 0, lastResult: null });

    // Initialize Quiz
    useEffect(() => {
        const mockSkills = [{ name: 'React', level: 'Intermediate' }];
        const mockGoal = 'Frontend Developer';

        const generated = generateMockQuestions(mockSkills, mockGoal);
        setQuestions(generated);

        const timer = setTimeout(() => {
            setQuizStarted(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const currentQuestion = questions[currentQuestionIdx];

    const handleAnswer = async (optionIndex) => {
        if (isAnalyzing || !currentQuestion) return;

        const isCorrect = optionIndex === currentQuestion.correct;

        setIsAnalyzing(true);
        setBeeState('thinking');

        await new Promise(resolve => setTimeout(resolve, 1500));

        if (isCorrect) {
            setBeeState('happy');
            setFeedback(prev => ({ streak: prev.streak + 1, lastResult: 'correct' }));
        } else {
            setBeeState('wrong');
            setFeedback(prev => ({ streak: 0, lastResult: 'wrong' }));
        }

        setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }));

        setTimeout(() => {
            if (currentQuestionIdx < questions.length - 1) {
                setCurrentQuestionIdx(prev => prev + 1);
                setIsAnalyzing(false);
                setBeeState('idle');
            } else {
                setIsAnalyzing(false);
                alert("Assessment Complete! Preparing your roadmap...");
                navigate('/');
            }
        }, 1500);
    };

    if (!quizStarted) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white font-sans">
                <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mb-6" />
                <h2 className="text-2xl font-bold animate-pulse">Generating Personalized Quiz...</h2>
                <div className="mt-4 text-cyan-400/60 font-mono text-sm">
                    Analyzing skills and career goals...
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-screen bg-slate-950 overflow-hidden font-sans">

            {/* 3D Scene - Full Integration */}
            <div className="absolute inset-0 z-0">
                <Canvas
                    shadows
                    dpr={[1, 2]}
                    gl={{
                        antialias: true,
                        toneMapping: THREE.ACESFilmicToneMapping,
                        toneMappingExposure: 1.2
                    }}
                >
                    <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />

                    {/* Lighting Setup */}
                    <ambientLight intensity={0.3} />
                    <spotLight
                        position={[10, 10, 10]}
                        angle={0.3}
                        penumbra={1}
                        intensity={0.8}
                        castShadow
                        shadow-mapSize={[2048, 2048]}
                    />
                    <pointLight position={[-10, 0, -5]} intensity={0.4} color="#22d3ee" />
                    <pointLight position={[10, -5, 5]} intensity={0.3} color="#a78bfa" />

                    {/* Background Stars */}
                    <CustomStars />

                    {/* Main Content - Centered in 3D space */}
                    <Suspense fallback={null}>
                        <group position={[0, 0, 0]}>
                            {/* 3D Flashcard with integrated text */}
                            <QuizFlashcard
                                question={currentQuestion}
                                onAnswer={handleAnswer}
                                disabled={isAnalyzing}
                            />

                            {/* Bee Guide - positioned relative to card */}
                            <BeeGuide
                                state={beeState}
                                cardPosition={[0, 0, 0]}
                            />
                        </group>

                        {/* Ground Shadow */}
                        <ContactShadows
                            position={[0, -3, 0]}
                            opacity={0.3}
                            scale={15}
                            blur={2}
                            far={4}
                            resolution={512}
                        />
                    </Suspense>

                    {/* Optional: Uncomment for debugging camera angles */}
                    {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
                </Canvas>
            </div>

            {/* 2D UI Overlay - Minimal, only for progress and feedback */}
            <div className="absolute top-0 left-0 w-full p-8 z-10 pointer-events-none">
                <div className="max-w-7xl mx-auto flex justify-between items-start">
                    {/* Progress Indicator */}
                    <div className="flex flex-col gap-2">
                        <h2 className="text-white/80 text-sm font-semibold tracking-widest uppercase">
                            Question {currentQuestionIdx + 1} / {questions.length}
                        </h2>
                        <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-cyan-400 transition-all duration-500"
                                style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Streak Counter */}
                    {feedback.streak > 0 && (
                        <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-white/90 text-sm font-medium backdrop-blur-md bg-white/5 border border-white/10">
                            <span className="text-yellow-400">🔥</span>
                            <span>Streak: {feedback.streak}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Analyzing Overlay */}
            {isAnalyzing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <div className="bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
                        <p className="text-white font-medium text-lg animate-pulse">Analyzing Answer...</p>
                    </div>
                </div>
            )}

        </div>
    );
};

export default SkillAssessment;
