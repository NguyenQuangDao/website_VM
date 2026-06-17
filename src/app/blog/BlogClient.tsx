"use client";

import PageHero from "@/components/shared/PageHero";
import BlogExplorer from "@/components/shared/BlogExplorer";
import { useTranslation } from "react-i18next";

interface BlogClientProps {
  initialPosts: any[];
}

export default function BlogClient({ initialPosts }: BlogClientProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  // Map API posts to local BlogPost structure
  const mappedPosts = initialPosts.map((post: any) => {
    // Extract title, checking translation fallback (API values usually title/excerpt)
    const title = post.title || "";
    const excerpt = post.excerpt || "";

    // Parse category format (e.g. "investor" -> "Investor", "technical-analysis" -> "Technical Analysis")
    const rawCategory = post.category || "news";
    let categoryDisplay = "News";
    if (rawCategory.toLowerCase() === "investor") {
      categoryDisplay = "Investor";
    } else if (
      rawCategory.toLowerCase() === "technical-analysis" ||
      rawCategory.toLowerCase() === "technical_analysis"
    ) {
      categoryDisplay = "Technical Analysis";
    } else if (rawCategory.toLowerCase() === "knowledge") {
      categoryDisplay = "Knowledge";
    } else if (rawCategory.toLowerCase() === "vietnam") {
      categoryDisplay = "Vietnam";
    } else if (rawCategory.toLowerCase() === "news") {
      categoryDisplay = "News";
    } else if (rawCategory.toLowerCase() === "worldwide") {
      categoryDisplay = "Worldwide";
    } else {
      categoryDisplay = rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1);
    }

    // Convert publishedAt timestamp (ms) to a readable date string
    let publishedAtStr = "";
    if (post.publishedAt) {
      const date = new Date(post.publishedAt);
      publishedAtStr = date.toLocaleDateString(currentLang === "vi" ? "vi-VN" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } else {
      publishedAtStr = "Recent";
    }

    // Split tags string to list if present
    const tagsArray = post.tags
      ? post.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
      : [];

    return {
      id: String(post.id),
      title,
      slug: post.slug || `post-${post.id}`,
      excerpt,
      coverImage: post.featuredImage || "/images/media/image15.png",
      category: categoryDisplay,
      tags: tagsArray,
      author: "VINMOC Group",
      publishedAt: publishedAtStr,
      status: post.status || "published"
    };
  });

  return (
    <>
      <PageHero
        title={t("blog.hero_title", "Financial News Hub")}
        description={t("blog.hero_desc", "Critical updates. Market reactions. No noise - just what investors need to know.")}
        primaryLabel={t("blog.hero_btn_contact", "Contact Us")}
        primaryHref="/contact"
        secondaryLabel={t("blog.hero_btn_services", "Our Services")}
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
        stat={{ value: String(mappedPosts.length), label: t("blog.hero_stat", "Articles") }}
        vantaBackground="waves"
      />

      {/* Main Listing & Filters Explorer */}
      <section className="bg-black py-12 lg:py-16 text-white relative z-10 border-t border-white/5">
        <div className="section-shell">
          <BlogExplorer posts={mappedPosts} />
        </div>
      </section>
    </>
  );
}
