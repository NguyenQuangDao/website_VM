"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slides = [
    {
      title: t("hero.slide1_title"),
      gradient: t("hero.slide1_gradient"),
      subtitle: t("hero.slide1_subtitle")
    },
    {
      title: t("hero.slide2_title"),
      gradient: t("hero.slide2_gradient"),
      subtitle: t("hero.slide2_subtitle")
    },
    {
      title: t("hero.slide3_title"),
      gradient: t("hero.slide3_gradient"),
      subtitle: t("hero.slide3_subtitle")
    }
  ];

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
          className="max-w-4xl mx-auto flex flex-col items-center w-full"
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

          <div className="mt-8 min-h-[220px] sm:min-h-[260px] w-full relative flex items-center justify-center overflow-hidden py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-x-0 text-center flex flex-col items-center justify-center px-4"
              >
                <h2 className="text-display-lg font-light leading-[1.12] text-white tracking-tight">
                  {slides[slideIndex].title}
                  <span className="gradient-text-hero block sm:inline">{slides[slideIndex].gradient}</span>
                </h2>
                <p className="mt-6 max-w-xl text-body-lg font-light leading-7 text-white/50">
                  {slides[slideIndex].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4 relative z-20"
            variants={itemVariants}
          >
            <Link
              className="btn-gold h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none cursor-pointer"
              href="/contact"
            >
              {t("hero.book_meeting")}
              <RiArrowRightLine aria-hidden size={16} />
            </Link>
            <Link
              className="btn-ghost h-12 px-8 text-button-sm font-normal inline-flex items-center justify-center gap-2 select-none cursor-pointer"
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