"use client";

import {
    PhoneOff,
    CalendarX,
    UserX,
    Calendar,
    Users,
    Star,
    AlertTriangle,
    ArrowRight,
} from "lucide-react";

export default function RevenueLeaks() {
    const leaks = [
        {
            icon: PhoneOff,
            title: "Missed Calls",
            stat: "40% of calls",
            impact: "go to voicemail",
            cost: "$200-$500 lost per call",
        },
        {
            icon: CalendarX,
            title: "No-Shows",
            stat: "25-30%",
            impact: "cancellation rate",
            cost: "Empty chairs, wasted time",
        },
        {
            icon: UserX,
            title: "Staff Burnout",
            stat: "Manual workload",
            impact: "= high turnover",
            cost: "$3,000-$5,000 per hire",
        },
        {
            icon: Calendar,
            title: "Dead Schedules",
            stat: "15-20%",
            impact: "chair time wasted",
            cost: "Revenue evaporates daily",
        },
        {
            icon: Users,
            title: "Inactive Patients",
            stat: "60-70%",
            impact: "of patient base",
            cost: "$150K-$2M sitting untapped",
        },
        {
            icon: Star,
            title: "Weak Online Presence",
            stat: "Poor reviews",
            impact: "& outdated sites",
            cost: "New patients go elsewhere",
        },
    ];

    return (
        <section id="revenue-leaks" className="py-12 lg:py-20 bg-black overflow-x-hidden w-full box-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
                {/* Section Header */}
                <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12 lg:mb-20">
                    <h2 className="text-[15px] sm:text-2xl md:text-3xl lg:text-5xl font-black mb-2 lg:mb-6 tracking-tight leading-tight">
                        <span className="text-white">
                            The Hidden Leaks
                        </span>
                        <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] via-[#f59e0b] to-[#E5A200]">
                            Draining Your Practice
                        </span>
                    </h2>
                    <p className="text-[8px] sm:text-xs md:text-base lg:text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
                        Small leaks compound into massive losses. Most practices lose{" "}
                        <span className="text-[#FCA311] font-bold">$15k-$40k/mo</span> without realizing it.
                    </p>
                </div>

                {/* Leak Cards - 3 Column Grid on mobile */}
                <div className="grid grid-cols-3 gap-1 md:gap-6 lg:gap-8 mb-4 lg:mb-12">
                    {leaks.map((leak, index) => (
                        <div
                            key={index}
                            className="group relative bg-gradient-to-br from-[#111111] to-[#0A0A0A] border border-white/5 rounded-md md:rounded-xl lg:rounded-2xl p-1.5 sm:p-3 md:p-6 lg:p-8 hover:border-red-500/30 transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-red-500/10 rounded-lg lg:rounded-xl flex items-center justify-center mb-1.5 sm:mb-3 md:mb-4 lg:mb-6 group-hover:bg-red-500/20 transition-colors">
                                <leak.icon className="text-red-500 w-3 h-3 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" />
                            </div>

                            {/* Title */}
                            <h3 className="text-[8px] sm:text-xs md:text-lg lg:text-xl font-bold text-white mb-1 lg:mb-3 leading-tight">
                                {leak.title}
                            </h3>

                            {/* Stat */}
                            <div className="text-[7px] sm:text-[10px] md:text-xl lg:text-2xl font-bold text-red-500 mb-0.5 lg:mb-2 leading-tight">
                                {leak.stat}
                            </div>

                            {/* Impact */}
                            <p className="text-gray-400 text-[5px] sm:text-[8px] md:text-xs lg:text-sm mb-1 lg:mb-4 leading-tight hidden sm:block">{leak.impact}</p>

                            {/* Cost */}
                            <p className="text-gray-500 text-[5px] sm:text-[8px] md:text-[10px] lg:text-xs font-medium border-t border-white/10 pt-1 md:pt-3 lg:pt-4 uppercase tracking-wide leading-tight">
                                {leak.cost}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA - Scaled Down 50% */}
                {/* Bottom CTA */}
                <div className="mt-8 lg:mt-16 bg-[#0a0a0a] border border-white/10 rounded-xl lg:rounded-3xl p-4 sm:p-6 md:p-10 md:flex items-center justify-between max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
                    <div className="relative z-10 text-left md:max-w-xl mb-4 md:mb-0">
                        <h3 className="text-[15px] sm:text-xl md:text-3xl font-bold text-white mb-1 lg:mb-2 tracking-tight">
                            Every Leak Compounds Together
                        </h3>
                        <p className="text-[8px] sm:text-xs md:text-base lg:text-base text-gray-400">
                            The average practice loses <span className="text-[#FCA311] font-bold">$20k-$50k/mo</span> to these preventable problems.
                        </p>
                    </div>

                    <div className="relative z-10 flex-shrink-0">
                        <button
                            onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                            className="bg-[#FCA311] text-black px-4 py-2 sm:px-6 sm:py-2.5 lg:px-8 lg:py-3 rounded-lg font-bold text-[8px] sm:text-xs md:text-base lg:text-base hover:bg-[#ffb02e] hover:scale-105 transition-all duration-200 shadow-[0_4px_20px_rgba(252,163,17,0.2)] flex items-center gap-1.5 lg:gap-2 w-full justify-center md:w-auto"
                        >
                            See Solutions
                            <ArrowRight size={12} className="sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px]" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
