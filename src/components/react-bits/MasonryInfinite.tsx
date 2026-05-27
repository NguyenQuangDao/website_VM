"use client";

import React from "react";
import Image from "next/image";

interface MasonryInfiniteProps {
  images: { image: string; text: string }[];
  speed?: number; // duration of animation loop in seconds
  className?: string;
}

export default function MasonryInfinite({
  images,
  speed = 40,
  className = ""
}: MasonryInfiniteProps) {
  // Distribute images into 3 columns
  const col1 = images.filter((_, idx) => idx % 3 === 0);
  const col2 = images.filter((_, idx) => idx % 3 === 1);
  const col3 = images.filter((_, idx) => idx % 3 === 2);

  const columns = [
    { items: col1, direction: "down", duration: speed },
    { items: col2, direction: "up", duration: speed * 0.9 },
    { items: col3, direction: "down", duration: speed * 1.1 }
  ];

  return (
    <div className={`relative h-[600px] w-full overflow-hidden bg-black/40 rounded-[24px] border border-white/5 p-4 ${className}`}>
      {/* Dynamic gradient covers at top and bottom for smooth blending */}
      <div className="absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="grid h-full grid-cols-2 gap-4 md:grid-cols-3 select-none">
        {columns.map((col, colIdx) => {
          // Skip third column on small screens (grid-cols-2 to grid-cols-3)
          const colClass = colIdx === 2 ? "hidden md:flex" : "flex";

          return (
            <div
              key={colIdx}
              className={`${colClass} relative flex-col gap-4 overflow-hidden h-full`}
            >
              {/* Outer track */}
              <div
                className={`flex flex-col gap-4 shrink-0`}
                style={{
                  animationName: col.direction === "up" ? "masonry-scroll-up" : "masonry-scroll-down",
                  animationDuration: `${col.duration}s`,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                }}
              >
                {/* First list of items */}
                {col.items.map((item, itemIdx) => (
                  <div
                    key={`col-${colIdx}-item-${itemIdx}`}
                    className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.01] transition-all duration-300 hover:border-gold/30 hover:scale-[1.01]"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-white/5">
                      <Image
                        src={item.image}
                        alt={item.text}
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-micro font-light text-white">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Duplicate list for seamless loop */}
                {col.items.map((item, itemIdx) => (
                  <div
                    key={`col-${colIdx}-item-dup-${itemIdx}`}
                    className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.01] transition-all duration-300 hover:border-gold/30 hover:scale-[1.01]"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-white/5">
                      <Image
                        src={item.image}
                        alt={item.text}
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-micro font-light text-white">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <style jsx global>{`
        @keyframes masonry-scroll-up {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        @keyframes masonry-scroll-down {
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
