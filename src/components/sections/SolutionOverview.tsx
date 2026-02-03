"use client";

import { Globe, TrendingUp, MessageSquare, Bot, Database } from "lucide-react";

export default function SolutionOverview() {
    const layers = [
        {
            icon: Globe,
            number: "01",
            title: "Digital Foundation",
            description:
                "Website that converts high-intent traffic into booked appointments, not just visitors.",
        },
        {
            icon: TrendingUp,
            number: "02",
            title: "Growth Engine",
            description:
                "Internal revenue drivers: reputation, visibility, referrals. Attracts new patients continuously.",
        },
        {
            icon: MessageSquare,
            number: "03",
            title: "Communication Hub",
            description:
                "Smart calls, texts, follow-ups. Every patient touchpoint handled automatically 24/7.",
        },
        {
            icon: Bot,
            number: "04",
            title: "AI Agent Network",
            description:
                "10 specialized agents: scheduling, no-show prevention, reactivation, billing, and more.",
        },
        {
            icon: Database,
            number: "05",
            title: "Data Backbone",
            description:
                "One source of truth. Unlimited patient data + revenue intelligence in real-time.",
        },
    ];

    return (
        <section id="solution" className="py-12 lg:py-20 bg-black w-full box-border overflow-x-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
                {/* Section Header */}
                <div className="text-center mb-8 lg:mb-16">
                    <span className="text-[#FCA311] text-[9px] sm:text-xs lg:text-sm font-semibold uppercase tracking-wider block mb-2 lg:mb-4">
                        Solution Overview
                    </span>
                    <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white mb-3 lg:mb-6">
                        Meet Your AI Operating System
                    </h2>
                    <p className="text-[8px] sm:text-xs md:text-base lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Not software. Not an agency. A complete system that runs your practice like a precision machine. Each layer compounds to remove leakage and scale revenue.
                    </p>
                </div>

                {/* Timeline Layers */}
                <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
                    {layers.map((layer, index) => (
                        <div
                            key={index}
                            className="relative bg-[#111] border border-white/5 rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-[#FCA311]/30 transition-all duration-300 group hover:-translate-y-1 w-full"
                        >
                            {/* Connector Line */}
                            {index !== layers.length - 1 && (
                                <div className="absolute left-[2.25rem] sm:left-[3.25rem] md:left-[4.25rem] top-full w-px h-4 md:h-6 bg-[#FCA311]/20 z-0"></div>
                            )}

                            <div className="flex flex-row items-start space-x-4 sm:space-x-6 md:space-x-8 relative z-10 w-full h-full">
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-[#FCA311]/10 rounded-xl flex items-center justify-center group-hover:bg-[#FCA311]/20 transition-all duration-300 border border-[#FCA311]/20 group-hover:border-[#FCA311]/40 shadow-lg shadow-[#FCA311]/5">
                                        <layer.icon className="text-[#FCA311] w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 pt-1">
                                    <div className="flex items-center space-x-3 mb-1 sm:mb-2">
                                        <span className="text-[#FCA311]/60 font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.2em]">
                                            {layer.number}
                                        </span>
                                        <h3 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-white leading-tight">
                                            {layer.title}
                                        </h3>
                                    </div>
                                    <p className="text-gray-400 leading-relaxed text-[11px] sm:text-sm md:text-base lg:text-lg">
                                        {layer.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Statement */}
                <div className="text-center mt-6 lg:mt-8 bg-[#111] border border-white/5 rounded-lg p-3 sm:p-4 lg:p-4 w-fit mx-auto px-4 sm:px-8 lg:px-10 max-w-[95%] lg:max-w-none">
                    <p className="text-[8px] sm:text-xs md:text-sm text-gray-300">
                        Each layer builds on the last.{" "}
                        <span className="text-[#FCA311] font-semibold">
                            Together, they generate revenue 24/7.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}
