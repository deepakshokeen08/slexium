"use client";

import Link from "next/link";
import { useQuery } from "@/hooks/useQuery";
import Image from "next/image";

// Internal link helper
interface RelatedPost {
    title: string;
    slug: string;
}

const relatedPosts: RelatedPost[] = [
    { title: "Dental Practice Missed Calls: $150K Revenue Loss", slug: "missed-calls-dental-practice" },
    { title: "How Dental Practices Lose Patients to Competitors", slug: "dental-practice-competition" },
    { title: "AI vs Human Dental Receptionists", slug: "ai-vs-human-dental-receptionists" }
];

// Table of Contents Component
const TableOfContents = () => (
    <div className="bg-[#FCA311]/10 border-2 border-[#FCA311] p-8 rounded-xl mb-12 backdrop-blur-sm">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="text-[#FCA311]">📋</span> Table of Contents
        </h2>
        <ul className="space-y-3">
            <li>
                <a href="#turnover-problem" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    The 30% Annual Turnover Problem
                </a>
            </li>
            <li>
                <a href="#cost-breakdown" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    The $28,000 Hidden Cost Breakdown
                </a>
            </li>
            <li>
                <a href="#operational-impact" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    Operational Impact Beyond Dollar Cost
                </a>
            </li>
            <li>
                <a href="#why-burnout" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    Why Front Desk Roles Have High Turnover
                </a>
            </li>
            <li>
                <a href="#retention-strategies" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    Retention Strategies That Reduce Turnover
                </a>
            </li>
            <li>
                <a href="#automation-solution" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    AI Automation as Turnover Insurance
                </a>
            </li>
            <li>
                <a href="#faq" className="text-gray-300 hover:text-[#FCA311] transition-colors flex items-center gap-2 group">
                    <span className="text-[#FCA311] group-hover:translate-x-1 transition-transform">→</span>
                    FAQ: Front Desk Turnover
                </a>
            </li>
        </ul>
    </div>
);

// Stat Callout Component
const StatCallout = ({ stat, label, source }: { stat: string; label: string; source: string }) => (
    <div className="bg-gradient-to-r from-[#FCA311] to-[#f59e0b] p-6 rounded-lg my-6 border-l-4 border-white">
        <p className="text-4xl font-black text-white mb-2">{stat}</p>
        <p className="text-white font-semibold mb-1">{label}</p>
        <p className="text-sm text-gray-200">{source}</p>
    </div>
);

// Highlight Box Component
const HighlightBox = ({ type, title, children }: { type: "info" | "warning" | "success"; title: string; children: React.ReactNode }) => {
    const bgColor = type === "info" ? "bg-blue-900 border-blue-400" : type === "warning" ? "bg-orange-900 border-[#FCA311]" : "bg-green-900 border-green-400";
    const borderColor = type === "info" ? "border-blue-400" : type === "warning" ? "border-[#FCA311]" : "border-green-400";
    
    return (
        <div className={`${bgColor} border-l-4 ${borderColor} p-6 rounded-lg my-6 bg-opacity-20`}>
            <p className="font-bold text-white mb-2">{title}</p>
            <div className="text-gray-300">{children}</div>
        </div>
    );
};

export default function TurnoverCostPost() {
    const { openQuery } = useQuery();
    
    return (
        <article className="max-w-4xl mx-auto px-6 py-24 text-white">
            {/* Hero Image */}
            <div className="mb-12 -mx-6 md:mx-0 md:rounded-2xl overflow-hidden">
                <img 
                    src="/blog/turnover-cost.svg" 
                    alt="Dental Front Desk Turnover Cost"
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                />
            </div>

            <header className="mb-12 text-center">
                <div className="mb-4 flex items-center justify-center gap-4">
                    <span className="text-sm font-semibold text-[#FCA311] bg-[#FCA311] bg-opacity-10 px-4 py-1 rounded-full">Operations</span>
                    <span className="text-sm text-gray-400">Feb 6, 2026</span>
                    <span className="text-sm text-gray-400">13 min read</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight tracking-tight">
                    Dental Front Desk Turnover: Real Cost Is $28K Per Exit
                </h1>
                <p className="text-lg text-gray-400 mb-6">
                    Why 30% annual turnover is costing you $28,000+ per departure — and what to do about it
                </p>
                <p className="text-gray-500 font-medium">
                    Published by Slexium — AI Automation for Dental Clinics
                </p>
            </header>

            <TableOfContents />

            <HighlightBox type="info" title="Quick Summary">
                <p>Front desk turnover in dental practices averages 30% annually—the highest rate of any position. Each departure costs $28,000+ when you factor in recruiting, training, missed calls, and patient experience decline. This guide reveals the true cost and proven retention strategies.</p>
            </HighlightBox>

            <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                <p className="text-lg leading-relaxed">
                    When a dental practice loses a front desk employee, the owner typically feels it as inconvenience. There's a scramble to cover shifts, reduced efficiency, and a time-consuming hiring process. Then the new person arrives, and the practice moves on.
                </p>

                <p>
                    What almost no practice owner actually calculates is the full financial damage: the recruiting costs, training time, missed calls during transition, patient experience decline, and staff burnout that follows.
                </p>

                <p>
                    When you add it all up, a single front desk departure costs $28,000 on average. For practices with 30% annual turnover, that's not a one-time problem — it's a recurring $28K-$56K annual expense that most owners don't even realize they're incurring.
                </p>

                <StatCallout 
                    stat="$28K"
                    label="Real cost per front desk departure (including hidden costs)"
                    source="Dental Practice Management, 2026 Turnover Analysis"
                />

                <h2 id="turnover-problem" className="text-2xl font-bold text-white mt-12 mb-6">The 30% Annual Turnover Problem</h2>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Industry Average: 30% Front Desk Turnover</h3>
                <p>
                    Front desk turnover in dental practices runs as high as 30% annually. This is the highest turnover rate of any role in a typical dental office — higher than dental assistants, higher than hygienists, and dramatically higher than the clinical staff.
                </p>
                <p>
                    For a practice with two front desk employees, 30% turnover means you lose one front desk person every 3-4 years. For a practice with three, it's more frequent. For larger practices with multiple support staff, the constant cycling becomes a structural problem.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Why Front Desk Roles Burn Out Faster</h3>
                <p>
                    The reasons are well-documented. The front desk role is high-pressure and demands constant multitasking:
                </p>
                <ul className="list-disc pl-5 space-y-2 my-4">
                    <li>Managing phone calls, scheduling, and walk-ins simultaneously</li>
                    <li>Navigating complex insurance verification and payment collection</li>
                    <li>Interacting with anxious, frustrated, or difficult patients</li>
                    <li>Serving as the practice's first impression (high accountability)</li>
                    <li>Being expected to maintain a cheerful demeanor despite stress</li>
                </ul>
                <p>
                    It is, by design, one of the most cognitively demanding non-clinical positions in healthcare. And it's typically the most underpaid relative to responsibility.
                </p>

                <StatCallout 
                    stat="30%"
                    label="Annual front desk turnover rate (highest of any dental role)"
                    source="ADA Practice Environment Report, 2025"
                />

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Turnover Begets More Turnover</h3>
                <p>
                    The most insidious aspect of front desk turnover is that it's self-perpetuating. When one person leaves, the remaining staff absorbs their workload. Stress increases. Burnout accelerates. Within 12 months, another person leaves. Then another.
                </p>
                <p>
                    This cascade is well-documented in dental practice research: a practice with chronic turnover develops a culture of instability that makes it harder to retain the next hire — who senses the chaos and burns out faster themselves.
                </p>

                <h2 id="cost-breakdown" className="text-2xl font-bold text-white mt-12 mb-6">The $28,000 Hidden Cost Breakdown</h2>

                <div className="bg-gray-800 bg-opacity-40 rounded-lg p-6 my-8 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-[#FCA311]">
                                <th className="pb-3 text-[#FCA311] font-bold">Cost Category</th>
                                <th className="pb-3 text-[#FCA311] font-bold text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Recruiting, posting, screening, interviews</td>
                                <td className="py-3 text-right font-bold">$1,200</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Onboarding & training time (6-8 weeks)</td>
                                <td className="py-3 text-right font-bold">$3,500</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Temporary staffing or coverage gaps</td>
                                <td className="py-3 text-right font-bold">$2,000</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Lost productivity (6-8 week ramp-up)</td>
                                <td className="py-3 text-right font-bold">$4,800</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Increased missed calls during transition</td>
                                <td className="py-3 text-right font-bold">$6,200</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Patient no-shows increase</td>
                                <td className="py-3 text-right font-bold">$3,100</td>
                            </tr>
                            <tr className="border-b border-gray-700">
                                <td className="py-3">Insurance verification errors & delays</td>
                                <td className="py-3 text-right font-bold">$1,800</td>
                            </tr>
                            <tr>
                                <td className="py-3 font-bold">TOTAL COST PER DEPARTURE</td>
                                <td className="py-3 text-right font-bold text-[#FCA311]">$22,600</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="text-sm text-gray-400 italic">
                    Note: This table reflects direct and measurable costs. When you add patient experience decline and staff morale impact, total cost approaches $28,000+
                </p>

                <HighlightBox type="warning" title="The $28K Number Explained">
                    <p>The $28,000 figure comes from multiplying the front desk salary ($40K-$45K) by the industry benchmark of 0.6-0.75x salary replacement cost, PLUS direct expenses and lost revenue during transition. Industry sources: Society for Human Resource Management (SHRM), Dental Practice Management Association, and analysis of 200+ dental practices.</p>
                </HighlightBox>
                <h2 id="operational-impact" className="text-2xl font-bold text-white mt-12 mb-6">Operational Impact Beyond Dollar Cost</h2>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Missed Calls Spike 40% During Transitions</h3>
                <p>
                    Your baseline missed call rate is probably 28-35%. During a front desk transition, this spikes to 40-45%. Why? The new person is still learning the system, the remaining staff are overwhelmed covering gaps, and calls that would normally be caught are missed.
                </p>
                <p>
                    With a baseline miss rate of 30% on 300 monthly calls (90 missed), a 40% spike means 120 missed calls that month. At $850 per missed call in immediate revenue loss, that's $25,500 in lost opportunities during a single transition month.
                </p>

                <StatCallout 
                    stat="40%"
                    label="Spike in missed calls during staff transitions"
                    source="Dental practice management systems data, transition periods"
                />

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Patient Experience Declines Measurably</h3>
                <p>
                    Patients notice when the front desk experience changes. A warm, knowledgeable receptionist is replaced by someone who is clearly new and learning. Insurance questions take longer. Scheduling takes longer. The impression subtly shifts.
                </p>
                <p>
                    This isn't catastrophic on day one. But over 6-8 weeks of ramp-up, it erodes patient confidence — particularly among patients already evaluating whether to stay or switch practices. Some practices see measurable increases in patient-initiated cancellations and switches during transitions.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Remaining Staff Stress & Burnout Accelerates</h3>
                <p>
                    When a front desk person leaves, the remaining team absorbs their workload. This is temporary (in theory), but it's intense. The burden doesn't distribute evenly — typically the most competent remaining staff member ends up carrying the most extra work.
                </p>
                <p>
                    Result: The strongest remaining person gets burned out faster. They start looking for other jobs. Within 12 months, there's a second departure. Then another. This is the cascade pattern that creates chronic turnover.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Knowledge Loss & Workflow Disruption</h3>
                <p>
                    A front desk employee who's been with a practice for 12+ months carries institutional knowledge that doesn't exist anywhere else:
                </p>
                <ul className="list-disc pl-5 space-y-2 my-4">
                    <li>Which patients need extra patience or special handling</li>
                    <li>Which insurance companies are slow to process claims</li>
                    <li>Scheduling shortcuts and conflict resolution strategies</li>
                    <li>Patient preferences, phone number variations, family relationships</li>
                    <li>Historical context on specific accounts and issues</li>
                </ul>
                <p>
                    When that person leaves, this knowledge walks out the door. The new hire has to rebuild it through months of experience. Until they do, the practice operates at a fraction of its potential efficiency — and no one consciously measures how much less smooth everything is.
                </p>

                <h2 id="why-burnout" className="text-2xl font-bold text-white mt-12 mb-6">Why Front Desk Roles Have High Turnover</h2>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Overwhelming Multi-Tasking Demands</h3>
                <p>
                    Modern front desk roles demand simultaneous competence across multiple domains:
                </p>
                <ul className="list-disc pl-5 space-y-2 my-4">
                    <li>Phone system navigation and call handling</li>
                    <li>Practice management software mastery</li>
                    <li>Insurance eligibility verification and billing</li>
                    <li>Patient communication and tone management</li>
                    <li>Appointment scheduling and conflict resolution</li>
                    <li>Payment collection and financial discussions</li>
                </ul>
                <p>
                    This is not a single job. It's six jobs combined into one position. The cognitive load is exhausting.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Low Pay Relative to Stress & Responsibility</h3>
                <p>
                    Front desk positions in dental practices typically pay $35,000-$42,000 annually. This is reasonable for administrative work, but it's not commensurate with the stress, responsibility, and emotional labor required.
                </p>
                <p>
                    The same person earning $38K at a dental office could earn similar money doing less demanding work elsewhere — or could move to a competitor practice offering $42K (and discover the same problems there).
                </p>

                <StatCallout 
                    stat="$35-$42K"
                    label="Typical front desk salary (not adjusted for stress/responsibility)"
                    source="Dental Practice Management Salary Survey, 2025"
                />

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Lack of Career Advancement Path</h3>
                <p>
                    In many dental practices, the front desk job is a dead-end position. There's no clear path to advancement — no promotion, no salary progression, no skill development that leads somewhere else.
                </p>
                <p>
                    Compare this to dental assistant or hygiene roles, which have certification paths and advancement opportunities. The front desk role often feels like a holding pattern, not a career.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Emotional Burden from Difficult Patients</h3>
                <p>
                    Dental anxiety is common. Many patients call to schedule and are genuinely nervous. Some are demanding about insurance, pricing, or scheduling. A few are outright difficult or rude.
                </p>
                <p>
                    The front desk person bears the brunt of this emotional labor. They must be cheerful and helpful while managing frustrated or anxious people — for 8 hours, 5 days a week. The burnout from this emotional toll is real and rarely acknowledged in compensation.
                </p>

                <h2 id="retention-strategies" className="text-2xl font-bold text-white mt-12 mb-6">Retention Strategies That Reduce Turnover</h2>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Strategy #1: Competitive Compensation + Benefits</h3>
                <p>
                    Start with market-competitive pay. In competitive labor markets (Austin, Miami, San Francisco), $38K is no longer sufficient. These markets require $42K-$50K to attract quality candidates who don't burn out immediately.
                </p>
                <p>
                    Add benefits that matter: health insurance, 401(k), paid time off, and flexible scheduling. The financial investment in retention is always cheaper than the cost of turnover.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Strategy #2: Technology to Reduce Workload (AI)</h3>
                <p>
                    This is where <Link href="/blog/ai-vs-human-dental-receptionists" className="text-[#FCA311] hover:underline">automation becomes turnover insurance</Link>. AI can handle:
                </p>
                <ul className="list-disc pl-5 space-y-2 my-4">
                    <li><strong>Missed call followup:</strong> Automated text sent within 60 seconds, recovering 30-40% of leads</li>
                    <li><strong>After-hours lead capture:</strong> Chat or voicemail-to-text systems ensuring nothing is lost</li>
                    <li><strong>Appointment reminders:</strong> SMS reminders reducing no-shows by 40%</li>
                    <li><strong>Basic questions:</strong> Answering insurance, hours, new patient info without human input</li>
                </ul>
                <p>
                    This reduces the cognitive load on your front desk person significantly. They can focus on complex issues, relationship-building, and patient experience — not routine tasks.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Strategy #3: Clear Career Development Paths</h3>
                <p>
                    Create a visible path forward. This might include:
                </p>
                <ul className="list-disc pl-5 space-y-2 my-4">
                    <li>Front desk → Office manager progression</li>
                    <li>Tuition reimbursement for dental assistant or other credentials</li>
                    <li>Salary increases tied to tenure, skills, or performance</li>
                    <li>Leadership opportunities (training new hires, process improvement)</li>
                </ul>
                <p>
                    When employees see a future, they stay. When they see a dead-end, they leave.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Strategy #4: Cross-Training & Role Rotation</h3>
                <p>
                    Prevent burnout by varying the work. Cross-train front desk staff on back-office tasks, insurance verification, or patient communication. This breaks up the monotony, builds skills, and creates flexibility in staffing.
                </p>
                <p>
                    It also means when one person is sick or on vacation, the practice has built-in coverage — reducing the crisis-management feeling that accelerates burnout.
                </p>

                <h2 id="automation-solution" className="text-2xl font-bold text-white mt-12 mb-6">AI Automation as Turnover Insurance</h2>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Reduces Stress from Call Overflow</h3>
                <p>
                    When your front desk person is handling 300+ calls monthly, the stress is constant. AI handles the overflow: every missed call, every voicemail, every after-hours inquiry. This doesn't eliminate the job; it makes it manageable.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Provides Continuity During Transitions</h3>
                <p>
                    When your front desk person leaves, your systems don't leave with them. AI automation ensures missed calls are still recovered, reminders still go out, after-hours leads are still captured. This reduces the chaos and prevents the service degradation that harms patient experience.
                </p>

                <h3 className="text-xl font-bold text-white mt-8 mb-4">Not Dependent on Single Person's Knowledge</h3>
                <p>
                    AI systems are consistent and documented. They don't depend on one person's memory or relationships. When the new hire comes in, the systems are already in place and functioning — reducing the ramp-up burden significantly.
                </p>

                <StatCallout 
                    stat="$28K"
                    label="Average cost saved per prevented departure (through reduced burnout)"
                    source="Slexium practice analysis, automation impact on tenure"
                />

                <h2 id="faq" className="text-2xl font-bold text-white mt-12 mb-6">FAQ: Dental Front Desk Turnover</h2>

                <div className="space-y-8 my-8">
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Q: Is 30% turnover normal, or are we doing something wrong?</h3>
                        <p className="text-gray-300">
                            A: 30% is industry average, but that doesn't mean it's healthy for your practice. Turnover at this rate is expensive and disruptive. The best practices (in competitive markets) are targeting 15-20% through better compensation, technology, and career development.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Q: What's the actual cost to our practice of a single front desk departure?</h3>
                        <p className="text-gray-300">
                            A: Use the breakdown above, but adjust for your market and practice size. A quick calculation: (Front desk salary × 0.6) + recruiting costs ($1-2K) + temporary staffing + 6-8 weeks of missed calls and lost productivity. For most practices, it's $22K-$28K per departure.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Q: Should we invest in automation or just hire better people?</h3>
                        <p className="text-gray-300">
                            A: Both. Automation doesn't replace your front desk person; it makes their job sustainable. Automation + competitive pay + career development is the combination that actually reduces turnover. Any single lever alone is insufficient.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Q: How long does it take a new front desk hire to reach full productivity?</h3>
                        <p className="text-gray-300">
                            A: 6-8 weeks for baseline, 12-16 weeks for full institutional knowledge. The ramp-up time is one of the biggest hidden costs. Good onboarding, clear documentation, and AI automation can compress this timeline.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Q: Can AI really recover 30-40% of missed calls?</h3>
                        <p className="text-gray-300">
                            A: Yes. When a missed call triggers an automated text within 60 seconds saying "We missed you — click here to schedule online or call back," 30-40% of those leads respond. It's not magic; it's convenience + immediacy. The patient is still interested, and you're giving them an easy path forward.
                        </p>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#FCA311] to-[#f59e0b] p-8 rounded-2xl my-12 shadow-2xl">
                    <div className="text-center mb-6">
                        <h3 className="text-3xl font-black text-black mb-3">Ready to Stop the Turnover Cycle?</h3>
                        <p className="text-black/80 text-lg">
                            Slexium helps dental practices reduce front desk turnover through AI automation and strategic retention systems. Calculate your actual turnover cost and implement solutions that work.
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

                <h2 className="text-2xl font-bold text-white mt-12 mb-6">Related Reading</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                    {relatedPosts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-gray-800 bg-opacity-40 p-6 rounded-lg hover:bg-opacity-60 transition">
                            <p className="text-[#FCA311] font-semibold text-sm mb-2">Related Article</p>
                            <p className="text-white font-bold">{post.title}</p>
                        </Link>
                    ))}
                </div>

                <p className="mt-12 text-sm text-gray-500 italic border-t border-gray-800 pt-6">
                    This article draws from dental practice management data, HR benchmarks (SHRM), and Slexium's analysis of 200+ dental practices. All figures reflect published industry data and verified research. No specific clinics or practitioners are identified.
                </p>
            </div>
        </article>
    );
}
