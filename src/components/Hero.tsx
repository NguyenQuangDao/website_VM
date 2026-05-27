"use client";

import { motion } from "framer-motion";
import {
  RiArrowDownSLine,
  RiArrowRightLine,
  RiAwardLine,
  RiCalendarEventLine,
  RiGlobalLine,
  RiPlayCircleLine
} from "react-icons/ri";
import TextReveal from "@/components/shared/TextReveal";

const trustStats = [
  { value: "350+", label: "Sự kiện", icon: RiCalendarEventLine },
  { value: "5+", label: "Quốc gia", icon: RiGlobalLine },
  { value: "50K+", label: "Nhà đầu tư", icon: RiAwardLine }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 3
}));

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex items-center"
      id="home"
    >
      {/* Background with overlay gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80)`,
          filter: "brightness(0.22)"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f35]/95 via-[#242e45]/90 to-[#0d1120]/97" />

      {/* Particles */}
      <div className="particles-container">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-gold/[0.08] blur-[120px]" />
      <div className="absolute -right-20 bottom-1/4 h-[400px] w-[400px] rounded-full bg-gold/[0.05] blur-[100px]" />
      <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-gold/[0.04] blur-[80px]" />

      <div className="section-shell relative flex min-h-screen flex-col items-center justify-center pb-20 pt-28 text-center z-10 w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants}>
            <span className="mb-8 inline-block border border-gold/20 bg-gold/10 px-5 py-1.5 rounded-full text-[12px] font-bold uppercase tracking-[0.15em] text-gold backdrop-blur-sm select-none">
              ✦ Global investment knowledge & fintech ecosystem
            </span>
          </motion.div>

          <motion.h1
            className="text-[42px] font-extrabold leading-[1.1] text-white sm:text-[54px] lg:text-[66px] xl:text-[74px] tracking-tight"
            variants={itemVariants}
          >
            <TextReveal text="Empowering Global Investors" type="word" staggerDelay={0.06} />
          </motion.h1>

          <motion.h1
            className="mt-2 text-[42px] font-extrabold leading-[1.1] sm:text-[54px] lg:text-[66px] xl:text-[74px] tracking-tight text-white"
            variants={itemVariants}
          >
            Through <span className="gradient-text-hero">Knowledge & Technology</span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-8 max-w-2xl text-[16px] leading-8 text-white/60 sm:text-lg"
            variants={itemVariants}
          >
            VINMOC Group đồng hành cùng nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bền vững bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
            variants={itemVariants}
          >
            <a
              className="btn-gold h-14 px-8 text-[15px] font-bold pulse-glow inline-flex items-center justify-center gap-2 select-none"
              href="#ecosystem"
            >
              Khám phá hệ sinh thái
              <RiArrowRightLine aria-hidden size={20} />
            </a>
            <a
              className="btn-ghost h-14 px-8 text-[15px] font-bold inline-flex items-center justify-center gap-2 select-none"
              href="#contact"
            >
              <RiPlayCircleLine aria-hidden size={22} className="mr-1" />
              Watch Our Story
            </a>
          </motion.div>

          {/* Trust stats */}
          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            variants={itemVariants}
          >
            {trustStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3.5 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-300 shadow-sm"
                  key={stat.label}
                >
                  <Icon aria-hidden className="text-gold" size={22} />
                  <div className="text-left">
                    <p className="font-mono text-lg font-bold leading-none text-white">{stat.value}</p>
                    <p className="text-[12px] font-medium text-white/50 mt-1">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="scroll-indicator flex flex-col items-center gap-2 text-white/40">
            <span className="text-[11px] font-medium uppercase tracking-widest">Scroll</span>
            <RiArrowDownSLine size={20} />
          </div>
        </div>
      </div>
    </section>
  );
}