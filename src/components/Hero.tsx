"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiAwardLine,
  RiCalendarEventLine,
  RiGlobalLine
} from "react-icons/ri";
import { partners } from "@/lib/site-data";
import InfiniteMarquee from "@/components/shared/InfiniteMarquee";
import { VantaBirds } from "./vanta";

const trustStats = [
  { value: "350+", label: "Events Delivered", icon: RiCalendarEventLine },
  { value: "5+", label: "Countries", icon: RiGlobalLine },
  { value: "50K+", label: "Investors Empowered", icon: RiAwardLine }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col justify-between bg-black pt-28"
      id="home"
    >
      {/* Vanta Birds Background */}
      <VantaBirds />

      {/* Background Globe Illustration Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[1] pointer-events-none mix-blend-screen z-[1]"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black pointer-events-none z-[1]" />

      {/* Decorative Spotlights */}
      <div className="absolute left-1/2 top-1/4 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gold/[0.04] blur-[120px] pointer-events-none z-[1]" />

      {/* Main Content Area */}
      <div className="section-shell relative z-10 flex flex-1 flex-col items-center justify-center text-center px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants}>
            {/* <span className="mb-6 inline-block border border-gold/15 bg-gold/5 px-4 py-1 rounded-full text-micro-cap font-normal uppercase tracking-[0.2em] text-gold backdrop-blur-sm select-none">
              ✦ Global investment knowledge & fintech ecosystem
            </span> */}
          </motion.div>

          <motion.h1
            className="text-display-xxl leading-[1.08] text-white tracking-tight"
            variants={itemVariants}
          >
            Empowering Global Investors
          </motion.h1>

          <motion.h1
            className="mt-1 text-display-xxl leading-[1.08] tracking-tight text-white"
            variants={itemVariants}
          >
            Through <span className="gradient-text-hero">Knowledge & Technology</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-body-lg font-light leading-7 text-white/50"
            variants={itemVariants}
          >
            Trao quyền cho nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            variants={itemVariants}
          >
            <Link
              className="btn-gold h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none"
              href="/contact"
            >
              Book a Meeting
              <RiArrowRightLine aria-hidden size={16} />
            </Link>
            <Link
              className="btn-ghost h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none"
              href="/contact"
            >
              Become a Partner
            </Link>
          </motion.div>

          {/* Stat Badges arranged horizontally at the bottom of the main block */}
          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            variants={itemVariants}
          >
            {trustStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="glass-dark flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:border-gold/20 hover:bg-white/[0.04] transition-all duration-300 shadow-card"
                  key={stat.label}
                >
                  <Icon aria-hidden className="text-gold" size={34} />
                  <div className="text-left">
                    <p className="font-mono text-heading-md font-light leading-none text-white">{stat.value}</p>
                    <p className="text-micro font-light text-white/40 mt-0.5">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Partner Logos loop strip at the bottom of the section */}
      <div className="relative z-10 w-full border-t border-white/5 bg-black/40 py-6 backdrop-blur-sm">
        <div className="section-shell">
          <p className="text-center text-micro-cap font-light uppercase tracking-[0.16em] text-white/30 mb-4">
            Trusted by partners worldwide
          </p>
          <InfiniteMarquee speed={25} className="py-2">
            {partners.map((partner) => (
              <span
                key={partner}
                className="mx-12 font-heading text-body-lg font-light text-white/40 tracking-wider hover:text-gold transition-colors select-none whitespace-nowrap"
              >
                {partner}
              </span>
            ))}
          </InfiniteMarquee>
        </div>
      </div>
    </section>
  );
}