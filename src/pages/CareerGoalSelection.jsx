import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Code, BarChart, Database, Cloud, Shield, Cpu, Clock, Briefcase } from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';

const CAREER_PATHS = [
    {
        id: 'fullstack',
        title: "Full Stack Developer",
        icon: <Code className="w-8 h-8 text-cyan-400" />,
        description: "Build comprehensive web applications from front to back."
    },
    {
        id: 'data-scientist',
        title: "Data Scientist",
        icon: <BarChart className="w-8 h-8 text-purple-400" />,
        description: "Analyze complex data to derive actionable business insights."
    },
    {
        id: 'ai-engineer',
        title: "AI Engineer",
        icon: <Cpu className="w-8 h-8 text-rose-400" />,
        description: "Develop intelligent systems and train machine learning models."
    },
    {
        id: 'cloud-architect',
        title: "Cloud Architect",
        icon: <Cloud className="w-8 h-8 text-sky-400" />,
        description: "Design and manage scalable, secure cloud infrastructure."
    },
    {
        id: 'security',
        title: "Cyber Security",
        icon: <Shield className="w-8 h-8 text-emerald-400" />,
        description: "Protect systems and networks from digital attacks."
    },
    {
        id: 'backend',
        title: "Backend Engineer",
        icon: <Database className="w-8 h-8 text-amber-400" />,
        description: "Architect robust server-side logic and databases."
    }
];

const TIMELINES = [
    { label: "3 Months", value: "3m" },
    { label: "6 Months", value: "6m" },
    { label: "1 Year", value: "1y" },
    { label: "Flexible", value: "flex" }
];

const CareerGoalSelection = () => {
    const navigate = useNavigate();
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [selectedTimeline, setSelectedTimeline] = useState(null);

    const handleContinue = () => {
        if (selectedGoal) {
            console.log("Goal:", selectedGoal, "Timeline:", selectedTimeline);
            // Navigate to assessment
            navigate('/onboarding/assessment');
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 px-4">
            <ThreeBackground />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-5xl glass-card rounded-3xl border-white/20 shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header & Progress */}
                <div className="p-8 border-b border-white/10 bg-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">Choose Your Path</h1>
                        <span className="text-sm font-semibold text-slate-500">Step 2 of 3</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: "33%" }}
                            animate={{ width: "66%" }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full"
                        />
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">

                    {/* Career Grid */}
                    <div className="mb-10">
                        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-cyan-600" />
                            Select your specialized career goal
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {CAREER_PATHS.map((career) => (
                                <motion.div
                                    key={career.id}
                                    onClick={() => setSelectedGoal(career.id)}
                                    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 relative group ${selectedGoal === career.id
                                        ? 'bg-slate-900 border-cyan-500 shadow-xl'
                                        : 'bg-white/60 border-transparent hover:border-cyan-200 hover:bg-white/80'
                                        }`}
                                >
                                    <div className={`p-3 rounded-xl w-fit mb-4 transition-colors ${selectedGoal === career.id ? 'bg-white/10' : 'bg-slate-100'
                                        }`}>
                                        {career.icon}
                                    </div>
                                    <h3 className={`text-lg font-bold mb-2 transition-colors ${selectedGoal === career.id ? 'text-white' : 'text-slate-900'
                                        }`}>
                                        {career.title}
                                    </h3>
                                    <p className={`text-sm leading-relaxed transition-colors ${selectedGoal === career.id ? 'text-slate-400' : 'text-slate-600'
                                        }`}>
                                        {career.description}
                                    </p>

                                    {/* Selection Ring */}
                                    {selectedGoal === career.id && (
                                        <motion.div
                                            layoutId="ring"
                                            className="absolute inset-0 border-2 border-cyan-500 rounded-2xl pointer-events-none"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Timeline Selection */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-cyan-600" />
                            What is your desired timeline?
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {TIMELINES.map((time) => (
                                <button
                                    key={time.value}
                                    onClick={() => setSelectedTimeline(time.value)}
                                    className={`px-6 py-3 rounded-xl font-medium transition-all ${selectedTimeline === time.value
                                        ? 'bg-cyan-500 text-white shadow-lg scale-105'
                                        : 'bg-white/50 text-slate-600 hover:bg-white hover:text-cyan-700'
                                        }`}
                                >
                                    {time.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                </div>

                {/* Footer Actions */}
                <div className="p-8 border-t border-white/10 bg-white/5 backdrop-blur-md flex justify-end">
                    <motion.button
                        layout
                        onClick={handleContinue}
                        disabled={!selectedGoal}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className={`px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all ${selectedGoal
                            ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        Start Skill Assessment
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

export default CareerGoalSelection;
