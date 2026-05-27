"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";
import type { FAQItem } from "@/lib/site-data";

type FAQAccordionProps = {
  items: FAQItem[];
  inverse?: boolean;
};

export default function FAQAccordion({ items, inverse = false }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            className={`overflow-hidden rounded-[20px] border transition-colors ${
              inverse
                ? isOpen
                  ? "border-gold/30 bg-white/[0.075]"
                  : "border-white/10 bg-white/[0.045]"
                : isOpen
                  ? "border-gold/30 bg-white shadow-card-hover"
                  : "border-black/[0.06] bg-white shadow-card"
            }`}
            key={item.question}
          >
            <button
              aria-expanded={isOpen}
              className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base font-bold transition-colors sm:text-lg ${
                inverse ? "text-white hover:text-gold" : "text-ink-heading hover:text-gold-dark"
              }`}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              {item.question}
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  isOpen ? "bg-gold text-navy" : inverse ? "bg-white/10 text-white/60" : "bg-navy/5 text-ink-muted"
                }`}
              >
                {isOpen ? <RiSubtractLine aria-hidden size={18} /> : <RiAddLine aria-hidden size={18} />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                >
                  <div className={`border-t px-5 pb-6 pt-4 text-[15px] leading-7 ${inverse ? "border-white/10 text-white/62" : "border-black/5 text-ink-body"}`}>
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
