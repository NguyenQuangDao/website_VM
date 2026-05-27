"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import BorderGlow from "@/components/react-bits/BorderGlow";

export type MagicBentoItem = {
  title: string;
  subtitle?: string;
  description: string;
  href?: string;
  image?: string;
  icon?: ReactNode;
  accent?: string;
  meta?: string;
};

type MagicBentoProps = {
  items: MagicBentoItem[];
  variant?: "light" | "dark";
  className?: string;
};

export default function MagicBento({ items, variant = "light", className = "" }: MagicBentoProps) {
  const isDark = variant === "dark";

  return (
    <motion.div
      className={`grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8%" }}
      variants={{ visible: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
    >
      {items.map((item, index) => {
        const content = (
          <BorderGlow
            className={`h-full border ${
              isDark
                ? "border-white/10 bg-white/[0.055] text-white shadow-[0_18px_60px_rgba(0,0,0,0.24)]"
                : "border-black/[0.06] bg-white text-ink-heading shadow-card"
            }`}
          >
            <div className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[24px] p-6">
              {item.image ? (
                <div className="absolute inset-0 opacity-[0.18] transition-opacity duration-500 group-hover:opacity-[0.28]">
                  <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  <div className={`absolute inset-0 ${isDark ? "bg-navy-deep/75" : "bg-white/35"}`} />
                </div>
              ) : null}

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isDark ? "border-white/10 bg-white/10" : "border-black/5 bg-gold/10"
                    }`}
                    style={{ color: item.accent ?? "currentColor" }}
                  >
                    {item.icon ?? <span className="font-heading text-lg font-black">{item.title.slice(0, 1)}</span>}
                  </div>
                  <span className={`font-mono text-xs font-bold ${isDark ? "text-white/35" : "text-ink-muted/70"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-8">
                  {item.meta ? (
                    <p className={`text-xs font-bold uppercase tracking-[0.12em] ${isDark ? "text-gold" : "text-gold-dark"}`}>
                      {item.meta}
                    </p>
                  ) : null}
                  <h3 className={`mt-2 font-heading text-2xl font-bold leading-tight ${isDark ? "text-white" : "text-ink-heading"}`}>
                    {item.title}
                  </h3>
                  {item.subtitle ? (
                    <p className={`mt-2 text-sm font-semibold ${isDark ? "text-white/50" : "text-ink-muted"}`}>{item.subtitle}</p>
                  ) : null}
                  <p className={`mt-4 text-[15px] leading-7 ${isDark ? "text-white/62" : "text-ink-body"}`}>{item.description}</p>
                </div>

                <div className="mt-auto pt-8">
                  <span
                    className={`inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3 ${
                      isDark ? "text-gold" : "text-gold-dark"
                    }`}
                  >
                    Learn more
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </div>
            </div>
          </BorderGlow>
        );

        return (
          <motion.div
            key={item.title}
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
            }}
          >
            {item.href ? (
              <Link aria-label={item.title} className="block h-full" href={item.href}>
                {content}
              </Link>
            ) : (
              content
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
