"use client";

import InfiniteMarquee from "@/components/shared/InfiniteMarquee";

type LogoLoopProps = {
  logos: string[];
  variant?: "light" | "dark";
};

export default function LogoLoop({ logos, variant = "light" }: LogoLoopProps) {
  const isDark = variant === "dark";

  return (
    <InfiniteMarquee
      speed={28}
      className={`rounded-[20px] border py-5 ${
        isDark ? "border-white/10 bg-white/[0.045]" : "border-black/[0.06] bg-white/75"
      }`}
    >
      {logos.map((logo) => (
        <span
          className={`mx-8 cursor-default select-none font-heading text-lg font-black uppercase tracking-[0.08em] transition-colors ${
            isDark ? "text-white/36 hover:text-gold" : "text-navy/35 hover:text-gold-dark"
          }`}
          key={logo}
        >
          {logo}
        </span>
      ))}
    </InfiniteMarquee>
  );
}
