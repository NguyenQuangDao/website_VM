"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { RiArrowRightLine, RiCalendarLine, RiSearchLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";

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
      <BorderGlow className="mb-8 grid gap-4 rounded-[24px] border border-white/5 bg-white/[0.01] p-4 shadow-card lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="relative block">
          <RiSearchLine aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input
            className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.02] pl-11 pr-4 text-body-md font-light text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold"
            placeholder="Search articles"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              className={`rounded-full px-4 py-2 text-micro-cap font-normal uppercase tracking-[0.1em] transition-colors ${
                activeCategory === category 
                  ? "bg-gold text-black" 
                  : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </BorderGlow>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <BorderGlow className="h-full border border-white/5 bg-white/[0.01] rounded-[24px] shadow-card hover:border-gold/20 transition-all duration-300" key={post.id}>
            <div className="group overflow-hidden rounded-[24px] flex flex-col h-full justify-between">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={post.coverImage} alt={post.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                  {post.category}
                </span>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-micro font-light text-white/80">
                  <RiCalendarLine aria-hidden size={14} />
                  {post.publishedAt}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-heading-md font-normal leading-snug text-white transition-colors group-hover:text-gold">{post.title}</h3>
                  <p className="mt-3 text-body-md font-light leading-relaxed text-white/50 line-clamp-3">{post.excerpt}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all group-hover:gap-3">
                  Learn more
                  <RiArrowRightLine aria-hidden size={16} />
                </span>
              </div>
            </div>
          </BorderGlow>
        ))}
      </div>
    </div>
  );
}
