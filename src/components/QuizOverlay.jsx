import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Brain, Zap, Clock } from 'lucide-react';

const QuizOverlay = ({
    question,
    onAnswer,
    totalQuestions,
    currentQuestionIdx,
    isAnalyzing,
    feedback
}) => {

    if (!question) return null;

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 md:p-12 z-10 w-full h-full max-w-7xl mx-auto">

            {/* Top Bar: Progress & Stats */}
            <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                    <h2 className="text-white/80 text-sm font-semibold tracking-widest uppercase">
                        Question {currentQuestionIdx + 1} / {totalQuestions}
                    </h2>
                    <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-cyan-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${((currentQuestionIdx + 1) / totalQuestions) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-white/90 text-sm font-medium backdrop-blur-md bg-white/5 border border-white/10">
                    <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span>Streak: {feedback?.streak || 0}</span>
                </div>
            </div>

            {/* Center: Question Content (Pointer events enabled for interaction) */}
            <div className="flex-1 flex flex-col justify-center items-center pointer-events-auto max-w-3xl mx-auto w-full">
                <AnimatePresence mode="wait">
                    {!isAnalyzing && (
                        <motion.div
                            key={question.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="w-full"
                        >
                            {/* Question Text */}
                            <div className="mb-8 text-center">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 border ${question.difficulty === 'Hard' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                                        question.difficulty === 'Medium' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                                            'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                    }`}>
                                    {question.difficulty}
                                </span>
                                <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight drop-shadow-md">
                                    {question.question}
                                </h1>
                            </div>

                            {/* Code Block if present */}
                            {question.code && (
                                <div className="bg-slate-950/80 backdrop-blur-sm rounded-xl p-6 mb-8 border border-white/10 shadow-xl overflow-x-auto text-left mx-auto max-w-2xl">
                                    <pre className="font-mono text-sm md:text-base text-cyan-300">
                                        {question.code}
                                    </pre>
                                </div>
                            )}

                            {/* Options Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                {question.options.map((option, idx) => (
                                    <motion.button
                                        key={idx}
                                        onClick={() => onAnswer(idx)}
                                        whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        whileTap={{ scale: 0.98 }}
                                        className="group relative p-4 md:p-6 text-left rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:border-cyan-500/50"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white group-hover:bg-cyan-500 transition-colors">
                                                {String.fromCharCode(65 + idx)}
                                            </div>
                                            <span className="text-slate-200 group-hover:text-white font-medium text-base md:text-lg">
                                                {option}
                                            </span>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Feedback / Analyzing State */}
            <AnimatePresence>
                {isAnalyzing && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                    >
                        <div className="bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex flex-col items-center">
                            <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
                            <p className="text-white font-medium text-lg animate-pulse">Analyzing Answer...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default QuizOverlay;
