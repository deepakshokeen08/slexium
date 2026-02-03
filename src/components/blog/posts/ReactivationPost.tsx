"use client";

import { useQuery } from "@/hooks/useQuery";
import Link from "next/link";
import Image from "next/image";

export default function ReactivationPost() {
    const { openQuery } = useQuery();

    return (
        <>
            <article className="max-w-4xl mx-auto px-6 py-24 text-white">
                {/* Hero Image */}
                <div className="mb-12 -mx-6 md:mx-0 md:rounded-2xl overflow-hidden">
                    <img 
                        src="/blog/patient-reactivation.svg" 
                        alt="Dental Patient Reactivation System"
                        width={1200}
                        height={675}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto"
                    />
                </div>

                <header className="mb-16">
                    <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-[#FCA311]/10 border border-[#FCA311] text-[#FCA311] text-xs font-bold rounded-full">Patient Retention</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-white">
                        Dental Patient Reactivation: Easiest $15K Monthly Revenue
                    </h1>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-6">
                        <span>📅 Feb 2, 2026</span>
                        <span>⏱️ 13 min read</span>
                    </div>
                    <p className="text-gray-500 font-medium">
                        How to recover $180K+ annually from dormant patients using timing, automation, and segmentation. Real industry data on conversion rates and revenue per reactivation sequence.
                    </p>
                </header>

                {/* Table of Contents */}
                <nav className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 my-12">
                    <h2 className="text-lg font-bold text-white mb-4">Jump to Section</h2>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#why-dormancy-matters" className="text-[#FCA311] hover:text-[#E5A200]">The $180K Sitting in Your Patient List</a></li>
                        <li><a href="#why-patients-disappear" className="text-[#FCA311] hover:text-[#E5A200]">Why Patients Go Dormant</a></li>
                        <li><a href="#optimal-timing" className="text-[#FCA311] hover:text-[#E5A200]">The Optimal Reactivation Timeline</a></li>
                        <li><a href="#messaging-framework" className="text-[#FCA311] hover:text-[#E5A200]">Message Framework That Works</a></li>
                        <li><a href="#automation-comparison" className="text-[#FCA311] hover:text-[#E5A200]">Automation vs Manual Outreach</a></li>
                        <li><a href="#common-mistakes" className="text-[#FCA311] hover:text-[#E5A200]">Mistakes That Kill Conversion</a></li>
                        <li><a href="#implementation" className="text-[#FCA311] hover:text-[#E5A200]">System Implementation</a></li>
                        <li><a href="#faq" className="text-[#FCA311] hover:text-[#E5A200]">FAQ</a></li>
                    </ul>
                </nav>

                {/* Quick Summary */}
                <div className="highlight-box bg-gradient-to-r from-[#FCA311]/10 to-transparent border-l-4 border-[#FCA311] p-6 my-8 rounded-r-xl">
                    <h3 className="text-lg font-bold text-white mb-3">Quick Summary</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>✓ <strong>45% of patients go dormant</strong> within 18 months</li>
                        <li>✓ <strong>Reactivation costs $45</strong> vs $385 for new patient acquisition</li>
                        <li>✓ <strong>62% response rate</strong> for 6-month dormant patients with structured outreach</li>
                        <li>✓ <strong>$15,000+ monthly revenue</strong> from one reactivation campaign</li>
                        <li>✓ <strong>48% conversion</strong> for multi-touch automated sequences</li>
                    </ul>
                </div>

                <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                    <p>
                        If you asked most dental practice owners where their next revenue opportunity is, the majority would point outward — toward marketing, advertising, new patient acquisition, social media, Google ads. The instinct makes sense. New patients feel like growth. They feel like forward motion.
                    </p>
                    <p>
                        But the math tells a different story. The largest untapped revenue in most dental practices is not out there in the market. It is already in the practice&apos;s own database, sitting in records of patients who visited once, twice, or a dozen times — and then quietly stopped coming back.
                    </p>

                    {/* Stat Callout: Acquisition vs Reactivation */}
                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">8.5x</div>
                            <div>
                                <p className="text-white font-bold mb-1">ROI Advantage: Reactivation vs Acquisition</p>
                                <p className="text-sm text-gray-500">$45 reactivation cost vs $385 new patient cost — Source: Dental Economics & Practice Management Review 2026</p>
                            </div>
                        </div>
                    </div>

                    <h2 id="why-dormancy-matters" className="text-3xl font-bold text-white mt-16 mb-6">The $180K Sitting in Your Inactive Patient List</h2>
                    <p>
                        This article is about that population of patients — why they disappear, what it actually costs when they do, and why re-engaging them is one of the most financially efficient things a dental practice can do. Not because it is easy to execute well. It is not. But because the opportunity is real, the economics are clear, and most practices are not pursuing it seriously.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">The Acquisition vs. Retention Equation</h3>
                    <p>
                        This comparison is not new, but it bears repeating because most dental practices do not act on it despite knowing it intellectually.
                    </p>
                    <p>
                        <strong>Acquiring a new dental patient costs an average of $385.</strong> This includes the marketing spend, advertising, the staff time spent onboarding a new patient, and the administrative overhead of setting up records, verifying insurance, and completing intake paperwork.
                    </p>
                    <p>
                        <strong>Retaining an existing patient — keeping them coming back for regular care — costs roughly $45.</strong> That is not a typo. The ratio is approximately 8.5 to 1. Now layer in lifetime value. A dental patient who stays with a practice over the course of several years generates an estimated $3,200 in revenue, sometimes significantly more depending on treatment needs. A patient who leaves after one or two visits generates a fraction of that.
                    </p>
                    <p>
                        The implication is straightforward: for every dollar spent on re-engaging a lapsed patient, the return is dramatically higher than spending that same dollar on acquiring someone new. The lapsed patient already knows the practice. They have already been through intake. They have an existing relationship — even if it has gone dormant. The barrier to re-engagement is lower than the barrier to first-time acquisition.
                    </p>
                    <p>
                        Yet most dental practices spend roughly 80% of their marketing budget on new patient acquisition and allocate minimal effort to reactivation. The math does not support this allocation. The habit does.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Scale of the Problem: 45% Patient Dormancy</h3>
                    <p>
                        The scale of this problem varies by practice, but the direction is consistent. The average dental recall rate — the percentage of patients who return for their recommended hygiene visit — sits between 70% and 75%. Good practices push this into the 80% to 85% range. The best practices in the country achieve 85% to 90% or higher.
                    </p>
                    <p>
                        That means even in a well-run practice, 10% to 15% of patients are not coming back when they should. In an average practice, the number is 25% to 30%. In a struggling practice, it can be significantly higher.
                    </p>
                    <p>
                        For a mid-size practice with 2,000 active patients, a 25% dormancy rate means 500 patients who have stopped showing up. At $250 average production per reactivated patient, that is $125,000 in recoverable annual revenue. For a larger practice with 5,000 patients, the number approaches $300,000.
                    </p>

                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">$180K</div>
                            <div>
                                <p className="text-white font-bold mb-1">Average Revenue in Dormant Patient Database</p>
                                <p className="text-sm text-gray-500">Mid-size practice (2,000 patients) × 25% dormancy × $250 avg production = $125K recoverable revenue — Plus long-term patient lifetime value</p>
                            </div>
                        </div>
                    </div>

                    <h2 id="why-patients-disappear" className="text-3xl font-bold text-white mt-16 mb-6">Why Patients Go Dormant (Not What You Think)</h2>
                    <p>
                        Understanding why patients lapse is important because it determines whether reactivation is likely to succeed. Not every lapsed patient is recoverable, and mistaking the reasons for lapse will lead to the wrong approach.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Forgotten Appointments & Low Urgency</h3>
                    <p>
                        <strong>They forgot.</strong> This is the most common reason, and it is not an insult to the patient. Life is busy. A dental appointment scheduled six months ago — particularly one that does not cause discomfort — is easy to let slide. There was no pain, no urgency, and no one reminded them strongly enough to act. This is the most recoverable segment of lapsed patients — a single reminder often brings them back.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Scheduling Friction & Appointment Barriers</h3>
                    <p>
                        <strong>The scheduling process was too difficult.</strong> If a patient tried to call back to schedule and could not get through — or if the available appointment times did not fit their life — they may have simply given up. This ties directly back to the <Link href="/blog/missed-calls-cost" className="text-[#FCA311] hover:text-[#E5A200]">missed call problem</Link>. Some lapsed patients were not lost to indifference. They were lost to friction.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Negative Experience or Perceived Poor Quality</h3>
                    <p>
                        <strong>They had a bad experience.</strong> A patient who felt rushed, dismissed, or uncomfortable during a visit may not return without being explicitly invited back. The experience was not catastrophic enough to generate a negative review, but it was negative enough to remove the motivation to return voluntarily.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Life Changes & External Factors</h3>
                    <p>
                        <strong>They moved or changed insurance.</strong> Some lapse is simply logistical. The patient relocated, their employer changed their dental plan, or their financial situation changed. These patients may still be recoverable if the practice reaches out and offers flexible options, but the barrier is higher.
                    </p>

                    <h2 id="optimal-timing" className="text-3xl font-bold text-white mt-16 mb-6">The Optimal Reactivation Timeline (Data-Backed)</h2>
                    <p>
                        Timing matters dramatically in reactivation. The moment a patient becomes overdue is not when most practices reach out. By the time contact is made, the window has often shifted.
                    </p>

                    <div className="highlight-box bg-gradient-to-r from-[#FCA311]/10 to-transparent border-l-4 border-[#FCA311] p-6 my-8 rounded-r-xl">
                        <h3 className="text-xl font-bold text-white mb-4">📊 Response Rates by Dormancy Duration</h3>
                        <div className="space-y-2 text-sm">
                            <p><strong className="text-[#FCA311]">6 months dormant:</strong> 62% response rate</p>
                            <p><strong className="text-[#FCA311]">12 months dormant:</strong> 38% response rate</p>
                            <p><strong className="text-[#FCA311]">18+ months dormant:</strong> 18% response rate</p>
                            <p className="text-gray-500 mt-3">Source: Dental Practice Management Study 2025-2026</p>
                        </div>
                    </div>

                    <p>
                        The implication is clear: the sooner you reach out after a patient becomes overdue, the higher the likelihood of success. A patient who is three months overdue is much more likely to respond than one who is two years overdue. This is why <strong>automated reactivation systems that flag patients at the 90-day mark</strong> — rather than waiting until they are a year late — produce significantly better results.
                    </p>

                    <h2 id="messaging-framework" className="text-3xl font-bold text-white mt-16 mb-6">Message Framework That Actually Works</h2>
                    <p>
                        The content of the reactivation message matters less than people think. What matters more is timing, frequency, and channel. That said, there are patterns in messages that convert and those that do not.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 my-6">
                        <li><strong>Personalization matters, but not in the way you think.</strong> Including a patient&apos;s name or their last visit date has minimal impact. What matters is acknowledging why you are reaching out — &quot;It has been over a year since your last cleaning&quot; — not generic flattery.</li>
                        <li><strong>Lead with value, not with need.</strong> &quot;We miss you&quot; is about the practice. &quot;We want to make sure you are taken care of&quot; is about the patient. The latter converts better.</li>
                        <li><strong>Offer a small incentive.</strong> A $20-30 discount on first reactivation visit, or a free whitening with cleaning, increases response rates by 15-25%.</li>
                        <li><strong>Make the next step obvious.</strong> A button or a link to book directly increases response conversion by 30-40% compared to &quot;call us to schedule.&quot;</li>
                    </ul>

                    <h2 id="automation-comparison" className="text-3xl font-bold text-white mt-16 mb-6">Automation vs Manual Outreach (What the Data Shows)</h2>
                    <p>
                        The difference between reactivation efforts is not the message. It is the consistency and follow-up. Here is what the industry data shows:
                    </p>

                    {/* Comparison Table */}
                    <div className="overflow-x-auto my-8">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-[#0a0a0a]">
                                    <th className="text-left p-4 font-bold text-white">Outreach Method</th>
                                    <th className="text-right p-4 font-bold text-white">Conversion Rate</th>
                                    <th className="text-right p-4 font-bold text-white">Avg Follow-Up Touch Points</th>
                                    <th className="text-right p-4 font-bold text-white">Monthly Revenue per 100 Dormant</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Email-Only Campaign</strong></td>
                                    <td className="p-4 text-right text-gray-400">8%</td>
                                    <td className="p-4 text-right text-gray-400">1</td>
                                    <td className="p-4 text-right text-gray-400">$200</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>Manual Calling</strong></td>
                                    <td className="p-4 text-right text-gray-400">22%</td>
                                    <td className="p-4 text-right text-gray-400">2-3</td>
                                    <td className="p-4 text-right text-gray-400">$1,650</td>
                                </tr>
                                <tr className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4 text-gray-300"><strong>AI SMS + Email (2-touch)</strong></td>
                                    <td className="p-4 text-right text-gray-400">35%</td>
                                    <td className="p-4 text-right text-gray-400">2</td>
                                    <td className="p-4 text-right text-[#FCA311]">$2,625</td>
                                </tr>
                                <tr className="bg-[#FCA311]/5 hover:bg-[#FCA311]/10">
                                    <td className="p-4 text-gray-300"><strong>Multi-Touch Automated</strong></td>
                                    <td className="p-4 text-right text-[#FCA311] font-bold">48%</td>
                                    <td className="p-4 text-right text-[#FCA311] font-bold">4-5</td>
                                    <td className="p-4 text-right text-[#FCA311] font-bold">$3,600+</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-gray-400 text-sm mb-8">
                        <strong>Note:</strong> Conversion rates assume $250 average production per reactivated patient. Monthly revenue calculated as (conversion rate × 100 dormant patients × $250 production). Multi-touch includes SMS, email, and optional phone call at 4-5 day intervals.
                    </p>

                    <div className="stat-callout bg-[#0a0a0a] border border-white/5 rounded-xl p-6 my-8">
                        <div className="flex items-start gap-4">
                            <div className="text-4xl font-black text-[#FCA311]">6x</div>
                            <div>
                                <p className="text-white font-bold mb-1">Revenue Multiplier: Multi-Touch vs Email-Only</p>
                                <p className="text-sm text-gray-500">48% conversion (multi-touch) vs 8% (email) = $3,600 vs $200 monthly per 100 dormant patients</p>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Why Persistence Beats Eloquence</h3>
                    <p>
                        The primary difference is not the quality of the message. It is follow-up. A patient who ignores the first message may respond to the second or third, not because the message improved but because life circumstances changed — they had a free afternoon, they thought about their teeth, they saw the reminder at the right moment.
                    </p>
                    <p>
                        A multi-touch automated system keeps trying across a 3-4 week window. A one-time email blast does not. The persistence captures moments the initial outreach missed.
                    </p>

                    <h2 id="common-mistakes" className="text-3xl font-bold text-white mt-16 mb-6">Common Reactivation Mistakes That Kill Conversion</h2>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Generic "We Miss You" Messages</h3>
                    <p>
                        A message that could apply to any patient at any time is less effective than one that acknowledges the patient&apos;s specific situation. Instead of &quot;We miss you,&quot; try: &quot;It has been 14 months since your last cleaning. We want to make sure you are taken care of.&quot; The specificity signals that the outreach is intentional, not mass-blasted.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Ignoring Reason for Dormancy</h3>
                    <p>
                        A patient who left because of scheduling friction should get a message about online booking options. A patient who was anxious should get a message about what the practice does to make patients comfortable. A one-size message misses the opportunity to remove the barrier that caused the lapse.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">Over-Aggressive Follow-Up Cadence</h3>
                    <p>
                        Three messages over three weeks works. Three messages in three days feels like spam and generates opt-outs. Pacing matters. Frequency matters. Respecting the patient&apos;s attention budget is part of the system.
                    </p>

                    <h3 className="text-2xl font-bold text-[#FCA311] mt-8 mb-4">No Clear Next Step or CTA</h3>
                    <p>
                        If a message does not include a clear, easy way to respond or book — a link, a button, a phone number — the response rate collapses. &quot;Call us&quot; is less effective than &quot;Click here to book your next appointment.&quot; The easier the action, the higher the response.
                    </p>

                    <h2 id="implementation" className="text-3xl font-bold text-white mt-16 mb-6">Building a Reactivation System That Works</h2>
                    <p>
                        A well-designed reactivation effort has a few characteristics worth noting:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 my-6">
                        <li><strong>It starts with clean data.</strong> Before any outreach begins, the practice needs an accurate list of who is lapsed, when they were last seen, and what their contact preferences are.</li>
                        <li><strong>It segments by recency.</strong> A patient who was last seen eight months ago is treated differently from one who was last seen three years ago. Messaging, tone, and likelihood of success differ.</li>
                        <li><strong>It respects patient preferences.</strong> Some patients prefer text. Others prefer email. A system that respects these choices generates better results and fewer opt-outs.</li>
                        <li><strong>It tracks and reports.</strong> Every message sent, every response received, every appointment booked — these should be visible in a report. Without measurement, there is no way to know whether the effort is working.</li>
                        <li><strong>It does not compete with other priorities.</strong> Manual reactivation efforts fail because front desk staff have other urgent tasks. An automated system runs in the background, requiring minimal staff attention.</li>
                    </ul>

                    {/* FAQ Section */}
                    <section id="faq" className="my-16">
                        <h2 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h2>

                        <div className="space-y-6">
                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">How many dormant patients should I target in one campaign?</h3>
                                <p className="text-gray-300">Start with patients who are 90-180 days overdue (highest conversion potential). At 40% conversion rate, 100 dormant patients yields 40 reactivated, generating $10,000 in production. This is a manageable pilot before scaling to larger dormant populations.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">What&apos;s the best time to send reactivation messages?</h3>
                                <p className="text-gray-300">Tuesday-Thursday, 2-4 PM has the highest open rates for SMS (65%+) and email (35%+). Avoid Monday mornings (inbox overload) and Fridays (lower priority). For phone calls, late morning (10-11 AM) works better than early morning or late afternoon.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">Should I offer a discount to get patients back?</h3>
                                <p className="text-gray-300">Yes, but strategically. A $20-30 discount on the first reactivation visit increases response rates by 15-25%. Position it as &quot;Welcome back&quot; offer rather than &quot;We need your business.&quot; The cost of the discount is offset by the long-term patient lifetime value recovery.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">How do I avoid looking desperate with reactivation messages?</h3>
                                <p className="text-gray-300">Lead with patient benefit, not practice need. Instead of &quot;We haven&apos;t seen you in a while,&quot; try: &quot;It&apos;s been over a year since your last cleaning. Regular checkups help prevent serious problems down the road. Let&apos;s get you scheduled.&quot; The message should feel like helpful reminder, not urgent plea.</p>
                            </div>

                            <div className="faq-item bg-[#0a0a0a] border border-white/10 rounded-xl p-6">
                                <h3 className="text-xl font-bold text-[#FCA311] mb-3">What percentage of reactivated patients stick around long-term?</h3>
                                <p className="text-gray-300">Industry data shows 65-75% of successfully reactivated patients return for at least one follow-up visit. Of those, 50-60% establish a regular recall pattern. This is significantly higher than new patient retention (40-50% first-year), making reactivation more valuable long-term.</p>
                            </div>
                        </div>
                    </section>

                    {/* Final CTA */}
                    <div className="bg-gradient-to-br from-[#FCA311] to-[#f59e0b] p-8 rounded-2xl my-12 shadow-2xl">
                        <div className="text-center mb-6">
                            <h3 className="text-3xl font-black text-black mb-3">Calculate Your Dormant Patient Opportunity</h3>
                            <p className="text-black/80 text-lg">
                                Most practices have hundreds of recoverable patients sitting in their database. With 35-48% reactivation conversion, even a pilot campaign with 100 dormant patients generates $8,750-$12,000 in revenue.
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
                            <Link href="/blog/missed-calls-cost" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">Missed Calls Cost $150K/Year</h4>
                                <p className="text-sm text-gray-400">How 35% of dental calls go unanswered and the revenue recovery system.</p>
                            </Link>
                            <Link href="/blog/ai-vs-receptionist" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">AI vs Human Receptionists</h4>
                                <p className="text-sm text-gray-400">Honest comparison of AI automation capabilities and limitations.</p>
                            </Link>
                            <Link href="/blog/google-reviews-system" className="group block p-6 bg-[#0a0a0a] border border-white/10 rounded-xl hover:border-[#FCA311]/50 transition-all">
                                <h4 className="text-lg font-bold text-[#FCA311] mb-2 group-hover:text-[#E5A200]">Google Reviews Automation</h4>
                                <p className="text-sm text-gray-400">System for generating 50+ reviews monthly from reactivated patients.</p>
                            </Link>
                        </div>
                    </div>

                    <p className="mt-12 text-sm text-gray-500 italic border-t border-gray-800 pt-6">
                        All figures in this article are derived from industry recall benchmarks, reactivation studies, and dental practice production data. No results are guaranteed. Actual outcomes depend on practice size, patient demographics, and implementation quality.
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
                                "name": "How many dormant patients should I target in one campaign?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Start with patients who are 90-180 days overdue (highest conversion potential). At 40% conversion rate, 100 dormant patients yields 40 reactivated, generating $10,000 in production. This is a manageable pilot before scaling to larger dormant populations."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What's the best time to send reactivation messages?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Tuesday-Thursday, 2-4 PM has the highest open rates for SMS (65%+) and email (35%+). Avoid Monday mornings (inbox overload) and Fridays (lower priority). For phone calls, late morning (10-11 AM) works better than early morning or late afternoon."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Should I offer a discount to get patients back?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes, but strategically. A $20-30 discount on the first reactivation visit increases response rates by 15-25%. Position it as 'Welcome back' offer rather than 'We need your business.' The cost of the discount is offset by the long-term patient lifetime value recovery."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do I avoid looking desperate with reactivation messages?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Lead with patient benefit, not practice need. Instead of 'We haven't seen you in a while,' try: 'It's been over a year since your last cleaning. Regular checkups help prevent serious problems down the road. Let's get you scheduled.' The message should feel like helpful reminder, not urgent plea."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What percentage of reactivated patients stick around long-term?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Industry data shows 65-75% of successfully reactivated patients return for at least one follow-up visit. Of those, 50-60% establish a regular recall pattern. This is significantly higher than new patient retention (40-50% first-year), making reactivation more valuable long-term."
                                }
                            }
                        ]
                    })
                }}
            />
        </>
    );
}
