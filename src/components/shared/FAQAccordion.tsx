"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";
import type { FAQItem } from "@/lib/site-data";

type FAQAccordionProps = {
  items: FAQItem[];
  inverse?: boolean;
};

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            className={`overflow-hidden rounded-[20px] border transition-colors ${
              isOpen
                ? "border-gold/30 bg-white/[0.04] shadow-card-hover"
                : "border-white/5 bg-white/[0.01] shadow-card"
            }`}
            key={item.question}
          >
            <button
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-heading-sm font-normal text-white hover:text-gold transition-colors sm:text-heading-md"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              {item.question}
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen ? "bg-gold text-black" : "bg-white/5 text-white/60"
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
                  <div className="border-t border-white/5 px-5 pb-6 pt-4 text-body-md font-light leading-relaxed text-white/50">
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
