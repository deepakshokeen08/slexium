import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://slexium.com";

    // Static routes with granular priorities
    const routes = [
        { route: "", priority: 1.0, changeFreq: "weekly" as const },
        { route: "/pricing", priority: 0.9, changeFreq: "weekly" as const },
        { route: "/blog", priority: 0.8, changeFreq: "weekly" as const },
        { route: "/privacy-policy", priority: 0.3, changeFreq: "monthly" as const },
        { route: "/terms-of-service", priority: 0.3, changeFreq: "monthly" as const },
    ].map(({ route, priority, changeFreq }) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: changeFreq,
        priority: priority,
    }));

    // Dynamic blog routes
    const posts = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    return [...routes, ...posts];
}
