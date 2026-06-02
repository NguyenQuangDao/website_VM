"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { RiCalendarLine, RiCloseLine } from "react-icons/ri";
import type { BlogPost } from "@/lib/site-data";
import { useTranslation } from "react-i18next";

interface BlogMasonryInfiniteProps {
  posts: BlogPost[];
  speed?: number; // duration of animation loop in seconds
  className?: string;
}

// Repeat items if there are too few to create a seamless infinite marquee
const getLoopItems = (items: BlogPost[], minLength: number = 6) => {
  if (items.length === 0) return [];
  let result = [...items];
  while (result.length < minLength) {
    result = [...result, ...items];
  }
  return result;
};

export default function BlogMasonryInfinite({
  posts,
  speed = 40,
  className = ""
}: BlogMasonryInfiniteProps) {
  const { t } = useTranslation();
  const [activeImage, setActiveImage] = React.useState<{ src: string; title: string } | null>(null);

  // If there are no posts, render an empty state
  if (posts.length === 0) {
    return (
      <div className="flex h-60 w-full items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/[0.01]">
        <p className="text-body-md font-light text-white/40">{t("blog.no_posts", "No articles found matching search criteria.")}</p>
      </div>
    );
  }

  // Distribute items into 4 columns
  const col1 = posts.filter((_, idx) => idx % 4 === 0);
  const col2 = posts.filter((_, idx) => idx % 4 === 1);
  const col3 = posts.filter((_, idx) => idx % 4 === 2);
  const col4 = posts.filter((_, idx) => idx % 4 === 3);

  const columns = [
    { items: getLoopItems(col1), direction: "down", duration: speed },
    { items: getLoopItems(col2), direction: "up", duration: speed * 0.9 },
    { items: getLoopItems(col3), direction: "down", duration: speed * 1.1 },
    { items: getLoopItems(col4), direction: "up", duration: speed * 0.8 }
  ];

  return (
    <div className={`relative h-[850px] w-full overflow-hidden bg-black/40 rounded-[24px] border border-white/5 p-4 ${className}`}>
      {/* Dynamic gradient covers at top and bottom for smooth blending */}
      <div className="absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="grid h-full grid-cols-1 sm:grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 select-none">
        {columns.map((col, colIdx) => {
          // Hide columns on smaller screens to prevent cluttering
          let colClass = "flex";
          if (colIdx === 1) colClass = "hidden sm:flex"; // Show from sm up
          if (colIdx === 2) colClass = "hidden md:flex"; // Show from md up
          if (colIdx === 3) colClass = "hidden lg:flex"; // Show from lg up

          return (
            <div
              key={colIdx}
              className={`${colClass} relative flex-col gap-4 overflow-hidden h-full`}
            >
              {/* Outer track */}
              <div
                className="flex flex-col gap-4 shrink-0"
                style={{
                  animationName: col.direction === "up" ? "blog-scroll-up" : "blog-scroll-down",
                  animationDuration: `${col.duration}s`,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationPlayState: activeImage ? "paused" : "running",
                }}
              >
                {/* Scrollable list */}
                {col.items.map((post, itemIdx) => {
                  const isGalleryItem = !post.slug;
                  const CardWrapper = isGalleryItem ? ("div" as any) : Link;
                  const wrapperProps = isGalleryItem
                    ? {
                      onClick: () => setActiveImage({ src: post.coverImage, title: post.title }),
                    }
                    : { href: `/blog/${post.slug}` };

                  return (
                    <CardWrapper
                      key={`col-${colIdx}-post-${post.id}-${itemIdx}`}
                      {...wrapperProps}
                      className={`group relative block overflow-hidden rounded-[20px] border border-white/5 bg-white/[0.01] transition-all duration-300 hover:border-gold/30 hover:scale-[1.01] hover:shadow-lg ${isGalleryItem ? "cursor-zoom-in" : "cursor-pointer"
                        }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                        {!isGalleryItem && post.category && (
                          <span className="absolute left-4 top-4 rounded-full bg-gold px-2.5 py-0.5 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                            {t(`blog.${post.category.toLowerCase()}`, post.category)}
                          </span>
                        )}
                        {!isGalleryItem && post.publishedAt && (
                          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-micro font-light text-white/70">
                            <RiCalendarLine aria-hidden size={12} />
                            {post.publishedAt}
                          </div>
                        )}
                      </div>
                      {/* <div className="p-5">
                        <h4 className={`text-heading-sm font-normal leading-snug text-white transition-colors line-clamp-2 ${isGalleryItem ? "" : "group-hover:text-gold"}`}>
                          {post.title}
                        </h4>
                        {!isGalleryItem && post.excerpt && (
                          <p className="mt-2 text-body-md font-light leading-relaxed text-white/40 line-clamp-2">
                            {post.excerpt}
                          </p>
                        )}
                      </div> */}
                    </CardWrapper>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {activeImage && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-6"
          onClick={() => setActiveImage(null)}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 z-50 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200 cursor-pointer"
            onClick={() => setActiveImage(null)}
            aria-label="Close"
          >
            <RiCloseLine size={24} />
          </button>

          <div
            className="relative max-w-full max-h-[80%] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-[85vw] max-w-[900px] max-h-[70vh] overflow-hidden">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 900px, 85vw"
                priority
              />
            </div>
            {/* {activeImage.title && (
              <p className="mt-5 text-center text-body-md font-light text-white/80 px-6 max-w-2xl">
                {activeImage.title}
              </p>
            )} */}
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes blog-scroll-up {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        @keyframes blog-scroll-down {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

