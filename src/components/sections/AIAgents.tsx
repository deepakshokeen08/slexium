"use client";

import { useState } from "react";
import {
  Calendar,
  XCircle,
  Zap,
  UserPlus,
  FileCheck,
  Headphones,
  Phone,
  Star,
  TrendingUp,
  Target,
  ArrowRight,
} from "lucide-react";

export default function AIAgents() {
  const [hoveredAgent, setHoveredAgent] = useState<number | null>(null);

  const agents = [
    {
      icon: Calendar,
      title: "Appointment Optimizer",
      tagline: "Fills Every Gap",
      description:
        "Intelligently fills schedule gaps by contacting available patients and booking instantly. Eliminates empty chairs and maximizes revenue per day.",
      stat: "92% avg chair utilization",
    },
    {
      icon: XCircle,
      title: "No-Show Preventer",
      tagline: "Cancellations Stop Here",
      description:
        "Predicts no-show risk using patient history and sends adaptive reminders via SMS, email, and call. Reduces cancellations by 30-40%.",
      stat: "35% fewer no-shows",
    },
    {
      icon: Zap,
      title: "Lead Converter",
      tagline: "60-Second Response",
      description:
        "Responds instantly to every inquiry across web, phone, and social. Zero leads lost to slow response times or after-hours calls.",
      stat: "100% lead capture rate",
    },
    {
      icon: UserPlus,
      title: "Patient Reactivator",
      tagline: "Brings Them Back",
      description:
        "Identifies inactive patients by treatment history and books them back automatically with personalized outreach. Your biggest untapped revenue source.",
      stat: "$10K-$25K monthly recovery",
    },
    {
      icon: FileCheck,
      title: "Treatment Closer",
      tagline: "Acceptance Increases",
      description:
        "Follows up on treatment plans, answers clinical questions, and presents financial options automatically. Pushes stalled cases to booking.",
      stat: "+34% treatment acceptance",
    },
    {
      icon: Headphones,
      title: "AI Receptionist",
      tagline: "24/7 Front Desk",
      description:
        "Answers every call instantly, triages emergencies, schedules appointments, and handles FAQs around the clock. Never miss a call again.",
      stat: "0 missed calls",
    },
    {
      icon: Phone,
      title: "Outbound Caller",
      tagline: "Zero Staff Time",
      description:
        "Automatically handles recalls, confirmations, and urgency calls with perfect execution. Your staff focuses on in-office patients only.",
      stat: "100% recall completion",
    },
    {
      icon: Star,
      title: "Review Manager",
      tagline: "5-Star Reputation",
      description:
        "Requests reviews at peak satisfaction moments and diplomatically handles negative feedback to protect your brand and rankings.",
      stat: "4.8★ average rating",
    },
    {
      icon: TrendingUp,
      title: "Revenue Forecaster",
      tagline: "Future Visibility",
      description:
        "Predicts monthly revenue with confidence intervals and shows optimization impact. Make data-driven decisions, not guesses.",
      stat: "±5% forecast accuracy",
    },
    {
      icon: Target,
      title: "Market Intelligence",
      tagline: "Beat Local Rivals",
      description:
        "Monitors competitors' pricing, reviews, and services. Provides strategic advantage for local market domination.",
      stat: "Real-time competitor data",
    },
  ];

  return (
    <section id="ai-agents" className="py-12 lg:py-20 bg-black w-full box-border overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full box-border">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 lg:mb-20">
          <h2 className="text-[15px] sm:text-2xl md:text-3xl lg:text-5xl font-black mb-2 lg:mb-6 tracking-tight leading-tight whitespace-nowrap">
            <span className="text-white">
              10 AI Agents,{" "}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] via-[#f59e0b] to-[#E5A200]">
              Zero Human Effort
            </span>
          </h2>
          <p className="text-[8px] sm:text-[10px] md:text-base lg:text-xl text-gray-400 leading-relaxed max-w-[260px] sm:max-w-none lg:max-w-3xl mx-auto">
            Each agent solves one expensive problem automatically. They work together as a coordinated system, not isolated tools.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-5 gap-1 lg:gap-6">
          {agents.map((agent, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredAgent(index)}
              onMouseLeave={() => setHoveredAgent(null)}
              className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-md lg:rounded-xl p-1 lg:p-6 hover:border-[#FCA311]/50 transition-all cursor-pointer group relative overflow-hidden h-full flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              {/* Hover Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FCA311]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative z-10 w-full flex flex-col items-center lg:items-start h-full">
                {/* Icon */}
                <div className="w-4 h-4 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-[#FCA311]/10 rounded sm:rounded-lg flex items-center justify-center mb-1 lg:mb-4 group-hover:bg-[#FCA311]/20 transition-all shrink-0">
                  <agent.icon className="text-[#FCA311] w-2.5 h-2.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </div>

                {/* Title */}
                <h3 className="text-[4px] sm:text-[8px] md:text-lg lg:text-lg font-bold text-white mb-0.5 lg:mb-1 w-full line-clamp-2">
                  {agent.title}
                </h3>

                {/* Tagline */}
                <p className="text-[#FCA311] text-[3px] sm:text-[6px] md:text-sm lg:text-sm font-semibold mb-1 lg:mb-3 w-full line-clamp-1">
                  {agent.tagline}
                </p>

                {/* Description - Shows on Hover */}
                <div
                  className={`transition-all duration-300 ${hoveredAgent === index
                    ? "max-h-40 opacity-100 hidden md:block"
                    : "max-h-0 opacity-0"
                    } overflow-hidden w-full`}
                >
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    {agent.description}
                  </p>
                </div>

                {/* Stat */}
                <div className="border-t border-white/10 pt-1 lg:pt-3 mt-auto w-full hidden md:block">
                  <p className="text-[3px] sm:text-[6px] md:text-xs lg:text-xs text-gray-500 font-semibold truncate leading-tight">
                    {agent.stat}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
