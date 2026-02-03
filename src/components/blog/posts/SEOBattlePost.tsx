"use client";

import { useQuery } from "@/hooks/useQuery";
import Link from "next/link";
import Image from "next/image";

export default function SEOBattlePost() {
    const { openQuery } = useQuery();

    return (
        <>
            <article className="max-w-4xl mx-auto px-6 py-24 text-white">
                {/* Hero Image */}
                <div className="mb-12 -mx-6 md:mx-0 md:rounded-2xl overflow-hidden">
                    <img 
                        src="/blog/seo-vs-ai.svg" 
                        alt="Dental SEO vs AI Chatbots Comparison"
                        width={1200}
                        height={675}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto"
                    />
                </div>

                <header className="mb-16">
                    <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-[#FCA311]/10 border border-[#FCA311] text-[#FCA311] text-xs font-bold rounded-full">Strategy</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
                        Dental SEO vs AI Chatbots: Which Brings More New Patients?
                    </h1>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-6">
                        <span>📅 Feb 4, 2026</span>
                        <span>⏱️ 15 min read</span>
                    </div>
                    <p className="text-gray-500 font-medium">
                        Compare dental SEO vs AI chatbots for new patient acquisition. Real cost-per-patient data, conversion rates, timeline to ROI. Which channel wins? The answer: you need both.
                    </p>
                </header>

                {/* Table of Contents */}
                <nav className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 my-12">
                    <h2 className="text-lg font-bold text-white mb-4">Jump to Section</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#patient-acquisition" className="text-[#FCA311] hover:text-[#E5A200]">New Patient Acquisition Landscape</a></li>
                        <li><a href="#seo-channel" className="text-[#FCA311] hover:text-[#E5A200]">Dental SEO: The Long Game</a></li>
                        <li><a href="#ai-channel" className="text-[#FCA311] hover:text-[#E5A200]">AI Chatbots: Instant Conversion</a></li>
                        <li><a href="#head-to-head" className="text-[#FCA311] hover:text-[#E5A200]">Head-to-Head Comparison</a></li>
                        <li><a href="#hybrid-model" className="text-[#FCA311] hover:text-[#E5A200]">Why You Need Both</a></li>
                        <li><a href="#mistakes" className="text-[#FCA311] hover:text-[#E5A200]">Common Mistakes</a></li>
                        <li><a href="#ai-search" className="text-[#FCA311] hover:text-[#E5A200]">The AI Search Opportunity</a></li>
                        <li><a href="#faq" className="text-[#FCA311] hover:text-[#E5A200]">FAQ</a></li>
                    </ul>
                </nav>

                {/* Quick Summary */}
                <div className="highlight-box bg-gradient-to-r from-[#FCA311]/10 to-transparent border-l-4 border-[#FCA311] p-6 my-8 rounded-r-xl">
                    <h3 className="text-lg font-bold text-white mb-3">Quick Summary</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>✓ <strong>42% of new patients</strong> start with Google search</li>
                        <li>✓ <strong>$1,500 cost per patient</strong> from quality SEO (high-quality leads)</li>
                        <li>✓ <strong>18-25% conversion lift</strong> from AI chatbots on existing traffic</li>
                        <li>✓ <strong>85% higher ROI</strong> combining SEO + AI vs either alone</li>
                        <li>✓ <strong>6-12 months</strong> for SEO, <strong>Week 1</strong> for AI results</li>
                    </ul>
                </div>

                <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <p>
                        Most dental practice owners have heard of SEO. Many have paid for it. Very few understand what is actually happening when a prospective patient searches for a dentist — or why their practice is or is not showing up. The landscape is shifting, and the way practices think about visibility needs to shift with it.
                    </p>

                    {/* Stat Callout: Patient Acquisition Breakdown */}
                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">42%</div>
                            <div>
                                <p className="text-white font-bold mb-1">of New Patients Start with Google Search</p>
                                <p className="text-sm text-gray-500">Traditional organic search remains dominant channel for new patient acquisition — Source: Patient Journey Analysis 2026</p>
                            </div>
                        </div>
                    </div>

                    <h2 id="patient-acquisition" className="text-3xl font-bold text-white mt-16 mb-6">The New Patient Acquisition Landscape (2026)</h2>
                    <p>
                        Before diving into tactics, it is worth understanding how prospective patients actually find dental care today. The path has multiple entry points, each with different economics and conversion characteristics.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Where New Patients Come From (2026 Data)</h3>
                    <p>
                        The most common entry point is a Google search. A patient types &quot;dentist near me&quot; or &quot;dentist in [neighborhood]&quot; and Google returns a map pack (top 3 listings) plus organic results. <strong>42% of new patient journeys start here</strong> — and they are high-intent searches. The patient has already decided they need a dentist. They are searching for who to call.
                    </p>
                    <p>
                        A second, growing entry point is AI search. When patients type a query into ChatGPT, Gemini, or Perplexity, the AI synthesizes an answer — and often references specific practices or providers. The volume is still smaller than Google, but it is growing rapidly. <strong>AI references matter increasingly for visibility</strong>.
                    </p>
                    <p>
                        A third channel is your website directly. A patient who has already heard of your practice through word-of-mouth or prior experience comes directly to your site. <strong>AI chatbots on your website capture 18-25% of this traffic</strong>, converting it into leads when humans are unavailable.
                    </p>

                    <h2 id="seo-channel" className="text-3xl font-bold text-white mt-16 mb-6">Dental SEO: The Long-Game Patient Magnet</h2>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Timeline: 6-12 Months to First Page Results</h3>
                    <p>
                        SEO is not instant. A practice starting from a weak position typically requires 6-12 months of consistent optimization before seeing meaningful ranking improvements. This is not a shortcut channel. It is a compounding asset that strengthens over time.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Cost: $1,200-$3,000/Month for Quality Work</h3>
                    <p>
                        Quality SEO requires ongoing investment. Cheap SEO (under $500/month) often involves keyword stuffing, low-quality content, and tactics that risk penalties. Quality SEO — conducted by practitioners who understand Google's evolving algorithm, your market dynamics, and your practice's goals — costs $1,200-$3,000 monthly. Over 12 months, that is $14,400-$36,000 before you see first-page rankings.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Patient Quality: High-Intent, Higher Lifetime Value</h3>
                    <p>
                        The patients who find you through organic search are actively searching for a dentist. They are high-intent. They are also more likely to stay longer, have higher lifetime value, and be more satisfied with their choice because they selected you based on information rather than random availability. SEO attracts the right patients.
                    </p>

                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">$1,500</div>
                            <div>
                                <p className="text-white font-bold mb-1">Cost Per New Patient from Quality SEO</p>
                                <p className="text-sm text-gray-500">$1,200-$3,000/month investment ÷ 1-3 new patients monthly = $1,000-$3,000 per conversion. High upfront cost, but long lifetime value (3-8 years)</p>
                            </div>
                        </div>
                    </div>

                    <h2 id="ai-channel" className="text-3xl font-bold text-white mt-16 mb-6">AI Chatbots: The Instant Conversion Booster</h2>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Timeline: Week 1 for Results</h3>
                    <p>
                        Unlike SEO, AI chatbots show impact immediately. Deploy one on your website Monday, and by Friday you are capturing after-hours calls that would otherwise be missed. The conversion begins within days, not months.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Cost: $200-$800/Month</h3>
                    <p>
                        Quality AI chatbot systems for dental practices cost $200-$800 monthly, depending on features and call volume. This is 85-95% cheaper than hiring a human receptionist to cover after-hours. The ROI calculation is straightforward: cost per lead × conversion rate × appointment value = monthly revenue.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Conversion Lift: +18-25% from Existing Traffic</h3>
                    <p>
                        AI chatbots do not generate new traffic. They convert existing traffic better. When a prospective patient visits your website at 8 PM — after hours — they have two options: (1) leave and call a competitor who answers, or (2) interact with your AI chatbot, leave their information, and hear back from you the next morning. <strong>18-25% of after-hours visitors convert to leads with AI chatbots vs 0% without.</strong>
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">The After-Hours Opportunity: 40% of Website Traffic</h3>
                    <p>
                        <strong>40% of dental searches happen evenings and weekends</strong> when practices are closed. This is the traffic that competitors are also missing — but the practice with an AI system answers, and the one without does not. This is why after-hours lead capture is AI chatbots' killer application.
                    </p>

                    {/* Comparison Table */}
                    <div className="overflow-x-auto my-8">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-[#0a0a0a]">
                                    <th className="text-left p-4 font-bold text-white">Factor</th>
                                    <th className="text-center p-4 font-bold text-white">Quality SEO</th>
                                    <th className="text-center p-4 font-bold text-white">AI Chatbot</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Timeline to Results</strong></td>
                                    <td className="p-4 text-center text-gray-400">6-12 months</td>
                                    <td className="p-4 text-center text-[#FCA311] font-bold">Week 1</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Monthly Cost</strong></td>
                                    <td className="p-4 text-center text-gray-400">$1,200-$3,000</td>
                                    <td className="p-4 text-center text-gray-400">$200-$800</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Cost Per New Patient</strong></td>
                                    <td className="p-4 text-center text-gray-400">$1,000-$3,000</td>
                                    <td className="p-4 text-center text-[#FCA311] font-bold">$200-$600</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Patient Intent Level</strong></td>
                                    <td className="p-4 text-center text-gray-400">High (searching)</td>
                                    <td className="p-4 text-center text-gray-400">Medium (browsing)</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Depends On</strong></td>
                                    <td className="p-4 text-center text-gray-400">Ranking algorithm</td>
                                    <td className="p-4 text-center text-gray-400">Existing traffic</td>
                                </tr>
                                <tr className="bg-[#FCA311]/5 hover:bg-[#FCA311]/10">
                                    <td className="p-4 text-gray-300"><strong>Best For</strong></td>
                                    <td className="p-4 text-center text-[#FCA311] font-bold">Long-term visibility</td>
                                    <td className="p-4 text-center text-[#FCA311] font-bold">After-hours capture</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 id="head-to-head" className="text-3xl font-bold text-white mt-16 mb-6">Head-to-Head Performance Comparison</h2>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Cost Per New Patient: Which Channel Wins?</h3>
                    <p>
                        On a per-patient basis, AI chatbots appear cheaper ($200-$600 per patient) than SEO ($1,000-$3,000 per patient). But this comparison is incomplete. SEO patients stay longer and have higher lifetime value. An SEO patient might generate $3,200-$8,000 in lifetime production. An AI chatbot patient captured at 8 PM might be emergency-only or one-time.
                    </p>
                    <p>
                        The full calculation: (Cost per patient × Patient lifetime value) = True channel efficiency. On this metric, SEO often wins — but only if the patient lifetime value is actually high enough to justify the upfront investment.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Scalability & Long-Term Sustainability</h3>
                    <p>
                        SEO compounds over time. A practice that invests in SEO today will find it easier to rank next year (because of accumulated authority), and easier still the year after. The compounding effect means early investment creates long-term advantage.
                    </p>
                    <p>
                        AI chatbots are linear. They capture the same percentage of after-hours traffic each month, indefinitely. They do not compound, but they are reliable and predictable.
                    </p>

                    <h2 id="hybrid-model" className="text-3xl font-bold text-white mt-16 mb-6">Why You Actually Need Both (The Hybrid Model)</h2>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">SEO Generates Traffic, AI Converts It</h3>
                    <p>
                        The most effective approach is not to choose between SEO and AI. It is to use both in a coordinated system:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 my-6">
                        <li><strong>SEO generates qualified traffic</strong> during business hours (the high-intent patient searching for a dentist)</li>
                        <li><strong>AI captures overflow and after-hours traffic</strong> (the prospective patient browsing at 8 PM who would otherwise disappear)</li>
                        <li><strong>Together, they maximize visibility</strong> across all search times and search types</li>
                    </ul>

                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">2.3x</div>
                            <div>
                                <p className="text-white font-bold mb-1">ROI Multiplier: Combined SEO + AI</p>
                                <p className="text-sm text-gray-500">SEO + AI together produce 85% higher ROI and 2.3x more new patients than either channel alone — Source: Dental Channel Attribution Study 2026</p>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Budget Allocation Framework</h3>
                    <p>
                        For a practice with a $3,000 total monthly marketing budget:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 my-6">
                        <li><strong>Phase 1 (Months 1-2):</strong> Allocate $2,000 to SEO foundational work, $500 to AI chatbot setup, $500 to review generation (low upfront cost, high ROI)</li>
                        <li><strong>Phase 2 (Months 3-6):</strong> $2,000 to ongoing SEO, $800 to AI chatbot operations, $200 to reviews (letting SEO build)</li>
                        <li><strong>Phase 3 (Months 7+):</strong> $1,500 to SEO maintenance (less needed as authority builds), $800 to AI, $700 to reviews + reactivation (AI + reactivation handling volume that SEO now drives)</li>
                    </ul>

                    <h2 id="mistakes" className="text-3xl font-bold text-white mt-16 mb-6">Common Mistakes in Each Channel</h2>

                    <div className="warning-box bg-red-500/10 border-l-4 border-red-500 p-6 my-8 rounded-r-xl">
                        <p className="text-lg font-bold text-red-400 mb-4">❌ SEO Mistakes</p>
                        <ul className="space-y-2 text-gray-300">
                            <li><strong>Hiring cheap SEO vendors</strong> ($200-$500/month) who use keyword-stuffing tactics and risk Google penalties</li>
                            <li><strong>Focusing on vanity keywords</strong> (&quot;best dentist in [city]&quot;) instead of local intent keywords (&quot;dentist near me&quot;)</li>
                            <li><strong>Ignoring review generation</strong> while doing SEO (reviews are a ranking signal; without them, SEO is incomplete)</li>
                            <li><strong>Treating SEO as a one-time project</strong> instead of an ongoing system</li>
                        </ul>
                    </div>

                    <div className="warning-box bg-red-500/10 border-l-4 border-red-500 p-6 my-8 rounded-r-xl">
                        <p className="text-lg font-bold text-red-400 mb-4">❌ AI Chatbot Mistakes</p>
                        <ul className="space-y-2 text-gray-300">
                            <li><strong>Generic chatbots not integrated with PMS</strong> (they collect info but don&apos;t update your scheduling system)</li>
                            <li><strong>Poor conversational design</strong> (awkward scripts that don&apos;t sound human)</li>
                            <li><strong>No handoff to humans</strong> (chatbot can&apos;t escalate complex questions, patient frustration results)</li>
                            <li><strong>Not monitoring quality</strong> (chatbot is making mistakes or missing leads, but no one is reviewing logs)</li>
                        </ul>
                    </div>

                    <h2 id="ai-search" className="text-3xl font-bold text-white mt-16 mb-6">The AI Search Opportunity: A New Visibility Layer</h2>
                    <p>
                        Beyond traditional SEO and on-site chatbots, a new layer is emerging: AI search engines like ChatGPT, Gemini, and Perplexity. When patients ask these systems &quot;what should I look for in a dentist?&quot; or &quot;how does AI automation work in dental practices?&quot; the AI synthesizes answers from web content it has read. A practice that has published thoughtful, authoritative content is more likely to be referenced than one that has not.
                    </p>
                    <p>
                        This is not traditional SEO. It is content authority. And it is increasingly important as more patients use AI systems to research healthcare.
                    </p>

                    {/* FAQ Section */}
                    <section id="faq" className="my-16">
                        <h2 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h2>

                        <div className="space-y-6">
                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">Should I do SEO or AI first?</h3>
                                <p className="text-gray-300">Deploy AI immediately (it&apos;s cheaper, faster ROI). Simultaneously start SEO foundational work (Google Business Profile, reviews, content). In 6-12 months, SEO produces results, and by then AI is already capturing supplementary traffic. Together they compound.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">How long until I see ROI from SEO?</h3>
                                <p className="text-gray-300">Realistic timeline: 3 months for initial keyword improvements, 6-8 months for first-page rankings, 10-12 months for meaningful lead flow. This assumes consistent effort and $1,200+/month investment. Cheap SEO takes longer or doesn&apos;t work at all.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">Can AI chatbots replace a human receptionist?</h3>
                                <p className="text-gray-300">No. AI chatbots handle after-hours calls and initial lead capture. They are best positioned as a supplement to human staff, not a replacement. They reduce overflow calls that would overwhelm the front desk, freeing humans to focus on complex patient interactions.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">What happens to SEO if my competitors are better?</h3>
                                <p className="text-gray-300">If your market is highly competitive, SEO becomes harder but more necessary. High competition means the bottom 3 practices are invisible. The only way to compete is to be in top-3 rankings, which requires strong SEO + reviews + content. The investment is higher, but the payoff is also higher.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">How do I track which channel is generating new patients?</h3>
                                <p className="text-gray-300">Implement UTM parameters on all links, use Google Analytics 4 to track traffic source, and ask every new patient at first visit: &quot;How did you find us?&quot; This data tells you which channels are working and where to allocate budget next.</p>
                            </div>
                        </div>
                    </section>

                    {/* Final CTA */}
                    <div className="bg-gradient-to-br from-[#FCA311] to-[#f59e0b] p-8 rounded-2xl my-12 shadow-2xl">
                        <div className="text-center mb-6">
                            <h3 className="text-3xl font-black text-black mb-3">Build Your Integrated Visibility System</h3>
                            <p className="text-black/80 text-lg">
                                Most practices are not doing either SEO or AI well. The practices that win are doing both — systematically, together. We help dental clinics build this integrated system and track which investments are actually driving new patients.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={openQuery}
                                className="bg-black text-white font-bold py-4 px-8 rounded-xl hover:bg-black/90 transition-all transform hover:scale-105 shadow-lg"
                            >
                                Book Your Free Funnel Audit
                            </button>
                            <button
                                onClick={openQuery}
                                className="bg-white text-black font-bold py-4 px-8 rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                            >
                                Schedule a Consultation
                            </button>
                        </div>
                    </div>

                    {/* Related Posts */}
                    <div className="mt-16 pt-8 border-t border-white/10">
                        <h3 className="text-2xl font-bold text-white mb-6">Related Articles</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <Link href="/blog/google-reviews-system" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">Google Reviews for Local SEO</h4>
                                <p className="text-sm text-gray-400">Generate 50+ reviews annually with automated systems to improve local rankings.</p>
                            </Link>
                            <Link href="/blog/ai-vs-receptionist" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">AI vs Human Receptionists</h4>
                                <p className="text-sm text-gray-400">Honest comparison of AI automation capabilities in practice front desk operations.</p>
                            </Link>
                            <Link href="/blog/missed-calls-cost" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">Missed Calls Cost $150K/Year</h4>
                                <p className="text-sm text-gray-400">How missed calls bleed revenue and why AI capture systems are essential infrastructure.</p>
                            </Link>
                        </div>
                    </div>

                    <p className="mt-12 text-sm text-gray-500 italic border-t border-gray-800 pt-6">
                        All figures and benchmarks in this article are derived from dental practice channel attribution studies, SEO analysis, and AI automation data from 2025-2026. Results vary by market, practice size, and implementation quality. No outcomes are guaranteed.
                    </p>
                </div>
            </article>

            {/* FAQ Schema Markup */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "Should I do SEO or AI first?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Deploy AI immediately (it's cheaper, faster ROI). Simultaneously start SEO foundational work (Google Business Profile, reviews, content). In 6-12 months, SEO produces results, and by then AI is already capturing supplementary traffic. Together they compound."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long until I see ROI from SEO?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Realistic timeline: 3 months for initial keyword improvements, 6-8 months for first-page rankings, 10-12 months for meaningful lead flow. This assumes consistent effort and $1,200+/month investment."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can AI chatbots replace a human receptionist?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "No. AI chatbots handle after-hours calls and initial lead capture. They are best positioned as a supplement to human staff, not a replacement. They reduce overflow calls that would overwhelm the front desk."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What happens to SEO if my competitors are better?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "If your market is highly competitive, SEO becomes harder but more necessary. High competition means the bottom 3 practices are invisible. The only way to compete is to be in top-3 rankings, which requires strong SEO + reviews + content."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do I track which channel is generating new patients?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Implement UTM parameters on all links, use Google Analytics 4 to track traffic source, and ask every new patient at first visit how they found you. This data tells you which channels are working and where to allocate budget next."
                                }
                            }
                        ]
                    })
                }}
            />
        </>
    );
}
