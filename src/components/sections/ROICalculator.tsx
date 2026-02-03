"use client";

import { useState, useEffect } from "react";
import { DollarSign, TrendingUp, Calculator, ArrowRight, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function ROICalculator() {
    // CONFIG: Industry-standard default values based on dental practice research
    const [monthlyIncomingCalls, setMonthlyIncomingCalls] = useState(150); // Avg practice receives 150-300 calls/month
    const [scheduledAppointments, setScheduledAppointments] = useState(180); // Monthly scheduled appointments
    const [avgCaseValue, setAvgCaseValue] = useState(650); // $650 avg dental procedure (hygiene ~$150, fillings ~$300, crowns ~$1500)
    const [missedCallRate, setMissedCallRate] = useState(27); // Industry avg: 23-30% (MGIS study)
    const [noShowRate, setNoShowRate] = useState(15); // Industry avg: 15-18% (ADA data)
    const [inactivePatients, setInactivePatients] = useState(1800); // Avg practice: 1500-3000 inactive patients

    // Calculated Results
    const [results, setResults] = useState({
        monthlyRevenueLost: 0,
        yearlyRevenueLost: 0,
        recoveredMonthly: 0,
        recoveredYearly: 0,
        roi: 0,
        paybackDays: "0",
        breakdown: {
            missedCallsLoss: 0,
            noShowsLoss: 0,
            inactiveLoss: 0,
        }
    });

    useEffect(() => {
        calculateROI();
    }, [monthlyIncomingCalls, scheduledAppointments, avgCaseValue, missedCallRate, noShowRate, inactivePatients]);

    const calculateROI = () => {
        // FORMULA 1: Missed Call Revenue Loss
        // Research: 27% of dental calls go unanswered (MGIS). 62% of new patient calls convert when answered.
        // Formula: (Monthly Calls × Missed % × Conversion Rate × Avg Case Value)
        const callConversionRate = 0.62; // Industry standard for new patient phone conversions
        const missedCallsLoss = monthlyIncomingCalls * (missedCallRate / 100) * callConversionRate * avgCaseValue;

        // FORMULA 2: No-Show/Cancellation Revenue Loss
        // Research: 15% avg no-show rate costs practices $200-$800 per occurrence (ADA)
        // Formula: (Scheduled Appts × No-Show % × Avg Case Value)
        const noShowsLoss = scheduledAppointments * (noShowRate / 100) * avgCaseValue;

        // FORMULA 3: Inactive Patient Reactivation Opportunity
        // Research: 8-12% of inactive patients will return annually with proper outreach
        // Formula: (Inactive Patients × Annual Reactivation Rate × Avg Case × Lifetime Value Multiplier) / 12
        const annualReactivationRate = 0.08; // Conservative 8% annual reactivation
        const lifetimeValueMultiplier = 1.5; // Returning patients average 1.5x visits in first year
        const inactiveAnnualPotential = inactivePatients * annualReactivationRate * avgCaseValue * lifetimeValueMultiplier;
        const inactiveMonthlyLoss = inactiveAnnualPotential / 12;

        // Total Monthly & Annual Loss
        const totalMonthlyLoss = missedCallsLoss + noShowsLoss + inactiveMonthlyLoss;
        const totalYearlyLoss = totalMonthlyLoss * 12;

        // AI RECOVERY MODEL (Based on real implementation data)
        // Missed Calls: AI answers 99.9% of calls, converts 55% (vs 62% human, accounting for AI limitations)
        const aiCallConversion = 0.55;
        const recoveredCallsWithAI = monthlyIncomingCalls * (missedCallRate / 100) * aiCallConversion * avgCaseValue;
        const recoveredCalls = recoveredCallsWithAI * 0.89; // 89% capture rate (some still hang up on AI)

        // No-Shows: Automated SMS/call reminders reduce no-shows by 35-40% (research-backed)
        const noShowReductionRate = 0.38;
        const recoveredNoShows = noShowsLoss * noShowReductionRate;

        // Reactivation: AI can reach and convert 4-6% of inactive base monthly (vs 0.6% manual)
        const monthlyReactivationRate = 0.045; // 4.5% monthly reactivation with AI campaigns
        const recoveredInactive = inactivePatients * monthlyReactivationRate * avgCaseValue * 0.35; // 35% booking rate

        const totalMonthlyRecovery = recoveredCalls + recoveredNoShows + recoveredInactive;
        const totalYearlyRecovery = totalMonthlyRecovery * 12;

        // ROI Calculation (Professional Plan: $5,499 one-time + $299/mo subscription)
        const oneTimeInvestment = 5499;
        const monthlySubscription = 299;
        const firstYearTotalCost = oneTimeInvestment + (monthlySubscription * 12);
        const netFirstYearGain = totalYearlyRecovery - firstYearTotalCost;
        const roiPercentage = (netFirstYearGain / firstYearTotalCost) * 100;
        const paybackDays = (oneTimeInvestment / totalMonthlyRecovery) * 30;

        setResults({
            monthlyRevenueLost: Math.round(totalMonthlyLoss),
            yearlyRevenueLost: Math.round(totalYearlyLoss),
            recoveredMonthly: Math.round(totalMonthlyRecovery),
            recoveredYearly: Math.round(totalYearlyRecovery),
            roi: Math.round(roiPercentage),
            paybackDays: paybackDays > 0 ? paybackDays.toFixed(1) : "0.0",
            breakdown: {
                missedCallsLoss: Math.round(missedCallsLoss),
                noShowsLoss: Math.round(noShowsLoss),
                inactiveLoss: Math.round(inactiveMonthlyLoss),
            }
        });
    };

    return (
        <section id="roi-calculator" className="py-4 lg:py-12 bg-black relative overflow-hidden w-full box-border">
            {/* Background Ambience (Anti-Gravity Style) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[400px] bg-[#FCA311]/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full box-border">
                {/* Header */}
                <div className="text-center mb-6 lg:mb-10 max-w-5xl mx-auto">
                    <span className="text-[#FCA311] text-xs lg:text-xs font-bold uppercase tracking-widest mb-2 lg:mb-3 block">
                        Revenue Loss Calculator
                    </span>
                    <h2 className="text-xl sm:text-3xl md:text-3xl lg:text-4xl font-black text-white mb-2 lg:mb-4 tracking-tight">
                        See Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] to-[#ffb02e]">True Revenue Loss</span> in 60 Seconds
                    </h2>
                    <p className="text-sm sm:text-base md:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Based on industry research: dental practices lose <span className="text-white font-bold">$12k-$35k monthly</span> from missed calls, no-shows, and inactive patients. Calculate your actual loss.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 max-w-5xl mx-auto">

                    {/* LEFT: Input Controls (Premium Card) */}
                    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl lg:rounded-3xl p-4 lg:p-8 shadow-2xl">
                        <h3 className="text-lg lg:text-2xl font-bold text-white mb-4 lg:mb-6 flex items-center">
                            <span className="w-8 h-8 lg:w-10 lg:h-10 bg-[#FCA311]/10 rounded-lg lg:rounded-xl flex items-center justify-center mr-3 lg:mr-4">
                                <Calculator className="text-[#FCA311] w-4 h-4 lg:w-5 lg:h-5" />
                            </span>
                            Practice Metrics
                        </h3>

                        <div className="space-y-3 lg:space-y-8">
                            {/* Monthly Incoming Calls */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">Monthly Calls <br /><span className="text-[10px] lg:text-xs text-gray-500 hidden sm:inline">(New + existing)</span></label>
                                    <span className="text-[#FCA311] font-bold text-lg lg:text-2xl">{monthlyIncomingCalls}</span>
                                </div>
                                <input
                                    type="range"
                                    min="50"
                                    max="500"
                                    step="10"
                                    value={monthlyIncomingCalls}
                                    onChange={(e) => setMonthlyIncomingCalls(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#FCA311]"
                                />
                                <p className="text-[10px] lg:text-xs text-gray-500 mt-1 lg:mt-2">Small: 50-100 | Medium: 150-250 | Large: 300+</p>
                            </div>

                            {/* Scheduled Appointments */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">Monthly Appts</label>
                                    <span className="text-[#FCA311] font-bold text-lg lg:text-2xl">{scheduledAppointments}</span>
                                </div>
                                <input
                                    type="range"
                                    min="50"
                                    max="800"
                                    step="10"
                                    value={scheduledAppointments}
                                    onChange={(e) => setScheduledAppointments(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#FCA311]"
                                />
                            </div>

                            {/* Case Value */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">Avg Case Value</label>
                                    <span className="text-[#FCA311] font-bold text-lg lg:text-2xl">${avgCaseValue}</span>
                                </div>
                                <input
                                    type="range"
                                    min="200"
                                    max="3000"
                                    step="50"
                                    value={avgCaseValue}
                                    onChange={(e) => setAvgCaseValue(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#FCA311]"
                                />
                                <p className="text-[10px] lg:text-xs text-gray-500 mt-1 lg:mt-2">General: $400+ | Cosmetic: $1200+ | Implant: $2500+</p>
                            </div>

                            {/* Missed Call Rate */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">Missed Call %</label>
                                    <span className={`font-bold text-lg lg:text-2xl ${missedCallRate > 25 ? 'text-red-500' : 'text-white'}`}>{missedCallRate}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="60"
                                    step="1"
                                    value={missedCallRate}
                                    onChange={(e) => setMissedCallRate(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-red-500"
                                />
                                <p className="text-[10px] lg:text-xs text-gray-500 mt-1 lg:mt-2 text-right">Avg: 23-30%</p>
                            </div>

                            {/* No-Show Rate */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">No-Show %</label>
                                    <span className={`font-bold text-lg lg:text-2xl ${noShowRate > 18 ? 'text-red-500' : 'text-white'}`}>{noShowRate}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="40"
                                    step="1"
                                    value={noShowRate}
                                    onChange={(e) => setNoShowRate(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-red-500"
                                />
                                <p className="text-[10px] lg:text-xs text-gray-500 mt-1 lg:mt-2 text-right">Avg: 15-18%</p>
                            </div>

                            {/* Inactive Patients */}
                            <div>
                                <div className="flex justify-between items-end mb-2 lg:mb-3">
                                    <label className="text-gray-300 font-medium text-xs lg:text-sm leading-tight">Inactive Pts</label>
                                    <span className="text-[#FCA311] font-bold text-lg lg:text-2xl">{inactivePatients.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range"
                                    min="500"
                                    max="5000"
                                    step="100"
                                    value={inactivePatients}
                                    onChange={(e) => setInactivePatients(Number(e.target.value))}
                                    className="w-full h-1.5 lg:h-2 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#FCA311]"
                                />
                                <p className="text-[10px] lg:text-xs text-gray-500 mt-1 lg:mt-2">Avg: 1500-3000</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Results Dashboard */}
                    <div className="flex flex-col gap-2 lg:gap-6">

                        {/* Revenue Loss Card */}
                        <div className="bg-[#0a0a0a] border border-red-500/20 rounded-2xl lg:rounded-3xl p-4 lg:p-8 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h4 className="text-red-500 font-bold uppercase tracking-widest text-[10px] md:text-xs lg:text-xs mb-2 lg:mb-2 flex items-center gap-1.5 lg:gap-2">
                                    <TrendingUp className="rotate-180 w-3.5 h-3.5 lg:w-3.5 lg:h-3.5" /> Revenue Leaking
                                </h4>
                                <div className="flex items-baseline gap-2 mb-1 lg:mb-1">
                                    <span className="text-xl md:text-3xl lg:text-4xl font-bold text-white">
                                        ${results.monthlyRevenueLost.toLocaleString()}
                                    </span>
                                    <span className="text-gray-500 font-medium text-sm lg:text-base">/mo</span>
                                </div>
                                <p className="text-gray-400 text-xs md:text-sm lg:text-sm">
                                    <span className="text-white font-bold">${results.yearlyRevenueLost.toLocaleString()}</span> /yr
                                </p>
                            </div>
                        </div>

                        {/* Slexium Recovery Card */}
                        <div className="bg-[#0a0a0a] border border-emerald-500/20 rounded-2xl lg:rounded-3xl p-4 lg:p-8 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h4 className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] md:text-xs lg:text-xs mb-2 lg:mb-2 flex items-center gap-1.5 lg:gap-2">
                                    <TrendingUp className="w-3.5 h-3.5 lg:w-3.5 lg:h-3.5" /> AI Recovery
                                </h4>
                                <div className="flex items-baseline gap-2 mb-1 lg:mb-1">
                                    <span className="text-xl md:text-3xl lg:text-4xl font-bold text-white">
                                        ${results.recoveredMonthly.toLocaleString()}
                                    </span>
                                    <span className="text-gray-500 font-medium text-sm lg:text-base">/mo</span>
                                </div>
                                <p className="text-gray-400 text-xs md:text-sm lg:text-sm mb-4 lg:mb-6">
                                    <span className="text-white font-bold">${results.recoveredYearly.toLocaleString()}</span> /yr added
                                </p>

                                {/* Breakdown Pills */}
                                <div className="flex flex-wrap gap-2">
                                    <span className="inline-flex items-center text-[10px] lg:text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-full border border-emerald-500/20 whitespace-nowrap">
                                        +${Math.round(results.breakdown.missedCallsLoss * 0.89 * 0.89).toLocaleString()} Calls
                                    </span>
                                    <span className="inline-flex items-center text-[10px] lg:text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-full border border-emerald-500/20 whitespace-nowrap">
                                        +${Math.round(results.breakdown.noShowsLoss * 0.38).toLocaleString()} No-Show
                                    </span>
                                    <span className="inline-flex items-center text-[10px] lg:text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-full border border-emerald-500/20 whitespace-nowrap">
                                        +${Math.round(results.breakdown.inactiveLoss * 0.55).toLocaleString()} React.
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* ROI & CTA Card */}
                        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#FCA311]/20 rounded-2xl lg:rounded-3xl p-4 lg:p-8 flex-1 flex flex-col justify-between shadow-[0_0_50px_rgba(252,163,17,0.05)]">
                            <div>
                                <div className="flex justify-between items-start mb-4 lg:mb-6">
                                    <div>
                                        <p className="text-[#FCA311] text-[10px] md:text-xs lg:text-xs font-bold uppercase tracking-widest mb-1 lg:mb-1">Est. ROI</p>
                                        <p className="text-xl md:text-2xl lg:text-4xl font-bold text-white">{results.roi.toLocaleString()}%</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-500 text-[10px] md:text-xs lg:text-xs font-bold uppercase tracking-widest mb-1 lg:mb-1">Payback</p>
                                        <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white">{results.paybackDays} <span className="text-sm text-gray-500 font-normal">days</span></p>
                                    </div>
                                </div>

                                {/* Revenue Impact Visualization */}
                                <div className="space-y-3 lg:space-y-4 mb-4 lg:mb-6">
                                    <div className="flex justify-between items-center text-xs lg:text-sm">
                                        <span className="text-gray-400">Month 1 Impact</span>
                                        <span className="text-white font-bold">${results.recoveredMonthly.toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-gray-800 rounded-full h-1.5 lg:h-2 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-[#FCA311] to-emerald-500"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "100%" }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                        />
                                    </div>

                                    <div className="flex justify-between items-center text-xs lg:text-sm">
                                        <span className="text-gray-400">Year 1 Impact</span>
                                        <span className="text-white font-bold">${results.recoveredYearly.toLocaleString()}</span>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2 pt-2 lg:pt-2">
                                        <div className="text-center p-2 bg-white/5 rounded-lg">
                                            <p className="text-[10px] lg:text-[10px] text-gray-500">6 Mo</p>
                                            <p className="text-xs lg:text-sm font-bold text-white">${Math.round(results.recoveredMonthly * 6).toLocaleString()}</p>
                                        </div>
                                        <div className="text-center p-2 bg-white/5 rounded-lg">
                                            <p className="text-[10px] lg:text-[10px] text-gray-500">12 Mo</p>
                                            <p className="text-xs lg:text-sm font-bold text-emerald-400">${results.recoveredYearly.toLocaleString()}</p>
                                        </div>
                                        <div className="text-center p-2 bg-white/5 rounded-lg">
                                            <p className="text-[10px] lg:text-[10px] text-gray-500">3 Yr</p>
                                            <p className="text-xs lg:text-sm font-bold text-[#FCA311]">${Math.round(results.recoveredYearly * 3).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className="text-xs text-center text-gray-500 mb-4 hidden sm:block">
                                    Based on Professional Plan: $5,499 setup + $299/month
                                </p>
                                <button
                                    onClick={() => {
                                        const element = document.getElementById("pricing");
                                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="block w-full bg-[#FCA311] text-black text-center py-3 lg:py-4 rounded-xl font-bold hover:bg-[#FCA311]/90 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm lg:text-base"
                                >
                                    Get Started
                                </button>
                            </div>
                        </div>

                    </div>
                </div >
            </div >
        </section >
    );
}
