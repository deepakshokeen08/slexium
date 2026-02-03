import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog-posts";
import MissedCallsPost from "@/components/blog/posts/MissedCallsPost";
import AIAgentsPost from "@/components/blog/posts/AIAgentsPost";
import ReactivationPost from "@/components/blog/posts/ReactivationPost";
import GoogleReviewsPost from "@/components/blog/posts/GoogleReviewsPost";
import SEOBattlePost from "@/components/blog/posts/SEOBattlePost";
import HighCompetitionPost from "@/components/blog/posts/HighCompetitionPost";
import TurnoverCostPost from "@/components/blog/posts/TurnoverCostPost";
import RetentionBreakdownPost from "@/components/blog/posts/RetentionBreakdownPost";
import HiddenLoopPost from "@/components/blog/posts/HiddenLoopPost";

// Map slugs to components
const postComponents: Record<string, React.ComponentType> = {
    "missed-calls-cost": MissedCallsPost,
    "ai-vs-receptionist": AIAgentsPost,
    "patient-reactivation": ReactivationPost,
    "google-reviews-system": GoogleReviewsPost,
    "seo-ai-battle": SEOBattlePost,
    "dental-practice-competition": HighCompetitionPost,
    "high-competition-patient-loss": HighCompetitionPost,
    "front-desk-turnover-cost": TurnoverCostPost,
    "patient-retention-markets": RetentionBreakdownPost,
    "hidden-growth-loop": HiddenLoopPost,
};

// Generate static params for all posts
export function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

// Generate metadata for each post
export async function generateMetadata(
    // The type for `params` in Next.js 15+ must be a Promise
    props: {
        params: Promise<{ slug: string }>;
    }
) {
    const params = await props.params;
    const post = blogPosts.find((p) => p.slug === params.slug);

    if (!post) {
        return {
            title: "Post Not Found | Slexium",
        };
    }

    // SEO-optimized metadata for specific posts
    const seoMetadata: Record<string, { title: string; description: string; keywords: string[] }> = {
        "missed-calls-cost": {
            title: "How Missed Calls Cost Dental Practices $150K+ Yearly (2026 Data)",
            description: "Discover how dental practices lose $150K annually from missed calls. Industry data shows 35% of calls go unanswered. Learn the real cost + solutions. Read now.",
            keywords: ['dental practice missed calls', 'dental office phone management', 'patient call abandonment', 'dental revenue loss', 'practice phone system', 'missed call tracking', 'dental call automation']
        },
        "ai-vs-receptionist": {
            title: "AI Dental Receptionist vs Human: Honest Comparison (2026 Data)",
            description: "Honest comparison of AI vs human dental receptionists. Real performance data on call handling, scheduling, insurance tasks. What works, what fails, what's overrated.",
            keywords: ['AI dental receptionist', 'dental front desk automation', 'AI vs human receptionist', 'dental practice AI', 'automated scheduling dental', 'dental call handling AI', 'receptionist replacement cost']
        },
        "patient-reactivation": {
            title: "Dental Patient Reactivation: Recover $180K+ in Dormant Revenue (2026)",
            description: "How to reactivate dormant dental patients and recover $180K+ yearly. Industry data on conversion rates, timing, automation. 48% multi-touch conversion proven.",
            keywords: ['dental patient reactivation', 'patient recall system', 'dormant patient recovery', 'dental practice revenue', 'patient retention strategies', 'dental recall automation', 'inactive patient campaigns']
        },
        "google-reviews-system": {
            title: "Google Reviews for Dentists: Generate 50+ Reviews Annually (2026)",
            description: "How to generate 50+ Google reviews yearly with automated systems. Timing, messaging, compliance, and proven conversion rates (60% SMS, 12% email). Top-3 local ranking strategy.",
            keywords: ['Google reviews dental', 'dental practice reviews automation', 'local SEO reviews', 'Google Maps dental ranking', 'dental review system', 'online reputation management dental', 'patient review requests']
        },
        "seo-ai-battle": {
            title: "Dental SEO vs AI Chatbots: Which Brings More New Patients? (2026)",
            description: "Compare dental SEO vs AI chatbots for new patient acquisition. Cost per patient, conversion rates, timeline to ROI. Why combining both creates 85% higher ROI.",
            keywords: ['dental SEO vs AI chatbots', 'dental patient acquisition', 'AI chatbot dental practice', 'local SEO dental', 'new patient marketing dental', 'dental practice visibility', 'dental marketing strategy']
        },
        "dental-practice-competition": {
            title: "How Dental Practices Lose Patients to Competitors (2026)",
            description: "Why 42% of patients switch dental practices. Competitive market data, missed call pipeline, and data-driven retention strategies. Stop losing patients before first contact.",
            keywords: ['dental patient loss', 'dental practice competition', 'patient retention strategies', 'dental patient churn', 'patient switching behavior', 'competitive dental market', 'dental patient acquisition']
        },
        "front-desk-turnover-cost": {
            title: "Dental Front Desk Turnover: Real Cost Is $28K Per Exit (2026)",
            description: "Front desk turnover costs dental practices $28,000+ per departure. Hidden costs breakdown: recruiting, training, missed calls, patient experience decline. Retention strategies.",
            keywords: ['dental front desk turnover', 'front desk retention dental', 'dental staff turnover cost', 'dental receptionist turnover', 'dental practice staffing', 'employee retention dental']
        },
        "patient-retention-markets": {
            title: "Dental Patient Retention: Why 40% Leave & How to Fix It (2026)",
            description: "40% of dental patients don't return after first visit. Retention breakdown by demographics, appointment types, treatment phases. Proven strategies push retention from 60% to 85%+.",
            keywords: ['dental patient retention rate', 'patient retention strategies dental', 'dental recall system', 'dental patient churn', 'patient lifetime value dental', 'dental reactivation campaign']
        },
        "hidden-growth-loop": {
            title: "Hidden Growth Loop Dental Practices Miss: $30K Monthly (2026)",
            description: "Self-reinforcing growth loop: excellent experience → Google reviews → local SEO → organic patients → more experiences. How to activate all 6 stages. AI-accelerated loops grow 2.3x faster.",
            keywords: ['dental practice growth loop', 'dental growth strategy', 'self-reinforcing growth system', 'dental SEO strategy', 'organic patient acquisition dental', 'dental practice systems']
        }
    };

    const seo = seoMetadata[params.slug] || {
        title: post.title,
        description: post.excerpt.substring(0, 160),
        keywords: ['dental AI', 'practice automation', 'dental technology']
    };

    return {
        title: `${seo.title} | Slexium Blog`,
        description: seo.description,
        keywords: seo.keywords,
        openGraph: {
            title: seo.title,
            description: seo.description,
            type: "article",
            publishedTime: post.date,
            authors: ['Deepak Shokeen'],
        },
        twitter: {
            card: 'summary_large_image',
            title: seo.title,
            description: seo.description,
        },
        alternates: {
            canonical: `https://slexium.com/blog/${post.slug}`
        }
    };
}

// Main Page Component
export default async function BlogPostPage(
    props: {
        params: Promise<{ slug: string }>;
    }
) {
    const params = await props.params;
    const post = blogPosts.find((p) => p.slug === params.slug);

    if (!post) {
        notFound();
    }

    const PostComponent = postComponents[params.slug];

    if (!PostComponent) {
        notFound();
    }

    const author = {
        name: "Deepak Shokeen",
        title: "Founder, Slexium",
        credentials: "Dental revenue systems & AI automation specialist",
        bio: "Deepak helps dental practices recover lost revenue with AI-driven patient communication, scheduling, and reactivation systems.",
        updated: post.date,
        linkedin: "https://www.linkedin.com/in/deepak-shokeen-5b0713293",
    };

    // Article Schema for SEO
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt,
        "image": "https://slexium.com/og-image.jpg",
        "datePublished": post.date,
        "dateModified": post.date,
        "author": {
            "@type": "Person",
            "name": "Deepak Shokeen",
            "url": "https://slexium.com"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Slexium",
            "logo": {
                "@type": "ImageObject",
                "url": "https://slexium.com/icon-512.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://slexium.com/blog/${post.slug}`
        }
    };

    // Breadcrumb Schema
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://slexium.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://slexium.com/blog"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://slexium.com/blog/${post.slug}`
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <PostComponent />
            <section className="max-w-4xl mx-auto px-6 pb-24 text-white">
                <div className="mt-12 border-t border-white/10 pt-8">
                    <h2 className="text-xl font-bold text-white mb-4">About the Author</h2>
                    <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <p className="text-base font-semibold text-white">{author.name}</p>
                                <p className="text-sm text-gray-400">{author.title}</p>
                                <p className="text-xs text-gray-500 mt-1">{author.credentials}</p>
                                <a
                                    href={author.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 inline-flex items-center text-xs font-semibold text-[#FCA311] hover:text-[#ffb02e] transition-colors"
                                >
                                    LinkedIn Profile
                                </a>
                            </div>
                            <div className="text-xs text-gray-500">
                                Last updated: <span className="text-gray-300">{author.updated}</span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                            {author.bio}
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
