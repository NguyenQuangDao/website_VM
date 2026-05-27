"use client";

import React from "react";

interface InfiniteMarqueeProps {
  direction?: "left" | "right";
  speed?: number; // Duration in seconds
  className?: string;
  children: React.ReactNode;
}

export default function InfiniteMarquee({
  direction = "left",
  speed = 30,
  className = "",
  children,
}: InfiniteMarqueeProps) {
  return (
    <div className={`overflow-hidden flex w-full relative select-none ${className}`}>
      {/* Scroll container */}
      <div 
        className="flex min-w-full shrink-0 items-center justify-around gap-12 animate-marquee-loop"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {children}
      </div>

      {/* Duplicate for seamless looping */}
      <div 
        aria-hidden="true"
        className="flex min-w-full shrink-0 items-center justify-around gap-12 animate-marquee-loop"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {children}
      </div>

      {/* Add custom CSS styles for the keyframes inline or in index.css */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee-loop {
          animation-name: marquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
}
