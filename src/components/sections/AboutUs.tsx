"use client";

import { Target, Zap, Users } from "lucide-react";

export default function AboutUs() {
    return (
        <section id="about" className="py-4 lg:py-20 bg-black w-full box-border overflow-x-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
                <div className="max-w-7xl mx-auto">
                    {/* Section Label */}
                    <div className="text-center mb-4 sm:mb-8 lg:mb-16">
                        <span className="text-[#FCA311] text-[9px] sm:text-xs lg:text-sm font-semibold uppercase tracking-wider block mb-2 lg:mb-4">
                            About Slexium
                        </span>
                        <h2 className="text-[15px] sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white mb-2 lg:mb-6">
                            The Modern Operating System for Dental Growth
                        </h2>
                        <p className="text-[8px] sm:text-xs md:text-base lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            We're not a software company. We're not an agency. We're the AI infrastructure layer that turns your practice into a revenue-generating machine.
                        </p>
                    </div>

                    {/* Cards Grid - 3 Column on Mobile */}
                    <div className="grid grid-cols-3 gap-1 md:gap-4 lg:gap-8">
                        {/* Who We Are */}
                        <div className="bg-[#111111] border border-white/5 rounded-md md:rounded-xl lg:rounded-2xl p-1.5 sm:p-3 md:p-6 lg:p-8 hover:border-[#FCA311]/30 transition-all duration-300 group">
                            <div className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mb-1.5 sm:mb-3 md:mb-4 lg:mb-6 group-hover:bg-[#FCA311]/20 transition-colors">
                                <Target className="text-[#FCA311] w-3 h-3 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                            </div>
                            <h3 className="text-[8px] sm:text-sm md:text-lg lg:text-xl font-bold text-white mb-1 lg:mb-3 leading-tight">Who We Are</h3>
                            <p className="text-[6px] sm:text-[10px] md:text-sm lg:text-base text-gray-400 leading-tight">
                                Built by former dental practice consultants who saw practices losing millions to preventable inefficiencies.
                            </p>
                        </div>

                        {/* What We Do */}
                        <div className="bg-[#111111] border border-white/5 rounded-md md:rounded-xl lg:rounded-2xl p-1.5 sm:p-3 md:p-6 lg:p-8 hover:border-[#FCA311]/30 transition-all duration-300 group">
                            <div className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mb-1.5 sm:mb-3 md:mb-4 lg:mb-6 group-hover:bg-[#FCA311]/20 transition-colors">
                                <Zap className="text-[#FCA311] w-3 h-3 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                            </div>
                            <h3 className="text-[8px] sm:text-sm md:text-lg lg:text-xl font-bold text-white mb-1 lg:mb-3 leading-tight">What We Do</h3>
                            <p className="text-[6px] sm:text-[10px] md:text-sm lg:text-base text-gray-400 leading-tight">
                                We deploy 10 specialized AI agents that handle everything from missed calls to patient reactivation—automatically.
                            </p>
                        </div>

                        {/* Who It's For */}
                        <div className="bg-[#111111] border border-white/5 rounded-md md:rounded-xl lg:rounded-2xl p-1.5 sm:p-3 md:p-6 lg:p-8 hover:border-[#FCA311]/30 transition-all duration-300 group">
                            <div className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mb-1.5 sm:mb-3 md:mb-4 lg:mb-6 group-hover:bg-[#FCA311]/20 transition-colors">
                                <Users className="text-[#FCA311] w-3 h-3 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                            </div>
                            <h3 className="text-[8px] sm:text-sm md:text-lg lg:text-xl font-bold text-white mb-1 lg:mb-3 leading-tight">Who It's For</h3>
                            <p className="text-[6px] sm:text-[10px] md:text-sm lg:text-base text-gray-400 leading-tight">
                                General, cosmetic, and implant practices ready to stop losing revenue to manual chaos and staff limitations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
