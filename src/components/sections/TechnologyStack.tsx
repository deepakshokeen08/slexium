"use client";

import { motion } from "framer-motion";
import {
    Bot,
    Code2,
    Cpu,
    Database,
    Globe,
    Layers,
    Server,
    Sparkles,
    Terminal,
    Zap
} from "lucide-react";

export default function TechnologyStack() {
    const aiModels = [
        { name: "GPT-4o", icon: Bot, color: "text-emerald-400" },
        { name: "Gemini 1.5 Pro", icon: Sparkles, color: "text-blue-400" },
        { name: "Claude 3.5 Sonnet", icon: Cpu, color: "text-orange-400" },
        { name: "Grok 1.5", icon: Terminal, color: "text-gray-200" },
        { name: "Llama 3", icon: Zap, color: "text-blue-500" },
    ];

    const devStack = [
        { name: "React 19", icon: Code2, color: "text-cyan-400" },
        { name: "Next.js 15", icon: Globe, color: "text-white" },
        { name: "Python 3.12", icon: Terminal, color: "text-yellow-300" },
        { name: "Supabase", icon: Database, color: "text-emerald-400" },
        { name: "Vercel", icon: Server, color: "text-white" },
        { name: "Tailwind v4", icon: Layers, color: "text-cyan-300" },
    ];

    const duplicatedAiModels = [...aiModels, ...aiModels, ...aiModels, ...aiModels];
    const duplicatedDevStack = [...devStack, ...devStack, ...devStack, ...devStack];

    return (
        <section className="py-4 lg:py-24 bg-black relative overflow-hidden flex flex-col items-center justify-center min-h-0 lg:min-h-[600px] w-full box-border">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FCA311]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center mb-10 lg:mb-20 w-full box-border">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span className="text-[#FCA311] text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] mb-2 lg:mb-4 block">
                        The Engine Room
                    </span>
                    <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-6xl font-black text-white mb-3 lg:mb-6 tracking-tight">
                        Powered By <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] to-[#ffb02e]">Giants.</span>
                    </h2>
                    <p className="text-gray-400 max-w-6xl mx-auto text-xs md:text-lg lg:text-lg font-medium tracking-wide">
                        We orchestrate the world's most advanced AI models and infrastructure to run your practice.
                    </p>
                </motion.div>
            </div>

            {/* Infinite Marquee - Row 1 (Right) */}
            <div className="w-full overflow-hidden mb-10 relative group">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex space-x-8 whitespace-nowrap"
                        animate={{ x: "-50%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 40,
                        }}
                    >
                        {duplicatedAiModels.map((tech, i) => (
                            <div
                                key={i}
                                className="inline-flex items-center space-x-1.5 lg:space-x-3 bg-white/[0.03] border border-white/5 px-3 py-1.5 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-lg lg:rounded-xl backdrop-blur-md hover:bg-white/[0.08] transition-colors mr-4 lg:mr-8"
                            >
                                <tech.icon className={`w-3 h-3 md:w-5 md:h-5 lg:w-5 lg:h-5 ${tech.color}`} />
                                <span className="text-[10px] md:text-base lg:text-lg font-bold text-gray-300 tracking-tight">{tech.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Infinite Marquee - Row 2 (Left) */}
            <div className="w-full overflow-hidden relative group">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex space-x-8 whitespace-nowrap"
                        initial={{ x: "-50%" }} // Start from -50% to scroll towards 0
                        animate={{ x: "0%" }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 45,
                        }}
                    >
                        {duplicatedDevStack.map((tech, i) => (
                            <div
                                key={i}
                                className="inline-flex items-center space-x-1.5 lg:space-x-3 bg-white/[0.03] border border-white/5 px-3 py-1.5 md:px-5 md:py-2.5 lg:px-6 lg:py-3 rounded-lg lg:rounded-xl backdrop-blur-md hover:bg-white/[0.08] transition-colors mr-4 lg:mr-8"
                            >
                                <tech.icon className={`w-3 h-3 md:w-5 md:h-5 lg:w-5 lg:h-5 ${tech.color}`} />
                                <span className="text-[10px] md:text-base lg:text-lg font-bold text-gray-300 tracking-tight">{tech.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

        </section>
    );
}
