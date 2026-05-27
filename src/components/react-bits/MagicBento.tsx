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

export default function MagicBento({ items, className = "" }: MagicBentoProps) {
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
            className="h-full border border-white/5 bg-white/[0.01] text-white hover:bg-white/[0.02] hover:border-gold/20 transition-all shadow-card"
          >
            <div className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-[24px] p-6 justify-between">
              {item.image ? (
                <div className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30">
                  <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-black/80" />
                </div>
              ) : null}

              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
                    style={{ color: item.accent ?? "currentColor" }}
                  >
                    {item.icon ?? <span className="font-heading text-body-lg font-light">{item.title.slice(0, 1)}</span>}
                  </div>
                  <span className="font-mono text-micro font-light text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  {item.meta ? (
                    <p className="text-micro font-light uppercase tracking-[0.12em] text-gold">
                      {item.meta}
                    </p>
                  ) : null}
                  <h3 className="mt-2 text-heading-md font-normal text-white leading-snug">
                    {item.title}
                  </h3>
                  {item.subtitle ? (
                    <p className="mt-2 text-body-md font-light text-white/40">{item.subtitle}</p>
                  ) : null}
                  <p className="mt-4 text-body-md font-light leading-relaxed text-white/50">{item.description}</p>
                </div>

                <div className="mt-auto pt-4">
                  <span
                    className="inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3"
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
            className="h-full"
            variants={{
              hidden: { opacity: 0, y: 12 },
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
