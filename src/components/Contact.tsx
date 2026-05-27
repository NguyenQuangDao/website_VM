"use client";

import { motion } from "framer-motion";
import { RiArrowRightLine, RiMailLine } from "react-icons/ri";

export default function Contact() {
  return (
    <section className="py-16 lg:py-24" id="contact">
      <motion.div
        className="section-shell max-w-3xl text-center"
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gold/10">
          <RiMailLine aria-hidden className="text-gold" size={32} />
        </div>

        <h2 className="mx-auto mt-6 max-w-2xl text-[22px] font-bold leading-snug text-ink-heading sm:text-[28px]">
          Looking for solutions to take your investments and business to the next level?
        </h2>

        <a
          className="btn-gold mt-8 h-14 px-10 text-[15px] font-bold inline-flex items-center gap-2 select-none"
          href="https://vinmoc.com/corporate/contact/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact us now
          <RiArrowRightLine aria-hidden size={20} />
        </a>
      </motion.div>
    </section>
  );
}
