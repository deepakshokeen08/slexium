import type { Metadata } from 'next'
import { Link } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Privacy Policy - HIPAA Compliance | Slexium',
    description: 'Learn how Slexium protects your dental practice data. HIPAA-compliant AI automation with enterprise-grade security. Last updated February 2026.',
    robots: {
        index: true,
        follow: true,
    },
    alternates: {
        canonical: 'https://slexium.com/privacy-policy'
    }
}

export default function PrivacyPolicy() {
    return (
        <main className="bg-black min-h-screen pt-32 pb-20">
            <div className="container-premium max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="mb-16 text-center">
                    <p className="text-[#FCA311] font-mono text-sm tracking-wider uppercase mb-4">Legal</p>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Privacy Policy</h1>
                    <p className="text-gray-400 text-lg">Last Updated: February 1, 2026</p>
                </div>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-gray-400 prose-a:text-[#FCA311] prose-strong:text-white prose-li:text-gray-400">

                    <div className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
                        <p>
                            Slexium (“Slexium”, “we”, “our”, or “us”) respects your privacy and is committed to protecting it through this Privacy Policy. This policy explains how we collect, use, disclose, and safeguard information when you use our services.
                        </p>
                        <p>
                            By accessing or using our services, you agree to the terms of this Privacy Policy.
                        </p>
                    </div>

                    <section className="mb-12">
                        <h2>1. Company Information</h2>
                        <ul className="list-none pl-0 space-y-2">
                            <li><strong>Company Name:</strong> Slexium</li>
                            <li><strong>Country of Incorporation:</strong> India</li>
                            <li><strong>Business Address:</strong> Delhi, India</li>
                            <li><strong>Support Email:</strong> <a href="mailto:support@slexium.com">support@slexium.com</a></li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>2. Scope of This Policy</h2>
                        <p>This Privacy Policy applies to:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>Our website</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>AI voice agents</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>AI chat agents</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>Appointment booking systems</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>CRM dashboards</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>Automation workflows</li>
                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#FCA311] rounded-full"></div>Website development services</li>
                        </ul>
                        <p className="mt-4 text-sm bg-white/5 p-4 rounded-xl border-l-2 border-[#FCA311]">
                            Our services are currently designed exclusively for dental clinics, primarily serving US-based clinics.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>3. Information We Collect</h2>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl text-white mb-3">3.1 Information Collected From Clinics (Business Users)</h3>
                                <p>We may collect:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Clinic name</li>
                                    <li>Contact person name</li>
                                    <li>Email address</li>
                                    <li>Phone number</li>
                                    <li>Basic business information</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-xl text-white mb-3">3.2 Appointment-Related Information (Patient Data)</h3>
                                <p>Our systems may process limited appointment-related information, such as:</p>
                                <ul className="list-disc pl-5 space-y-1 mb-6">
                                    <li>Patient name</li>
                                    <li>Phone number</li>
                                    <li>Appointment date and time</li>
                                </ul>

                                <div className="bg-amber-900/20 border border-amber-500/20 p-6 rounded-xl">
                                    <h4 className="text-[#FCA311] text-lg font-bold mb-2 flex items-center gap-2">⚠️ Important Clarification</h4>
                                    <p className="mb-4 text-sm">
                                        Slexium does not own, control, or independently collect patient medical data. All patient information belongs solely to the dental clinic.
                                    </p>
                                    <p className="text-sm">
                                        Slexium acts only as a technology service provider / data processor, and clinics are fully responsible for:
                                    </p>
                                    <ul className="grid grid-cols-2 gap-2 mt-3 text-sm">
                                        <li className="flex items-center gap-2">✓ Patient consent</li>
                                        <li className="flex items-center gap-2">✓ Legal compliance</li>
                                        <li className="flex items-center gap-2">✓ Data accuracy</li>
                                        <li className="flex items-center gap-2">✓ Data retention</li>
                                    </ul>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl text-white mb-3">3.3 Payment Information</h3>
                                <p>
                                    Payments are handled through third-party payment processors. Slexium does not store or process credit/debit card details directly.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl text-white mb-3">3.4 Analytics & Technical Data</h3>
                                <p>
                                    Currently, we collect minimal or no analytics data. If implemented in the future, it may include device type, browser type, and usage patterns (non-personal).
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2>4. Call Recording</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Calls are not recorded by default.</li>
                            <li>If call recording is enabled in the future:
                                <ul className="list-circle pl-5 mt-2 space-y-1 text-sm">
                                    <li>Clinics are responsible for notifying callers.</li>
                                    <li>Recordings will be used only for operational improvement.</li>
                                    <li>Recording will comply with applicable laws.</li>
                                </ul>
                            </li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>5. Use of Information</h2>
                        <p>We use information to:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Provide and maintain services</li>
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Schedule appointments</li>
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Support clinic operations</li>
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Communicate with clients</li>
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Improve system performance</li>
                            <li className="bg-white/5 p-3 rounded-lg border border-white/5">Ensure security and compliance</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>6. AI Usage Disclaimer</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-red-900/10 border border-red-500/20 p-6 rounded-xl">
                                <h3 className="text-red-400 text-lg font-bold mb-3">Our AI systems Do NOT:</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✕ Provide medical advice</li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✕ Diagnose conditions</li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✕ Replace licensed professionals</li>
                                </ul>
                            </div>
                            <div className="bg-emerald-900/10 border border-emerald-500/20 p-6 rounded-xl">
                                <h3 className="text-emerald-400 text-lg font-bold mb-3">AI is strictly limited to:</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✓ Scheduling</li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✓ General information</li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✓ Call routing</li>
                                    <li className="flex items-center gap-2 text-sm text-gray-300">✓ Administrative assistance</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section className="mb-12">
                        <h2>7. HIPAA & Healthcare Compliance</h2>
                        <p>
                            Slexium aims to align with HIPAA best practices where applicable. However, Slexium does not guarantee full HIPAA compliance at this stage.
                        </p>
                        <p className="mt-4">Dental clinics remain fully responsible for:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>HIPAA compliance</li>
                            <li>Patient disclosures</li>
                            <li>Regulatory obligations</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>8. Data Sharing</h2>
                        <p>We do not sell personal data. Data may be shared only with:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Service providers (hosting, infrastructure)</li>
                            <li>Legal authorities if required by law</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>9. Data Security</h2>
                        <p>
                            We implement reasonable technical and organizational safeguards. However, no system is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>10. Data Retention</h2>
                        <p>Data is retained only as long as necessary to:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Provide services</li>
                            <li>Meet legal obligations</li>
                            <li>Resolve disputes</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2>11. Your Rights</h2>
                        <p>You may request:</p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Access to your data</li>
                            <li>Correction of inaccuracies</li>
                            <li>Deletion of data (subject to legal limits)</li>
                        </ul>
                        <p className="mt-4">
                            Contact: <a href="mailto:support@slexium.com" className="text-[#FCA311] hover:underline">support@slexium.com</a>
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2>12. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy at any time. Continued use of services constitutes acceptance.
                        </p>
                    </section>

                    <section className="mb-12 pt-8 border-t border-white/10">
                        <h2>13. Contact Us</h2>
                        <p className="mt-4 mb-4">For privacy-related questions or concerns, please contact us:</p>
                        <ul className="space-y-2 mt-4">
                            <li><strong>General Inquiries:</strong> <a href="mailto:hello@slexium.com" className="hover:text-[#FCA311] transition-colors">hello@slexium.com</a></li>
                            <li><strong>Privacy Officer:</strong> <a href="mailto:contact@slexium.com" className="hover:text-[#FCA311] transition-colors">contact@slexium.com</a></li>
                            <li><strong>Support:</strong> <a href="mailto:support@slexium.com" className="hover:text-[#FCA311] transition-colors">support@slexium.com</a></li>
                            <li><strong>Location:</strong> Delhi, India</li>
                        </ul>
                    </section>

                </div>
            </div>
        </main>
    )
}
