import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

import Hero3DInteraction from './Hero3DInteraction';

const HeroSection = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]); // Text parallax
    const y2 = useTransform(scrollY, [0, 500], [0, 100]); // Visual parallax (slower)

    // 3D Tilt Effect for Button
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-100, 100], [30, -30]));
    const rotateY = useSpring(useTransform(x, [-100, 100], [-30, 30]));

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(event.clientX - centerX);
        y.set(event.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section id="home" className="relative min-h-[90vh] w-full flex items-center px-6 md:px-12 lg:px-24 overflow-hidden pt-20">
            <div className="z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                {/* Content Container (Left) */}
                <div className="w-full lg:w-3/5 perspective-1000">
                    <motion.div
                        style={{ y: y1 }}
                        initial={{ opacity: 0, x: -50, rotateY: 15 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 transform-gpu">
                            Your skills. Your goals. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                                Your personalized learning path.
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        style={{ y: y1 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8 leading-relaxed"
                    >
                        An AI-powered platform that analyzes your skills, understands your career goals, and builds a personalized learning roadmap just for you.
                    </motion.p>

                    <motion.div
                        style={{ y: y1, perspective: 1000 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <motion.div
                            className="relative group inline-block"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{ rotateX, rotateY, z: 50 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-75 transition duration-200" />
                            <button className="relative flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all duration-300 shadow-xl">
                                Start Your Journey
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* 3D Visual (Right) - Hidden on mobile/tablet, visible on desktop */}
                <div className="hidden lg:block w-full lg:w-2/5 h-[500px]">
                    <motion.div
                        style={{ y: y2 }}
                        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, delay: 0.3, type: "spring" }}
                        className="w-full h-full"
                    >
                        <Hero3DInteraction />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
