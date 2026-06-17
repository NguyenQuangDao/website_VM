import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { RiArrowLeftLine, RiCalendarLine, RiUserLine } from "react-icons/ri";
import PageHero from "@/components/shared/PageHero";
import GlobalCTA from "@/components/GlobalCTA";
import { SITE_URL } from "@/lib/site-data";

type Props = {
  params: Promise<{ slug: string }>;
};

import { NewsService } from "@/services/newsService";

// Fetch list of news from API to map static slugs
async function getNewsList() {
  return NewsService.getNews({ status: "published", size: 100 });
}

export async function generateStaticParams() {
  const posts = await getNewsList();
  return posts.map((post: any) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getNewsList();
  const post = posts.find((p: any) => p.slug === slug);
  if (!post) return { title: "Article Not Found | VINMOC Group" };

  let seoTitle = post.title;
  let seoDesc = post.excerpt;

  if (post.seoData) {
    try {
      const parsed = JSON.parse(post.seoData);
      if (parsed.title) seoTitle = parsed.title;
      if (parsed.description) seoDesc = parsed.description;
    } catch (e) {
      console.error("Error parsing seoData:", e);
    }
  }

  return {
    title: `${seoTitle} | VINMOC Group`,
    description: seoDesc,
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      type: "article",
      url: `${SITE_URL}/blog/${slug}`,
      images: [
        {
          url: post.featuredImage || "/images/media/image15.png",
          width: 1200,
          height: 630,
          alt: seoTitle,
        }
      ],
      siteName: "VINMOC Group",
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDesc,
      images: [post.featuredImage || "/images/media/image15.png"],
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getNewsList();
  const post = posts.find((p: any) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Map category for display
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

  // Format published date
  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Gần đây";

  // Parse tags
  const tagsList = post.tags
    ? post.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
    : [];

  // Parse SEO Data for JSON-LD description
  let seoDesc = post.excerpt;
  if (post.seoData) {
    try {
      const parsed = JSON.parse(post.seoData);
      if (parsed.description) seoDesc = parsed.description;
    } catch (e) {}
  }

  // JSON-LD Structured Data Schema.org
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": seoDesc || post.excerpt,
    "image": post.featuredImage || "/images/media/image15.png",
    "datePublished": post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
    "dateModified": post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
    "author": {
      "@type": "Organization",
      "name": "VINMOC Group"
    },
    "publisher": {
      "@type": "Organization",
      "name": "VINMOC Group",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/images/logo/new-logo.svg`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`
    }
  };

  const articleContent = post.contentVi || post.content || "";

  return (
    <>
      {/* Schema.org Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title={post.title}
        description={post.excerpt}
        primaryLabel="Quay lại Tin tức"
        primaryHref="/blog"
        image={post.featuredImage || "/images/media/image15.png"}
        stat={{
          value: categoryDisplay,
          label: `Đăng ngày: ${publishedDate}`
        }}
        vantaBackground="clouds2"
      />

      <article className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell max-w-3xl mx-auto">
          {/* Back button */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-button-sm text-[#B0F127] hover:underline mb-8">
            <RiArrowLeftLine size={16} />
            Quay lại Tin tức
          </Link>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-6 mb-8 text-white/50 text-body-md font-light">
            <div className="flex items-center gap-2">
              <RiCalendarLine size={16} className="text-gold" />
              <span>{publishedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <RiUserLine size={16} className="text-gold" />
              <span>By VINMOC Group</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-gold/10 border border-gold/20 px-3 py-1 text-micro-cap font-normal uppercase tracking-wider text-gold">
                {categoryDisplay}
              </span>
            </div>
          </div>

          {/* Article Body */}
          <div 
            className="prose prose-invert prose-gold max-w-none text-body-lg font-light leading-relaxed text-white/70 space-y-6"
            dangerouslySetInnerHTML={{ __html: articleContent }}
          />

          {/* Render tags */}
          {tagsList.length > 0 && (
            <div className="pt-8 border-t border-white/5 flex flex-wrap gap-2 mt-8">
              {tagsList.map((tag: string) => (
                <span key={tag} className="text-micro font-light text-white/40 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      <GlobalCTA />
    </>
  );
}
