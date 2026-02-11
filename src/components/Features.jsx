import { motion } from 'framer-motion';
import { Target, Lightbulb, Compass, BarChart, BookOpen, Layers } from 'lucide-react';

const problems = [
    {
        icon: <BarChart className="w-8 h-8 text-red-500" />,
        title: "One-size-fits-all",
        description: "Traditional aggregation platforms force the same curriculum on everyone, regardless of skill level."
    },
    {
        icon: <Compass className="w-8 h-8 text-amber-500" />,
        title: "No Clear Direction",
        description: "Learners feel lost without guidance on what specific skills they need to achieve their career goals."
    },
    {
        icon: <Target className="w-8 h-8 text-orange-500" />,
        title: "Disconnected Skills",
        description: "Learning random skills without understanding how they fit into the bigger picture of a career."
    }
];

const features = [
    {
        icon: <Lightbulb className="w-6 h-6 text-cyan-600" />,
        title: "AI Skill Assessment",
        description: "Deep analysis of your current capabilities to find gaps."
    },
    {
        icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
        title: "Personalized Paths",
        description: "Curated learning roadmaps tailored exacly to you."
    },
    {
        icon: <Layers className="w-6 h-6 text-blue-600" />,
        title: "Adaptive Learning",
        description: "The curriculum evolves as you progress and grow."
    },
    {
        icon: <BarChart className="w-6 h-6 text-emerald-600" />,
        title: "Career Tracking",
        description: "Visualize your readiness for your dream role in real-time."
    }
];

const Features = () => {
    return (
        <div id="features" className="w-full relative z-10 py-24 px-6 md:px-12 lg:px-24 scroll-mt-20 perspective-1000">
            {/* Problems Section */}
            <div className="mb-40">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Why traditional learning fails</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">Most platforms treat you like a statistic. We treat you like an individual.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {problems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30, rotateX: 10 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                            whileHover={{
                                y: -10,
                                scale: 1.05,
                                rotateX: 5,
                                rotateY: 5,
                                z: 50,
                                transition: { duration: 0.3 }
                            }}
                            className="glass-card p-8 rounded-2xl relative group overflow-hidden border-white/60 transform-gpu"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <div className="mb-6 relative z-10 bg-slate-50 p-4 rounded-xl w-fit shadow-sm group-hover:scale-110 transition-transform duration-300 transform-gpu" style={{ transform: "translateZ(20px)" }}>
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10 transform-gpu" style={{ transform: "translateZ(30px)" }}>{item.title}</h3>
                            <p className="text-slate-600 leading-relaxed relative z-10 transform-gpu" style={{ transform: "translateZ(20px)" }}>{item.description}</p>

                            {/* Warm Glow Effect - Simpler/Subtler */}
                            <div className={`absolute bottom-0 right-0 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full ${index === 0 ? "bg-red-500" : index === 1 ? "bg-amber-500" : "bg-orange-500"
                                }`} />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Features Section */}
            <div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Powered by Advanced AI</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">Our engine understands the nuance of every skill and career requirement.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{
                                y: -6,
                                scale: 1.05,
                                rotateY: 5,
                                z: 30,
                                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)"
                            }}
                            className="glass-card p-6 rounded-xl border-white/60 group transform-gpu"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <div className="mb-4 p-3 bg-cyan-50 rounded-lg w-fit group-hover:bg-cyan-100 transition-colors transform-gpu" style={{ transform: "translateZ(20px)" }}>
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2 transform-gpu" style={{ transform: "translateZ(10px)" }}>{feature.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed transform-gpu" style={{ transform: "translateZ(10px)" }}>{feature.description}</p>

                            {/* Cool Glow Effect */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 rounded-xl transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Features;
