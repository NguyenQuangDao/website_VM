"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiCalendarLine, RiSearchLine, RiArrowRightLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { useTranslation } from "react-i18next";

type BlogExplorerProps = {
  posts: BlogPost[];
};

export default function BlogExplorer({ posts }: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const { t } = useTranslation();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });
  }, [posts, query]);

  // Split posts into featured/outstanding (top 4) and others
  const outstandingPosts = useMemo(() => filteredPosts.slice(0, 4), [filteredPosts]);
  const otherPosts = useMemo(() => filteredPosts.slice(4), [filteredPosts]);

  return (
    <div>
      {/* Search & Category Tabs */}
      <BorderGlow className="mb-12 grid gap-6 rounded-[28px] border border-white/5 bg-white/[0.01] p-6 shadow-card lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="relative block">
          <RiSearchLine
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            size={18}
          />
          <input
            className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.02] pl-11 pr-4 text-body-md font-light text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold"
            placeholder={t("blog.search_placeholder", "Tìm kiếm bài viết...")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </BorderGlow>

      {/* Empty State */}
      {filteredPosts.length === 0 ? (
        <div className="flex h-60 w-full items-center justify-center rounded-[28px] border border-dashed border-white/10 bg-white/[0.01]">
          <p className="text-body-md font-light text-white/40">
            {t("blog.no_posts", "Không tìm thấy tin tức phù hợp với điều kiện tìm kiếm.")}
          </p>
        </div>
      ) : (
        <>
          {/* Outstanding Posts Section (2-Column Grid of Horizontal Cards) */}
          {outstandingPosts.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {outstandingPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-[24px] border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-300 hover:border-gold/20 p-5 shadow-card hover:shadow-card-lg"
                >
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* Cover Image */}
                    <div className="relative aspect-[16/10] md:aspect-square w-full md:w-[160px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="160px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Meta & Summary */}
                    <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
                      <div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className="text-micro-cap font-normal tracking-wider text-gold uppercase bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/10">
                            {post.category}
                          </span>
                          <span className="text-micro font-light text-white/40 flex items-center gap-1">
                            <RiCalendarLine size={12} />
                            {post.publishedAt}
                          </span>
                        </div>
                        <h4 className="text-heading-md font-normal leading-snug text-white transition-colors group-hover:text-gold line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="mt-2 text-body-md font-light leading-relaxed text-white/50 line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Read More button */}
                      <div className="mt-4 flex items-center gap-1 text-button-sm text-[#B0F127] font-normal group-hover:underline">
                        <span>{t("blog.read_more", "Read more")}</span>
                        <RiArrowRightLine
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Remaining Articles Section */}
          {otherPosts.length > 0 && (
            <div className="border-t border-white/5 pt-12">
              <h3 className="text-display-md font-normal text-white pl-2 mb-8">
                {t("blog.other_articles", "Other articles")}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherPosts.map((post) => (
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
                      <span className="absolute left-4 top-4 rounded-full bg-gold/90 backdrop-blur-md px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                        {post.category}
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
                      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-button-sm text-[#B0F127] group-hover:underline transition-colors duration-300">
                        <span>{t("blog.read_more", "Read more")}</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
