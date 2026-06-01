"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import dynamic from "next/dynamic";

const VantaBirds = dynamic(() => import("./vanta/VantaBirds"), { ssr: false });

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
  const { t } = useTranslation();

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
            <Image
              src="/images/logo/Logo_tren_nen_den.png"
              alt="VINMOC Logo"
              width={550}
              height={200}
              priority
              className="w-[280px] sm:w-[400px] md:w-[550px] object-contain"
              style={{ height: "auto" }}
            />
          </motion.div>

          <motion.p
            className="mt-6 max-w-xl text-display-sm font-light leading-7 text-white/50"
            variants={itemVariants}
          >
            {t("hero.description")}
          </motion.p>

          <motion.h1
            className="mt-4 text-display-lg leading-[1.08] text-white tracking-tight"
            variants={itemVariants}
          >
            {t("hero.title1")}
          </motion.h1>

          <motion.h1
            className="mt-1 text-display-lg leading-[1.08] tracking-tight text-white"
            variants={itemVariants}
          >
            {t("hero.title2_prefix")}<span className="gradient-text-hero">{t("hero.title2_span")}</span>
          </motion.h1>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            variants={itemVariants}
          >
            <Link
              className="btn-gold h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none"
              href="/contact"
            >
              {t("hero.book_meeting")}
              <RiArrowRightLine aria-hidden size={16} />
            </Link>
            <Link
              className="btn-ghost h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none"
              href="/contact"
            >
              {t("hero.become_partner")}
            </Link>
          </motion.div>
        </motion.div>
      </div>


    </section>
  );
}