"use client";

import { motion } from "framer-motion";
import type { TimelineItem } from "@/lib/site-data";

type ScrollStackProps = {
  items: TimelineItem[];
};

export default function ScrollStack({ items }: ScrollStackProps) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-6 hidden h-[calc(100%-48px)] w-px bg-gradient-to-b from-gold via-gold/35 to-transparent md:block" />
      <div className="space-y-5">
        {items.map((item, index) => (
          <motion.article
            className="group sticky top-24 rounded-[22px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_16px_45px_rgba(0,0,0,0.16)] backdrop-blur-md md:ml-14"
            key={item.year}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.52, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            style={{ top: `${96 + index * 8}px` }}
          >
            <div className="absolute -left-[73px] top-5 hidden h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-navy-deep text-xs font-black text-gold shadow-[0_0_0_8px_rgba(255,182,6,0.06)] md:flex">
              {index + 1}
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-3xl font-black leading-none text-gold">{item.year}</p>
                <h3 className="mt-3 font-heading text-xl font-bold text-white">{item.title}</h3>
              </div>
              <p className="max-w-xl text-[15px] leading-7 text-white/62">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
