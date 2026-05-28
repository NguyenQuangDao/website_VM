"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { RiArrowRightLine, RiCalendarLine, RiSearchLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";
import BlogMasonryInfinite from "@/components/react-bits/BlogMasonryInfinite";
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

      <BlogMasonryInfinite posts={filteredPosts} speed={35} />
    </div>
  );
}

