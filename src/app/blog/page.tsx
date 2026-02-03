import Link from "next/link";
import { blogPosts } from "@/lib/blog-posts";
import { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Dental Practice Growth Insights & AI Strategies | Slexium Blog",
  description: "Expert insights on dental practice automation, patient reactivation strategies, and AI implementation. Proven tactics to grow revenue and reduce staff burnout.",
  alternates: {
    canonical: 'https://slexium.com/blog'
  },
  openGraph: {
    title: "Dental AI Insights & Practice Growth Strategies",
    description: "Latest strategies, trends, and technology for modern dental practice growth.",
    type: "website",
  }
};

export default function Blog() {
    return (
        <div className="min-h-screen bg-black pt-32 pb-24">
            <div className="container-premium">
                <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }]} />
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-black text-white mb-6">Slexium Intelligence</h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Latest strategies, trends, and technology for modern dental practice growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <Link href={`/blog/${post.slug}`} key={index} className="bg-gradient-to-br from-[#0a0a0a] to-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-[#FCA311]/40 transition-all duration-300 group cursor-pointer block">
                            {post.image && (
                                <div className="relative h-56 bg-[#0a0a0a] overflow-hidden border-b border-white/10">
                                    <img 
                                        src={post.image} 
                                        alt={post.title}
                                        width={1200}
                                        height={675}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-contain opacity-95 group-hover:opacity-100 transition-all duration-300"
                                        style={{ objectPosition: 'center' }}
                                    />
                                </div>
                            )}
                            <div className="p-8">
                                <div className="text-xs font-bold text-[#FCA311] uppercase tracking-wider mb-4">
                                    {post.category}
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FCA311] transition-colors">
                                    {post.title}
                                </h2>
                                <p className="text-gray-400 mb-6 leading-relaxed line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="text-sm text-gray-500 font-medium">
                                        {post.date}
                                    </div>
                                    <div className="text-xs text-gray-600 px-2 py-1 rounded bg-white/5">
                                        {post.readTime}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
