"use client";

import InfiniteMarquee from "@/components/shared/InfiniteMarquee";

type LogoLoopProps = {
  logos: string[];
  variant?: "light" | "dark";
};

export default function LogoLoop({ logos }: LogoLoopProps) {
  return (
    <InfiniteMarquee
      speed={28}
      className="rounded-[20px] border border-white/5 bg-white/[0.01] py-5 backdrop-blur-md"
    >
      {logos.map((logo) => (
        <span
          className="mx-8 cursor-default select-none font-heading text-heading-sm font-light uppercase tracking-[0.1em] text-white/40 hover:text-gold transition-colors duration-300"
          key={logo}
        >
          {logo}
        </span>
      ))}
    </InfiniteMarquee>
  );
}
