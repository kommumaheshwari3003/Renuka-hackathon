import { motion } from 'framer-motion';

const steps = [
    {
        num: "01",
        title: "Input Skills",
        desc: "Tell us what you already know."
    },
    {
        num: "02",
        title: "Set Goals",
        desc: "Define your dream job or role."
    },
    {
        num: "03",
        title: "AI Analysis",
        desc: "We analyze skill gaps instantly."
    },
    {
        num: "04",
        title: "Get Roadmap",
        desc: "Receive your custom learning path."
    }
];

const HowItWorks = () => {
    return (
        <div id="how-it-works" className="w-full relative z-10 py-32 px-6 md:px-12 lg:px-24 scroll-mt-20 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-24 text-center relative z-10"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">How It Works</h2>
                <div className="h-1 w-24 bg-cyan-500 rounded-full mx-auto shadow-[0_0_20px_rgba(6,182,212,0.5)]"></div>
            </motion.div>

            <div className="relative max-w-6xl mx-auto perspective-1000">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent -translate-y-1/2 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30, rotateY: -15 }}
                            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2, type: "spring" }}
                            whileHover={{
                                y: -15,
                                scale: 1.05,
                                rotateX: 5,
                                rotateY: 5,
                                z: 50,
                                transition: { duration: 0.3 }
                            }}
                            className="relative group transform-gpu"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            {/* Step Number Badge */}
                            <div className="w-16 h-16 mx-auto mb-6 bg-neutral-900/80 backdrop-blur-md border border-cyan-500/30 rounded-full flex items-center justify-center text-2xl font-bold text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)] group-hover:scale-110 group-hover:border-cyan-400 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300 relative z-10 transform-gpu" style={{ transform: "translateZ(30px)" }}>
                                {step.num}
                            </div>

                            {/* Card Content */}
                            <div className="glass-card p-6 rounded-2xl text-center h-full border-t border-white/50 relative overflow-hidden group-hover:border-cyan-400/50 transition-colors transform-gpu" style={{ transformStyle: "preserve-3d" }}>
                                <div className="absolute inset-0 bg-gradient-to-b from-cyan-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10 transform-gpu" style={{ transform: "translateZ(20px)" }}>{step.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed relative z-10 transform-gpu" style={{ transform: "translateZ(10px)" }}>{step.desc}</p>
                            </div>

                            {/* Mobile Connector (Vertical) */}
                            {index !== steps.length - 1 && (
                                <div className="lg:hidden absolute bottom-[-48px] left-1/2 w-1 h-12 bg-gradient-to-b from-cyan-500/30 to-transparent -translate-x-1/2" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
