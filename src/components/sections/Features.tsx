"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  MessageSquare,
  Users,
  Calendar,
  TrendingUp,
  Smartphone,
  Zap,
  BarChart3,
  Shield,
  Star,
  Clock,
  ArrowRight,
  Check,
  Activity,
} from "lucide-react";
import { useRef } from "react";

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pillars = [
    {
      tag: "AUTOMATION ENGINE",
      title: "AI Agents That Book While You Sleep",
      description: "Intelligent AI handles patient questions, books appointments, and captures leads 24/7. Never lose a $12,000 implant case to a missed call again.",
      stat: "40%",
      statLabel: "of bookings happen after hours",
      icon: MessageSquare,
      color: "blue",
      visual: <AIAgentChatVisual />
    },
    {
      tag: "REVENUE RECOVERY",
      title: "$15,000+ Monthly from Dormant Patients",
      description: "AI identifies inactive patients, sends personalized reactivation campaigns, and books them automatically. Recover lost revenue on autopilot.",
      stat: "$15K+",
      statLabel: "avg monthly recovery per practice",
      icon: Users,
      color: "purple",
      visual: <ReactivationDashboardVisual />
    },
    {
      tag: "EFFICIENCY",
      title: "AI Fills Empty Chairs Automatically",
      description: "Intelligent scheduling maximizes utilization, reduces gaps, and optimizes for high-value procedures. Your schedule works like Uber's dispatch system.",
      stat: "92%",
      statLabel: "average chair utilization rate",
      icon: Calendar,
      color: "cyan",
      visual: <SmartSchedulingVisual />
    },
    {
      tag: "REVENUE GROWTH",
      title: "AI Recommends, Patients Accept",
      description: "Automated follow-ups for treatment plans, insurance changes, and care milestones. AI suggests upsells at the perfect moment based on patient history.",
      stat: "+34%",
      statLabel: "treatment acceptance rate increase",
      icon: TrendingUp,
      color: "amber",
      visual: <TreatmentFlowVisual />
    },
    {
      tag: "CONVERSION",
      title: "One-Tap Contact, Zero Friction",
      description: "76% of patients browse on mobile. Call, text, or WhatsApp in one tap before they leave your site. Mobile-first design drives action.",
      stat: "2.4x",
      statLabel: "higher mobile conversion vs forms",
      icon: Smartphone,
      color: "emerald",
      visual: <MobileContactVisual />
    },
    {
      tag: "PERFORMANCE",
      title: "Sub 2-Second Page Speed",
      description: "Built on Next.js (same tech as Netflix). Google rewards fast sites with higher rankings. Speed converts browsers into bookers.",
      stat: "<2s",
      statLabel: "mobile load time globally",
      icon: Zap,
      color: "violet",
      visual: <SpeedGaugeVisual />
    },
    {
      tag: "INTELLIGENCE",
      title: "See Exactly What Drives Revenue",
      description: "Track every lead source, conversion rate, and dollar spent. Know which marketing brings $15K implant cases versus $200 cleanings.",
      stat: "3.2x",
      statLabel: "better attribution vs standard analytics",
      icon: BarChart3,
      color: "rose",
      visual: <ROIAnalyticsVisual />
    },
    {
      tag: "SECURITY + REVIEWS",
      title: "Bank-Level Encryption Meets Automated Review Requests",
      description: "HIPAA-compliant infrastructure with automated 5-star review generation. Build trust through compliance and social proof simultaneously.",
      stat: "99.9%",
      statLabel: "uptime SLA + 4.8★ avg rating",
      icon: Shield,
      color: "indigo",
      visual: <TrustSystemVisual />
    }
  ];

  return (
    <section id="features" ref={containerRef} className="relative w-full py-4 lg:py-24 xl:py-32 overflow-hidden bg-black box-border">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 w-full box-border">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-4 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg sm:text-3xl md:text-5xl lg:text-6xl font-black mb-0.5 lg:mb-6 tracking-tight leading-tight"
          >
            <span className="text-white text-[15px] sm:text-2xl md:text-4xl lg:text-5xl">
              AI That Multiplies Your Revenue.
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] via-[#f59e0b] to-[#E5A200]">
              Not Your Workload.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[8px] sm:text-xs md:text-base lg:text-xl text-gray-400 leading-relaxed max-w-[280px] sm:max-w-none mx-auto"
          >
            Built for 24/7 automation, intelligent patient engagement, and real revenue tracking.
          </motion.p>
        </div>

        {/* Pillars - Stacked Scroll Layout */}
        <div className="relative">
          {pillars.map((pillar, index) => (
            <PillarCard key={index} pillar={pillar} index={index} total={pillars.length} />
          ))}
        </div>

        <motion.div
          className="max-w-7xl mx-auto mt-4 lg:mt-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl lg:rounded-3xl p-4 lg:p-10 flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto shadow-2xl relative overflow-hidden text-center md:text-left">
            <div className="relative z-10 md:max-w-xl mb-3 md:mb-0">
              <h3 className="text-xs lg:text-3xl font-bold text-white mb-1 lg:mb-2 tracking-tight">
                Ready to Transform Your Practice?
              </h3>
              <p className="text-[8px] lg:text-base text-gray-400">
                AI automation that works 24/7. Own your system with a <span className="text-[#FCA311] font-bold">one-time investment</span>.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-[#FCA311] text-black px-4 py-2 lg:px-8 lg:py-3 rounded-lg font-bold text-[8px] lg:text-base hover:bg-[#ffb02e] transition-all duration-200 shadow-[0_4px_20px_rgba(252,163,17,0.2)] flex items-center gap-1.5 lg:gap-2"
              >
                See Plans & Pricing
                <ArrowRight className="w-3 h-3 lg:w-[18px] lg:h-[18px]" />
              </motion.button>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Schema Markup for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Slexium",
          description: "AI automation for dental practices",
          url: "https://slexium.com",
          areaServed: "US",
          serviceType: [
            "Dental Practice Management",
            "Patient Communication",
            "Lead Generation",
            "Appointment Scheduling",
          ],
          knowsAbout: [
            "Dental Automation",
            "Practice Management",
            "Patient Engagement",
            "Revenue Growth",
          ],
        })}
      </script>
    </section>
  );
}

// Pillar Card Component with Sticky Scroll
function PillarCard({ pillar, index, total }: { pillar: any; index: number; total: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  const colorClasses = {
    blue: "from-[#14213D] to-[#000000]",
    purple: "from-[#FCA311] to-[#f59e0b]",
    cyan: "from-[#14213D] to-[#1e3a5f]",
    amber: "from-[#FCA311] to-[#E5A200]",
    emerald: "from-[#000000] to-[#14213D]",
    violet: "from-[#14213D] to-[#FCA311]",
    rose: "from-[#FCA311] to-[#000000]",
    indigo: "from-[#000000] to-[#FCA311]"
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        scale,
        position: 'sticky',
        top: '100px',
        zIndex: index,
      }}
      className="group relative mb-4 md:mb-8"
    >
      {/* Subtle border glow */}
      <div className="absolute -inset-[1px] rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#FCA311] to-[#E5A200] opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></div>

      <div className="relative rounded-2xl lg:rounded-3xl bg-[#050505] border border-white/10 transition-all duration-500 hover:shadow-2xl">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}>
        </div>

        <div className="relative z-10 p-3 md:p-8 lg:p-12 flex flex-col lg:flex-row items-center lg:items-center gap-4 md:gap-8 lg:gap-12 min-h-max lg:min-h-[480px]">
          {/* Left Content */}
          <div className="flex-1 min-w-0 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex items-center gap-1 md:gap-2 lg:gap-3 mb-1 md:mb-3 lg:mb-5">
              <div className={`w-4 h-4 sm:w-5 sm:h-5 md:w-8 md:h-8 lg:w-12 lg:h-12 rounded-md lg:rounded-xl bg-gradient-to-br ${colorClasses[pillar.color as keyof typeof colorClasses]} group-hover:scale-110 flex items-center justify-center shadow-lg transition-all duration-500`}>
                <pillar.icon className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-6 lg:h-6 text-white group-hover:text-[#FCA311] transition-colors duration-500" />
              </div>
              <span className="text-[5px] sm:text-[6px] md:text-[8px] lg:text-[10px] font-bold tracking-[0.2em] uppercase text-[#FCA311] transition-colors duration-500">{pillar.tag}</span>
            </div>

            <h3 className="text-[13px] sm:text-base md:text-xl lg:text-3xl font-black mb-0.5 md:mb-2 lg:mb-4 leading-tight text-white group-hover:text-[#FCA311] transition-all duration-500">{pillar.title}</h3>
            <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-gray-400 group-hover:text-gray-300 mb-2 md:mb-4 lg:mb-6 leading-relaxed transition-colors duration-500 max-w-md">{pillar.description}</p>

            {/* Stat */}
            <motion.div
              className="inline-flex items-center gap-1 md:gap-2 lg:gap-3 p-1 sm:p-1.5 md:p-3 lg:p-5 rounded-md lg:rounded-xl bg-zinc-900 border border-white/10 group-hover:border-[#FCA311]/50 transition-all duration-500"
              whileHover={{ y: -2 }}
            >
              <span className="text-[9px] sm:text-xs md:text-xl lg:text-3xl font-black text-[#FCA311] transition-all duration-300">
                {pillar.stat}
              </span>
              <span className="text-[4px] sm:text-[5px] md:text-xs lg:text-sm text-white transition-colors duration-300 whitespace-nowrap">{pillar.statLabel}</span>
            </motion.div>
          </div>

          {/* Right Visual - Hidden on mobile */}
          <div className="hidden lg:flex flex-shrink-0 w-full lg:w-[450px] group-hover:scale-[1.02] transition-transform duration-500 relative items-center justify-center h-auto overflow-hidden">
            <div className="w-full max-w-none scale-[0.85] xl:scale-100 origin-center flex items-center justify-center">
              {pillar.visual}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 1: AI Agent Chat
function AIAgentChatVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ opacity, y }}
      className="relative w-full h-[220px] sm:h-[280px] md:h-[320px] rounded-3xl bg-[#0a0a0a] border border-gray-800 p-6 group overflow-hidden">
      {/* Subtle background gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FCA311]/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#14213D]/5 to-transparent"></div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FCA311] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <MessageSquare className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-gray-600">AI Agent</div>
              <div className="text-sm font-bold text-white">Active Now</div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs font-semibold text-emerald-400">Live</span>
          </div>
        </div>

        {/* Chat messages */}
        <div className="flex-1 space-y-3">
          {[
            { time: "11:24 PM", message: "Hi! I need an implant consultation", type: "patient", delay: 0 },
            { time: "11:24 PM", message: "I'd be happy to help schedule that. When works best?", type: "ai", delay: 0.3 },
            { time: "11:25 PM", message: "Tomorrow at 2pm?", type: "patient", delay: 0.6 },
            { time: "11:25 PM", message: "✓ Booked! Dr. Chen, 2:00 PM", type: "ai", delay: 0.9 }
          ].map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: msg.delay, duration: 0.4 }}
              className={`flex ${msg.type === 'patient' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-[75%] p-4 rounded-2xl transition-all duration-300 ${msg.type === 'patient'
                ? 'bg-gray-900 border border-gray-800 hover:bg-gray-800 rounded-tl-sm'
                : 'bg-[#FCA311] hover:bg-[#E5A200] rounded-tr-sm'
                }`}>
                <div className={`text-[10px] font-semibold mb-1 ${msg.type === 'patient' ? 'text-gray-600' : 'text-black/60'
                  }`}>
                  {msg.time}
                </div>
                <div className={`text-sm font-medium ${msg.type === 'patient' ? 'text-white' : 'text-black'
                  }`}>
                  {msg.message}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 2: Reactivation Dashboard
function ReactivationDashboardVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ scale, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FCA311]/20 rounded-full blur-3xl"></div>
      <div className="relative z-10">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-5">Patient Reactivation</div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-slate-500 mb-2">Dormant Patients</div>
            <div className="text-3xl font-black text-[#FCA311]">247</div>
            <div className="text-xs text-emerald-400 mt-1">↑ 18% contacted</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-slate-500 mb-2">Recovered Revenue</div>
            <div className="text-3xl font-black text-[#f59e0b]">$18.2K</div>
            <div className="text-xs text-emerald-400 mt-1">This month</div>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { name: "Sarah M.", status: "Booked", value: "$2,400", color: "emerald" },
            { name: "James K.", status: "Replied", value: "$5,800", color: "blue" },
            { name: "Linda P.", status: "Opened", value: "$3,200", color: "amber" }
          ].map((patient, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full bg-${patient.color}-400`}></div>
                <div>
                  <div className="text-sm font-bold text-white">{patient.name}</div>
                  <div className="text-xs text-slate-500">{patient.status}</div>
                </div>
              </div>
              <div className="text-sm font-black text-[#FCA311]">{patient.value}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 3: Smart Scheduling
function SmartSchedulingVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5], [10, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ rotateX, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#14213D]/30 rounded-full blur-3xl"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Smart Schedule</div>
          <div className="text-xs font-semibold text-[#FCA311]">92% Utilization</div>
        </div>

        <div className="grid grid-cols-5 gap-2 mb-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
            <div key={i} className="text-center">
              <div className="text-xs text-slate-500 mb-2">{day}</div>
              <div className="space-y-1">
                {[1, 2, 3, 4, 5].map((slot, j) => (
                  <motion.div
                    key={j}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: (i * 5 + j) * 0.02 }}
                    className={`h-8 rounded ${(i + j) % 3 === 0
                      ? 'bg-gradient-to-br from-[#FCA311] to-[#E5A200]'
                      : (i + j) % 3 === 1
                        ? 'bg-gradient-to-br from-[#14213D] to-[#000000]'
                        : 'bg-white/10'
                      }`}
                  ></motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-gradient-to-br from-[#FCA311] to-[#E5A200]"></div>
            <span className="text-slate-400">High-Value ($5K+)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-gradient-to-br from-[#14213D] to-[#000000]"></div>
            <span className="text-slate-400">Standard</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-white/10"></div>
            <span className="text-slate-400">Available</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 4: Treatment Flow
function TreatmentFlowVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ y, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[#FCA311]/5 rounded-2xl"></div>
      <div className="relative z-10 w-full">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6 text-center">Automated Follow-Up Flow</div>

        <div className="flex flex-col items-center gap-4">
          {[
            { label: "Consultation", icon: "💬", progress: 100 },
            { label: "Treatment Plan", icon: "📋", progress: 85 },
            { label: "Insurance Check", icon: "✓", progress: 70 },
            { label: "Booking", icon: "📅", progress: 34 }
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className="w-full"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="text-2xl">{step.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-white mb-1">{step.label}</div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${step.progress}%` }}
                      transition={{ delay: i * 0.2 + 0.3, duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-[#FCA311] to-[#E5A200]"
                    ></motion.div>
                  </div>
                </div>
                <div className="text-sm font-black text-amber-400">{step.progress}%</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="text-2xl font-black text-[#FCA311] mb-1">+34%</div>
          <div className="text-xs text-slate-400">Treatment Acceptance Increase</div>
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 5: Mobile Contact
function MobileContactVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const rotateY = useTransform(scrollYProgress, [0, 0.5], [-10, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] flex items-center justify-center overflow-hidden">
      <div className="w-[200px] h-[280px] sm:w-[240px] sm:h-[340px] md:w-[300px] md:h-[420px] rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border-4 border-slate-700 p-4 shadow-2xl">
        <div className="w-full h-full rounded-2xl bg-slate-950 p-5 flex flex-col">
          <div className="text-center mb-6">
            <div className="text-xs font-bold text-slate-400 mb-2">Contact Options</div>
            <div className="text-sm font-black text-white">Dr. Sarah's Dental</div>
          </div>

          <div className="space-y-3 flex-1">
            {[
              { label: "📞 Call Now", color: "from-emerald-500 to-teal-600" },
              { label: "💬 Text Us", color: "from-[#14213D] to-[#000000]" },
              { label: "📱 WhatsApp", color: "from-[#FCA311] to-[#E5A200]" }
            ].map((option, i) => (
              <motion.button
                key={i}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-xl bg-black hover:bg-gradient-to-r hover:${option.color} text-white text-sm font-bold shadow-lg border border-white/10 hover:border-transparent transition-all duration-300`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>

          <div className="text-center mt-4">
            <div className="text-xs text-emerald-400 font-semibold">2.4x Higher Conversion</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 6: Speed Gauge
function SpeedGaugeVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ scale, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 flex items-center justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-[#FCA311]/20 rounded-full blur-3xl"></div>
      <div className="relative z-10 text-center">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Page Load Speed</div>
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] to-[#E5A200] mb-4"
        >
          1.8s
        </motion.div>
        <div className="text-sm text-slate-400 mb-6">Mobile • 4G Network</div>

        <div className="flex items-center justify-center gap-6 mb-4">
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-emerald-400 mx-auto mb-2"></div>
            <div className="text-xs text-slate-500">LCP</div>
            <div className="text-sm font-bold text-emerald-400">98</div>
          </div>
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-emerald-400 mx-auto mb-2"></div>
            <div className="text-xs text-slate-500">FID</div>
            <div className="text-sm font-bold text-emerald-400">100</div>
          </div>
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-emerald-400 mx-auto mb-2"></div>
            <div className="text-xs text-slate-500">CLS</div>
            <div className="text-sm font-bold text-emerald-400">95</div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-emerald-400">Excellent Performance</span>
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 7: ROI Analytics
function ROIAnalyticsVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ x, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#FCA311]/20 rounded-full blur-3xl"></div>
      <div className="relative z-10">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-5">Marketing ROI Dashboard</div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-slate-500 mb-2">Google Ads</div>
            <div className="text-2xl font-black text-[#FCA311]">$24.2K</div>
            <div className="text-xs text-emerald-400 mt-1">↑ 42% implants</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-slate-500 mb-2">Organic SEO</div>
            <div className="text-2xl font-black text-[#E5A200]">$31.8K</div>
            <div className="text-xs text-emerald-400 mt-1">↑ 68% veneers</div>
          </div>
        </div>

        <div className="flex items-end gap-2 h-24 mb-4">
          {[40, 65, 45, 80, 60, 95, 75, 88].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: i * 0.1 }}
              className="flex-1 bg-gradient-to-t from-[#FCA311] to-[#E5A200] rounded-t-lg opacity-80"
            ></motion.div>
          ))}
        </div>

        <div className="text-center text-xs text-slate-500">
          Lead-to-Revenue Attribution • Last 30 Days
        </div>
      </div>
    </motion.div>
  );
}

// Visual Component 8: Trust System
function TrustSystemVisual() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.98, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <motion.div
      ref={visualRef}
      style={{ scale, opacity }}
      className="relative w-full h-[240px] sm:h-[320px] md:h-[450px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#14213D]/10 rounded-2xl"></div>
      <div className="relative z-10 grid grid-cols-2 gap-4 h-full">

        {/* Left: Security */}
        <div className="flex flex-col items-center justify-center border-r border-white/10 h-full">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6 }}
            className="w-20 h-20 mb-4 rounded-2xl bg-gradient-to-br from-[#14213D] to-[#000000] flex items-center justify-center shadow-2xl shadow-[#14213D]/50"
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>
          <div className="text-sm font-black text-white mb-3">HIPAA Secure</div>
          <div className="space-y-2">
            {['SSL Encrypted', 'Secure Forms', 'Privacy-First'].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <div className="text-xs text-slate-400">{item}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Reviews */}
        <div className="flex flex-col items-center justify-center h-full">
          <div className="mb-4">
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-[#FCA311] text-[#FCA311]" />
              ))}
            </div>
            <div className="text-3xl font-black text-[#FCA311] text-center">4.8</div>
          </div>

          <div className="space-y-2 w-full px-2">
            {[
              { stars: 5, count: 89, color: "amber" },
              { stars: 4, count: 12, color: "blue" },
              { stars: 3, count: 3, color: "slate" }
            ].map((rating, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="text-xs text-slate-400 w-3">{rating.stars}★</div>
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rating.count}%` }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className={`h-full bg-${rating.color}-400`}
                  ></motion.div>
                </div>
                <div className="text-xs text-slate-500 w-6">{rating.count}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 text-xs text-emerald-400 font-semibold">Auto-Request On</div>
        </div>

      </div>
    </motion.div>
  );
}
