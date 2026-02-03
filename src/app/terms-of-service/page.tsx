import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Terms of Service - AI Automation Agreement | Slexium',
    description: 'Slexium terms of service for dental AI automation platform. Transparent agreements, data ownership, and service guarantees. Read our commitment to your practice.',
    alternates: {
        canonical: 'https://slexium.com/terms-of-service'
    }
}

export default function TermsOfService() {
    return (
        <main className="bg-black min-h-screen pt-32 pb-20">
            <div className="container-premium max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="mb-16 text-center">
                    <p className="text-[#FCA311] font-mono text-sm tracking-wider uppercase mb-4">Legal</p>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Terms of Service</h1>
                    <p className="text-gray-400 text-lg">Last Updated: February 1, 2026</p>
                </div>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-gray-400 prose-a:text-[#FCA311] prose-strong:text-white prose-li:text-gray-400">

                    <div className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
                        <p>
                            These Terms of Service (“Terms”) govern your use of Slexium’s services. By using our services, you agree to these Terms. Please read them carefully.
                        </p>
                    </div>

                    <section className="mb-12">
                        <h2>1. Services Offered</h2>
                        <p>Slexium provides a suite of automation and growth tools for dental practices, including:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                            {[
                                "AI voice agents",
                                "AI chat agents",
                                "Appointment booking",
                                "CRM dashboards",
                                "Website development",
                                "Automation workflows"
                            ].map((service, i) => (
                                <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                                    <div className="w-2 h-2 rounded-full bg-[#FCA311]"></div>
                                    <span className="text-sm font-medium text-white">{service}</span>
                                </div>
                            ))}
                        </div>
                        <p>Services may include one-time setup fees, monthly subscriptions, or custom enterprise solutions.</p>
                    </section>

                    <section className="mb-12">
                        <h2>2. Eligibility</h2>
                        <p>To use our services, you must:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Be legally able to enter contracts.</li>
                            <li>Represent a licensed dental clinic or authorized business.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>3. No Medical Advice</h2>
                        <div className="bg-amber-900/10 border-l-4 border-amber-500 p-6 rounded-r-xl">
                            <strong className="block text-amber-500 text-lg mb-2">Important Disclaimer</strong>
                            <p className="mb-4 text-sm text-gray-300">
                                Slexium does not provide medical advice. You acknowledge that:
                            </p>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    AI outputs are informational only.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    All medical decisions remain with licensed professionals.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-amber-500">•</span>
                                    Clinics are responsible for verifying information provided by AI agents.
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2>4. Payments & Billing</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Setup fees</strong> are non-refundable.</li>
                            <li><strong>Monthly subscriptions</strong> auto-renew.</li>
                            <li>Payments support maintenance, infrastructure, and staffing.</li>
                        </ul>
                        <p className="mt-4">If payment fails:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Services may be paused immediately.</li>
                            <li>Continued non-payment may result in termination of data handling.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>5. Refund Policy</h2>
                        <p>Refunds are allowed only if:</p>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>The project has not started.</li>
                            <li>Request is made within 7 days of payment.</li>
                        </ol>
                        <div className="mt-6 p-6 bg-[#111] rounded-xl border border-white/10">
                            <h3 className="text-lg text-white font-bold mb-3">Refund Rules</h3>
                            <ul className="list-disc pl-5 space-y-2 text-sm">
                                <li>Partial refunds only (processing fees may apply).</li>
                                <li>30% of paid amount may be deducted for administrative costs.</li>
                                <li><strong>No refunds once work has started</strong> on setup or development.</li>
                            </ul>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2>6. User Responsibilities</h2>
                        <p>You agree NOT to:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                            <li className="bg-red-900/10 text-red-100/80 px-4 py-2 rounded border border-red-500/10 text-sm">Use services for illegal purposes</li>
                            <li className="bg-red-900/10 text-red-100/80 px-4 py-2 rounded border border-red-500/10 text-sm">Upload sensitive medical records publicly</li>
                            <li className="bg-red-900/10 text-red-100/80 px-4 py-2 rounded border border-red-500/10 text-sm">Attempt reverse engineering</li>
                            <li className="bg-red-900/10 text-red-100/80 px-4 py-2 rounded border border-red-500/10 text-sm">Resell or sublicense services</li>
                            <li className="bg-red-900/10 text-red-100/80 px-4 py-2 rounded border border-red-500/10 text-sm">Misrepresent AI as a human doctor</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>7. Account Suspension & Termination</h2>
                        <p>Slexium reserves the right to:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Suspend or terminate accounts.</li>
                            <li>Refuse service at its discretion.</li>
                            <li>Protect business, legal, or ethical interests.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>8. Intellectual Property</h2>
                        <p>
                            All software, designs, AI systems, and materials remain the property of Slexium unless explicitly stated otherwise in a separate enterprise agreement.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>9. Limitation of Liability</h2>
                        <p>To the maximum extent permitted by law, Slexium is not liable for:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Missed appointments or scheduling errors.</li>
                            <li>Lost revenue.</li>
                            <li>AI inaccuracies.</li>
                            <li>System downtime.</li>
                            <li>Patient dissatisfaction.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>10. Indemnification</h2>
                        <p>
                            You agree to indemnify Slexium against claims arising from your use of the service, legal violations, or patient disputes.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>11. Governing Law</h2>
                        <p>
                            These Terms are governed by the laws of India. Courts located in Delhi, India shall have exclusive jurisdiction.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>12. Modifications</h2>
                        <p>
                            Slexium may update these Terms at any time. Continued use means acceptance of the new terms.
                        </p>
                    </section>

                    <section className="mb-12 pt-8 border-t border-white/10">
                        <h2>13. Contact Information</h2>
                        <p className="mt-4 mb-4">For questions about these Terms of Service, please contact:</p>
                        <ul className="space-y-2 mt-4">
                            <li><strong>General Inquiries:</strong> <a href="mailto:info@slexium.com" className="hover:text-[#FCA311] transition-colors">info@slexium.com</a></li>
                            <li><strong>Legal:</strong> <a href="mailto:admin@slexium.com" className="hover:text-[#FCA311] transition-colors">admin@slexium.com</a></li>
                            <li><strong>Support:</strong> <a href="mailto:support@slexium.com" className="hover:text-[#FCA311] transition-colors">support@slexium.com</a></li>
                            <li><strong>Location:</strong> Delhi, India</li>
                        </ul>
                    </section>

                </div>
            </div>
        </main>
    )
}
