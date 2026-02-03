"use client";

import { Check, Zap, Crown, Sparkles } from "lucide-react";
import { useQuery } from "@/hooks/useQuery";

export default function Pricing() {
  const { openQuery } = useQuery();
  const plans = [
    {
      name: "Essential",
      subtitle: "Premium Website Foundation",
      icon: Sparkles,
      price: 2999,
      setup: "One-time investment",
      features: [
        {
          category: "High-Performance Foundation",
          items: [
            "Custom Mobile-First Design (Sub-2s Load Speed)",
            "SEO-Optimized for 'Dentists Near Me'",
            "Professional Branding & Credibility Signals",
          ],
        },
        {
          category: "Conversion Tools",
          items: [
            "24/7 AI Chatbot for Instant Responses",
            "One-Tap Call/Text/WhatsApp Buttons",
            "HIPAA-Compliant Forms & Hosting",
          ],
        },
      ],
      popular: false,
      deliverables: "5-page site • AI Chatbot • SEO Setup",
    },
    {
      name: "Professional",
      subtitle: "Website + Growth Automation",
      icon: Zap,
      price: 5499,
      setup: "One-time investment",
      features: [
        {
          category: "Core Features Included",
          items: [
            "Everything in Essential Plan",
            "10-Page Custom Website with CMS",
          ],
        },
        {
          category: "Revenue Automation",
          items: [
            "Patient Reactivation (Recover $10k-$25k/mo)",
            "Auto-Reminders (Reduce No-Shows by 40%)",
            "Automated 5-Star Review Requests",
          ],
        },
        {
          category: "Intelligence",
          items: [
            "ROI Tracking by Channel",
            "Dedicated Project Manager",
          ],
        },
      ],
      popular: true,
      deliverables: "10-page site • 4 AI Agents • Revenue Tracking",
      badge: "MOST POPULAR",
    },
    {
      name: "Elite",
      subtitle: "Complete Digital Dominance",
      icon: Crown,
      price: 9999,
      setup: "One-time investment",
      features: [
        {
          category: "Core Features Included",
          items: [
            "Everything in Professional Plan",
            "Unlimited Pages & Patient Portal",
          ],
        },
        {
          category: "Full 10-Agent AI Suite",
          items: [
            "AI Receptionist (24/7 Phone Answering)",
            "Sales Agent (Closes High-Ticket Cases)",
            "Schedule Optimizer (Fills Gaps Automatically)",
          ],
        },
        {
          category: "Market Domination",
          items: [
            "Advanced Local SEO (#1 Ranking Strategy)",
            "Reputation Fortress & Competitor Analysis",
            "24/7 Priority VIP Support",
          ],
        },
      ],
      popular: false,
      deliverables: "Unlimited site • 10 AI Agents • Market Dominance",
    },
  ];

  return (
    <section id="pricing" className="py-4 lg:py-24 bg-black relative overflow-hidden w-full box-border">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[#FCA311]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full box-border">
        {/* Header */}
        <div className="text-center max-w-5xl mx-auto mb-8 lg:mb-20">
          <span className="text-[#FCA311] text-[10px] lg:text-sm font-bold uppercase tracking-widest mb-2 lg:mb-4 block">
            Investment Options
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-white mb-3 lg:mb-6 tracking-tight leading-tight">
            Transform Your Practice Once,<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] via-[#f59e0b] to-[#E5A200]">
              Profit Forever.
            </span>
          </h2>
          <p className="text-xs sm:text-base lg:text-xl text-gray-400 max-w-5xl mx-auto leading-relaxed">
            One-time investment. No monthly fees. Own your digital infrastructure completely.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-3 lg:grid-cols-3 gap-1.5 lg:gap-6 max-w-7xl mx-auto mb-8 lg:mb-20 px-1 lg:px-0">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-[#0a0a0a] rounded-lg lg:rounded-3xl overflow-hidden transition-all duration-300 flex flex-col ${plan.popular
                ? "border border-[#FCA311] shadow-[0_0_15px_rgba(252,163,17,0.15)] lg:shadow-[0_0_40px_rgba(252,163,17,0.15)] lg:-translate-y-4 lg:z-10"
                : "border border-white/10 hover:border-[#FCA311]/30"
                }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 inset-x-0 h-0.5 lg:h-1 bg-gradient-to-r from-[#FCA311] via-[#FFF] to-[#FCA311]" />
              )}
              {plan.popular && (
                <div className="absolute top-1.5 right-1.5 md:top-3 md:right-3 lg:top-4 lg:right-4 animate-pulse">
                  <span className="bg-[#FCA311] text-black text-[4px] md:text-[8px] lg:text-xs font-black uppercase tracking-wider px-1 py-0.5 md:px-2 md:py-1 lg:px-3 lg:py-1 rounded-full flex items-center gap-0.5 md:gap-1 lg:gap-1">
                    <Zap size={6} className="md:w-2 md:h-2 lg:w-3 lg:h-3" fill="currentColor" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-1.5 lg:p-8 flex-1 flex flex-col">
                {/* Header */}
                <div className="mb-2 lg:mb-8">
                  <div className={`w-5 h-5 md:w-10 md:h-10 lg:w-14 lg:h-14 rounded-md lg:rounded-2xl flex items-center justify-center mb-1.5 lg:mb-6 ${plan.popular ? "bg-[#FCA311] text-black" : "bg-white/5 text-[#FCA311]"
                    }`}>
                    <plan.icon className="w-2.5 h-2.5 md:w-5 md:h-5 lg:w-7 lg:h-7" />
                  </div>
                  <h3 className="text-[7px] md:text-lg lg:text-2xl font-bold text-white mb-0.5 lg:mb-2 tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="text-[#FCA311] font-medium text-[5px] md:text-[10px] lg:text-sm leading-tight">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Pricing */}
                <div className="mb-2 lg:mb-8 pb-2 lg:pb-8 border-b border-white/10">
                  <div className="flex items-baseline gap-0.5 lg:gap-1 mb-0.5 lg:mb-2">
                    <span className="text-xs md:text-2xl lg:text-5xl font-black text-white tracking-tight">
                      ${plan.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 lg:gap-2">
                    <span className="text-gray-500 text-[4px] md:text-[8px] lg:text-sm font-medium bg-white/5 px-1 py-0.5 md:px-1.5 md:py-0.5 lg:px-2 lg:py-1 rounded">
                      {plan.setup}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-1.5 lg:space-y-6 flex-1 mb-2 lg:mb-8">
                  {plan.features.map((section, sIndex) => (
                    <div key={sIndex}>
                      {section.category && (
                        <h4 className="text-white font-bold text-[4px] md:text-[8px] lg:text-xs uppercase tracking-wider mb-1 lg:mb-3 opacity-80">
                          {section.category}
                        </h4>
                      )}
                      <ul className="space-y-0.5 lg:space-y-3">
                        {section.items.map((item, iIndex) => (
                          <li
                            key={iIndex}
                            className="flex items-start gap-1 lg:gap-3 text-gray-400 text-[4px] md:text-[9px] lg:text-sm leading-tight"
                          >
                            <span className="mt-0.5 lg:mt-1 min-w-[6px] lg:min-w-[16px]">
                              <Check
                                className="text-[#FCA311] w-1.5 h-1.5 md:w-3 md:h-3 lg:w-4 lg:h-4"
                                strokeWidth={3}
                              />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Deliverables Footer */}
                <div className="mt-auto pt-2 lg:pt-6 border-t border-white/10 mb-2 lg:mb-8">
                  <p className="text-[4px] md:text-[8px] lg:text-xs text-gray-500 uppercase tracking-widest mb-0.5 lg:mb-2 font-semibold">
                    Includes:
                  </p>
                  <p className="text-gray-300 text-[5px] md:text-[10px] lg:text-sm font-medium leading-tight">
                    {plan.deliverables}
                  </p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={openQuery}
                  className={`block w-full text-center py-1 md:py-2.5 lg:py-4 rounded-md lg:rounded-xl font-bold text-[5px] md:text-xs lg:text-base transition-all duration-300 ${plan.popular
                    ? "bg-[#FCA311] text-black hover:bg-[#ffb02e] hover:scale-[1.02] shadow-[0_4px_20px_rgba(252,163,17,0.3)]"
                    : "bg-white text-black hover:bg-gray-200 hover:scale-[1.02]"
                    }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Terms Pill */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 lg:gap-8 bg-[#0a0a0a] border border-white/10 rounded-full px-3 py-1.5 lg:px-8 lg:py-4 shadow-xl">
            <div className="flex items-center gap-0.5 lg:gap-2">
              <span className="text-[#FCA311] text-[6px] lg:text-base">💳</span>
              <span className="text-gray-300 text-[6px] lg:text-sm font-medium">50% Upfront</span>
            </div>
            <div className="w-px h-2 lg:h-4 bg-white/10 hidden md:block"></div>
            <div className="flex items-center gap-0.5 lg:gap-2">
              <span className="text-[#FCA311] text-[6px] lg:text-base">🚀</span>
              <span className="text-gray-300 text-[6px] lg:text-sm font-medium">50% Before Launch</span>
            </div>
            <div className="w-px h-2 lg:h-4 bg-white/10 hidden md:block"></div>
            <div className="flex items-center gap-0.5 lg:gap-2">
              <span className="text-[#FCA311] text-[6px] lg:text-base">☁️</span>
              <span className="text-gray-300 text-[6px] lg:text-sm font-medium">Hosting Included</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
