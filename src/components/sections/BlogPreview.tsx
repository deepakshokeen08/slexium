"use client";

import { Calendar, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import { blogPosts } from "@/lib/blog-posts";

export default function BlogPreview() {
    // Select specific "best" blogs by slug
    const selectedSlugs = [
        "missed-calls-cost",
        "ai-vs-receptionist",
        "hidden-growth-loop",
    ];

    const articles = blogPosts.filter((post) => selectedSlugs.includes(post.slug));

    // Fallback if slugs don't match (though they should based on file check)
    if (articles.length === 0) {
        articles.push(...blogPosts.slice(0, 3));
    }

    return (
        <section id="blog" className="py-12 lg:py-24 bg-black relative overflow-hidden w-full box-border">
            {/* Background Ambience */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[#FCA311]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full box-border">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 lg:mb-16 max-w-4xl mx-auto"
                >
                    <span className="text-[#FCA311] text-[10px] lg:text-xs font-bold uppercase tracking-widest mb-2 lg:mb-4 block">
                        Industry Insights
                    </span>
                    <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-5xl font-black text-white mb-3 lg:mb-6 tracking-tight">
                        Latest from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCA311] to-[#ffb02e]">Slexium Blog.</span>
                    </h2>
                    <p className="text-xs sm:text-sm lg:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Data-driven insights, case studies, and strategies for maximizing dental practice revenue with AI automation.
                    </p>
                </motion.div>

                {/* Articles Grid */}
                <div className="grid grid-cols-3 md:grid-cols-3 gap-2 lg:gap-8 max-w-7xl mx-auto mb-8 lg:mb-16">
                    {articles.map((article, index) => (
                        <Link
                            key={index}
                            href={`/blog/${article.slug}`}
                            className="group bg-[#0a0a0a] border border-white/10 rounded-lg lg:rounded-3xl overflow-hidden hover:border-[#FCA311]/50 transition-all flex flex-col h-full"
                        >
                            {/* Blog Image */}
                            {article.image && (
                                <div className="bg-[#0a0a0a] h-20 lg:h-56 flex items-center justify-center relative overflow-hidden border-b border-white/10">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-contain opacity-95 group-hover:opacity-100 transition-all duration-300"
                                    />
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-2 lg:p-8 flex-1 flex flex-col">
                                {/* Meta */}
                                <div className="flex items-center justify-between mb-1 lg:mb-4">
                                    <span className="text-[#FCA311] text-[6px] md:text-[10px] lg:text-[10px] font-bold uppercase tracking-wider bg-[#FCA311]/10 px-1 lg:px-2 py-0.5 lg:py-1 rounded-md">
                                        {article.category}
                                    </span>
                                    <div className="flex items-center space-x-1 lg:space-x-4 text-gray-500 text-[6px] md:text-xs lg:text-xs font-medium">
                                        <span className="flex items-center space-x-0.5 lg:space-x-1">
                                            <Clock size={8} className="md:w-3 md:h-3 lg:w-3 lg:h-3" />
                                            <span>{article.readTime}</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-[8px] md:text-base lg:text-xl font-bold text-white mb-1 lg:mb-4 group-hover:text-[#FCA311] transition-colors leading-tight">
                                    {article.title}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-gray-400 text-[6px] md:text-xs lg:text-sm leading-relaxed mb-2 lg:mb-6 flex-1 line-clamp-2 lg:line-clamp-none">
                                    {article.excerpt}
                                </p>

                                {/* Footer */}
                                <div className="flex items-center justify-between border-t border-white/10 pt-1 lg:pt-6 mt-auto">
                                    <div className="flex items-center space-x-0.5 lg:space-x-2 text-gray-500 text-[6px] md:text-xs lg:text-xs font-medium">
                                        <Calendar size={8} className="md:w-3 md:h-3 lg:w-3 lg:h-3" />
                                        <span className="hidden md:inline lg:inline">{article.date}</span>
                                    </div>
                                    <div className="flex items-center space-x-0.5 lg:space-x-1 text-[#FCA311] text-[6px] md:text-xs lg:text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                                        <span className="hidden md:inline lg:inline">Read More</span>
                                        <ArrowRight size={8} className="md:w-3 md:h-3 lg:w-3 lg:h-3" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <Link
                        href="/blog"
                        className="inline-flex items-center border border-white/20 text-white px-3 py-1.5 lg:px-8 lg:py-4 rounded-lg lg:rounded-xl font-bold text-[8px] lg:text-sm hover:border-[#FCA311] hover:text-[#FCA311] transition-all bg-white/5 hover:bg-white/10"
                    >
                        <span>View All Articles</span>
                        <ArrowRight className="ml-1 lg:ml-2" size={10} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
