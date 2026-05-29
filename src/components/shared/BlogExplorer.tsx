"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiCalendarLine, RiSearchLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { useTranslation } from "react-i18next";

type BlogExplorerProps = {
  posts: BlogPost[];
};

const categories = ["All", "News", "Events", "Community", "Education"] as const;

export default function BlogExplorer({ posts }: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const { t } = useTranslation();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [activeCategory, posts, query]);

  return (
    <div>
      <BorderGlow className="mb-8 grid gap-4 rounded-[24px] border border-white/5 bg-white/[0.01] p-4 shadow-card lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="relative block mb-4">
          <RiSearchLine aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input
            className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.02] pl-11 pr-4 text-body-md font-light text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold"
            placeholder={t("blog.search_placeholder")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              className={`rounded-full px-4 py-2.5 text-micro-cap font-normal uppercase tracking-[0.1em] transition-colors ${activeCategory === category
                ? "bg-gold text-black"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {t(`blog.${category.toLowerCase()}`, category)}
            </button>
          ))}
        </div>
      </BorderGlow>

      {filteredPosts.length === 0 ? (
        <div className="flex h-60 w-full items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/[0.01]">
          <p className="text-body-md font-light text-white/40">
            {t("blog.no_posts", "No articles found matching search criteria.")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/5 bg-white/[0.01] transition-all duration-300 hover:border-gold/20 hover:-translate-y-1 hover:shadow-card-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                  {t(`blog.${post.category.toLowerCase()}`, post.category)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-micro font-light text-white/40 mb-3">
                  <RiCalendarLine aria-hidden size={12} className="text-gold" />
                  {post.publishedAt}
                </div>
                <h3 className="text-heading-md font-normal leading-snug text-white transition-colors group-hover:text-gold line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-3 text-body-md font-light leading-relaxed text-white/50 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-button-sm text-gold/80 group-hover:text-gold transition-colors duration-300">
                  <span>{t("blog.read_more", "Đọc tiếp")}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

