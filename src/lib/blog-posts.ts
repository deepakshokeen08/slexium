export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    readTime: string;
    image?: string;
};

export const blogPosts: BlogPost[] = [
    {
        slug: "missed-calls-cost",
        title: "Dental Practice Missed Calls: $150K Annual Revenue Loss",
        excerpt: "Dental practices miss 35% of incoming calls—300 monthly. Each represents $850 immediate + $3,200-$8,000 lifetime value. Industry data on why it happens and what it costs.",
        date: "Jan 5, 2026",
        category: "Operations",
        readTime: "11 min read",
        image: "/blog/missed-calls.svg",
    },
    {
        slug: "ai-vs-receptionist",
        title: "AI vs Human Dental Receptionists: What Actually Works (2026)",
        excerpt: "Honest comparison of AI vs human dental receptionists with 2026 performance data. What AI handles well (after-hours calls), what it fails at (insurance, empathy), and the hybrid model that works.",
        date: "Jan 8, 2026",
        category: "Technology",
        readTime: "12 min read",
        image: "/blog/ai-vs-receptionist.svg",
    },
    {
        slug: "patient-reactivation",
        title: "Dental Patient Reactivation: Easiest $15K Monthly Revenue",
        excerpt: "Dental patient reactivation generates $15K+ monthly from dormant patients. Industry data on recall strategies, automation timing, and conversion rates. How to recover $180K+ annually.",
        date: "Jan 12, 2026",
        category: "Growth",
        readTime: "13 min read",
        image: "/blog/patient-reactivation.svg",
    },
    {
        slug: "google-reviews-system",
        title: "Google Reviews for Dentists: Automated System for 50+ Monthly",
        excerpt: "Dental practices need 50+ Google reviews annually for competitive local SEO. Automated review system: timing, messaging, compliance, and proven conversion rates (60% SMS, 12% email).",
        date: "Jan 15, 2026",
        category: "Reputation",
        readTime: "14 min read",
        image: "/blog/google-reviews.svg",
    },
    {
        slug: "seo-ai-battle",
        title: "Dental SEO vs AI Chatbots: Which Brings More New Patients?",
        excerpt: "Compare dental SEO vs AI chatbots for new patient acquisition. Real cost-per-patient data, conversion rates, timeline to ROI. Why you need both: 85% higher ROI combined.",
        date: "Jan 18, 2026",
        category: "Strategy",
        readTime: "15 min read",
        image: "/blog/seo-vs-ai.svg",
    },
    {
        slug: "dental-practice-competition",
        title: "How Dental Practices Lose Patients to Competitors (2026)",
        excerpt: "Why 42% of patients switch to competitors — and what actually works to retain them. In high-competition markets, patient loss happens before first contact. Data-driven retention strategies.",
        date: "Jan 22, 2026",
        category: "Patient Retention",
        readTime: "14 min read",
        image: "/blog/dental-competition.svg",
    },
    {
        slug: "front-desk-turnover-cost",
        title: "Dental Front Desk Turnover: Real Cost Is $28K Per Exit",
        excerpt: "Front desk turnover costs dental practices $28,000+ per departure. Hidden costs: recruiting, training, missed calls, patient experience decline. Retention strategies that work.",
        date: "Jan 25, 2026",
        category: "Operations",
        readTime: "13 min read",
        image: "/blog/turnover-cost.svg",
    },
    {
        slug: "patient-retention-markets",
        title: "Dental Patient Retention: Why 40% Leave & How to Fix It",
        excerpt: "40% of new patients don't return. Only 58% complete 6-month recall. Retention breakdown by segment, critical windows where patients drop, and proven strategies that push rates to 85%+.",
        date: "Jan 28, 2026",
        category: "Patient Retention",
        readTime: "14 min read",
        image: "/blog/patient-retention.svg",
    },
    {
        slug: "hidden-growth-loop",
        title: "Hidden Growth Loop Dental Practices Miss: $30K Monthly",
        excerpt: "Self-reinforcing growth loop: excellent experience → reviews → SEO → organic patients → more experiences. Practices with active loops generate $30K more monthly. 6-stage activation guide.",
        date: "Jan 31, 2026",
        category: "Growth Strategy",
        readTime: "15 min read",
        image: "/blog/growth-loop.svg",
    },
];





export function getPost(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}
