"use client";

import { motion } from "framer-motion";
import { RiArrowRightLine, RiBriefcaseLine, RiHandbagLine, RiPhoneLine } from "react-icons/ri";

export default function GlobalCTA() {
  return (
    <section className="py-16 lg:py-20" id="partnership">
      <div className="section-shell">
        <motion.div
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-navy to-navy-deep shadow-card-lg"
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {/* Decorative elements */}
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center lg:p-12">
            <div>
              <span className="mb-4 inline-block border border-gold/20 bg-gold/10 px-4 py-1.5 rounded-full text-xs font-semibold text-gold">
                ✦ Ready to grow with VINMOC Group?
              </span>
              <h2 className="max-w-3xl text-[32px] font-bold leading-tight text-white sm:text-[42px]">
                Kết nối với chúng tôi để khám phá giải pháp đầu tư, đào tạo và công nghệ tài chính phù hợp với bạn.
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3" id="career">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/10">
                  <RiPhoneLine aria-hidden className="text-gold" size={22} />
                  <p className="text-sm font-semibold text-white/80">Book a Meeting</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/10">
                  <RiHandbagLine aria-hidden className="text-gold" size={22} />
                  <p className="text-sm font-semibold text-white/80">Become a Partner</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/10">
                  <RiBriefcaseLine aria-hidden className="text-gold" size={22} />
                  <p className="text-sm font-semibold text-white/80">Join VINMOC</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 md:flex-col">
              <a
                className="btn-gold h-12 px-6 font-bold inline-flex items-center justify-center gap-2 select-none"
                href="#contact"
              >
                Book a Meeting
                <RiArrowRightLine aria-hidden size={16} />
              </a>
              <a
                className="btn-ghost h-12 px-6 font-bold inline-flex items-center justify-center gap-2 select-none"
                href="#contact"
              >
                Become a Partner
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}