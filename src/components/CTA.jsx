import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const CTA = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <div ref={ref} id="cta" className="w-full py-32 px-6 flex items-center justify-center relative z-10 scroll-mt-20 overflow-hidden perspective-1000">
            {/* Background Gradient Splash - Parallax */}
            <motion.div style={{ y }} className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 via-purple-900/20 to-transparent pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
                className="glass-card p-12 md:p-16 rounded-3xl text-center max-w-4xl relative z-10 border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.15)] transform-gpu"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-display">
                    Start building your future today.
                </h2>
                <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                    Stop guessing. Start learning with purpose. Join thousands of learners achieving their dreams.
                </p>
                <div className="relative group inline-block">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative px-10 py-5 bg-slate-900 text-white font-bold text-lg rounded-full hover:bg-slate-800 transition-all shadow-xl"
                    >
                        Get Started Now
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

export default CTA;
