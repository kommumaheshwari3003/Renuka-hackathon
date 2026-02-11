import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, BarChart, Code, Globe, Database, Terminal } from 'lucide-react';
import ThreeBackground from '../components/ThreeBackground';

const SKILL_CATEGORIES = [
    {
        name: "Programming Languages",
        icon: <Code className="w-5 h-5" />,
        skills: ["Python", "JavaScript", "Java", "C++", "Go", "Rust", "TypeScript"]
    },
    {
        name: "Web Technologies",
        icon: <Globe className="w-5 h-5" />,
        skills: ["React", "Node.js", "HTML/CSS", "Next.js", "Tailwind CSS", "Vue.js"]
    },
    {
        name: "Data & Core CS",
        icon: <Database className="w-5 h-5" />,
        skills: ["SQL", "Data Structures", "Algorithms", "System Design", "MongoDB"]
    },
    {
        name: "Tools & DevOps",
        icon: <Terminal className="w-5 h-5" />,
        skills: ["Git", "Docker", "AWS", "Kubernetes", "Linux", "Figma"]
    }
];

const CONFIDENCE_LEVELS = [
    { label: "Beginner", value: "beginner", color: "bg-emerald-500" },
    { label: "Intermediate", value: "intermediate", color: "bg-cyan-500" },
    { label: "Advanced", value: "advanced", color: "bg-purple-500" }
];

const SkillSelection = () => {
    const navigate = useNavigate();
    // State: { "Python": "intermediate", "React": "advanced" }
    const [selectedSkills, setSelectedSkills] = useState({});

    const toggleSkill = (skill) => {
        setSelectedSkills(prev => {
            const newSkills = { ...prev };
            if (newSkills[skill]) {
                delete newSkills[skill];
            } else {
                newSkills[skill] = "intermediate"; // Default level
            }
            return newSkills;
        });
    };

    const setConfidence = (skill, level) => {
        setSelectedSkills(prev => ({
            ...prev,
            [skill]: level
        }));
    };

    const handleContinue = () => {
        console.log("Selected Skills:", selectedSkills);
        // Navigate to career goals step
        navigate('/onboarding/goals');
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 px-4">
            <ThreeBackground />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-4xl glass-card rounded-3xl border-white/20 shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header & Progress */}
                <div className="p-8 border-b border-white/10 bg-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">Skills Assessment</h1>
                        <span className="text-sm font-semibold text-slate-500">Step 1 of 3</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "33%" }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full"
                        />
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="space-y-10">
                        {SKILL_CATEGORIES.map((category, idx) => (
                            <div key={idx}>
                                <div className="flex items-center gap-2 mb-4 text-slate-700">
                                    {category.icon}
                                    <h3 className="font-bold text-lg">{category.name}</h3>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill) => {
                                        const isSelected = !!selectedSkills[skill];
                                        return (
                                            <div key={skill} className="flex flex-col gap-2">
                                                <motion.button
                                                    layout
                                                    onClick={() => toggleSkill(skill)}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all border ${isSelected
                                                        ? 'bg-slate-900 text-white border-transparent shadow-lg'
                                                        : 'bg-white/50 text-slate-600 border-slate-200 hover:border-cyan-400 hover:text-cyan-700'
                                                        }`}
                                                >
                                                    {skill}
                                                </motion.button>

                                                {/* Confidence Selector (Animate in when selected) */}
                                                <AnimatePresence>
                                                    {isSelected && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0, y: -10 }}
                                                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                                                            exit={{ opacity: 0, height: 0, y: -10 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="bg-slate-100/50 p-1 rounded-lg flex justify-between gap-1">
                                                                {CONFIDENCE_LEVELS.map((level) => (
                                                                    <button
                                                                        key={level.value}
                                                                        onClick={() => setConfidence(skill, level.value)}
                                                                        className={`flex-1 py-1 px-1 rounded-md text-[10px] uppercase font-bold tracking-wide transition-all ${selectedSkills[skill] === level.value
                                                                            ? 'bg-white shadow text-slate-900'
                                                                            : 'text-slate-400 hover:text-slate-600'
                                                                            }`}
                                                                    >
                                                                        {level.label.slice(0, 3)}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-8 border-t border-white/10 bg-white/5 backdrop-blur-md flex justify-end">
                    <motion.button
                        layout
                        onClick={handleContinue}
                        disabled={Object.keys(selectedSkills).length === 0}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className={`px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all ${Object.keys(selectedSkills).length > 0
                            ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        Continue
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

export default SkillSelection;
