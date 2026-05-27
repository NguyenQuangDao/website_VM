"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { RiArrowRightLine, RiCalendarLine, RiSearchLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";

type BlogExplorerProps = {
  posts: BlogPost[];
};

const categories = ["All", "News", "Events", "Community", "Education"] as const;

export default function BlogExplorer({ posts }: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [activeCategory, posts, query]);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-[24px] border border-black/[0.06] bg-white p-4 shadow-card lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="relative block">
          <RiSearchLine aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={18} />
          <input
            className="h-12 w-full rounded-[16px] border border-black/[0.06] bg-[#f8f9fb] pl-11 pr-4 text-sm font-semibold text-ink-heading outline-none transition-colors placeholder:text-ink-muted focus:border-gold/50"
            placeholder="Search articles"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.08em] transition-colors ${
                activeCategory === category ? "bg-gold text-navy" : "bg-navy/5 text-ink-muted hover:bg-navy/10 hover:text-navy"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <article className="group overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover" key={post.id}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={post.coverImage} alt={post.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/58 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-navy">
                {post.category}
              </span>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold text-white/80">
                <RiCalendarLine aria-hidden size={14} />
                {post.publishedAt}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-bold leading-snug text-ink-heading transition-colors group-hover:text-gold-dark">{post.title}</h3>
              <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-ink-body">{post.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-dark transition-all group-hover:gap-3">
                Learn more
                <RiArrowRightLine aria-hidden size={16} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
