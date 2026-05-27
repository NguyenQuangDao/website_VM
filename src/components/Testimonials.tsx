"use client";

import { useEffect, useState } from "react";
import { Link } from "@heroui/react";
import { AnimatePresence, motion } from "framer-motion";
import { RiArrowRightLine, RiCloseLine, RiPlayFill } from "react-icons/ri";

const rotatingWords = ["mindset", "skill", "tools"];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&q=80)`,
          filter: "brightness(0.25)"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f35]/90 via-[#242e45]/85 to-[#0d1120]/95" />

      {/* Radial glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[100px]" />

      <div className="section-shell relative text-center">
        {/* Text Rotator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="mx-auto max-w-4xl text-[28px] font-bold leading-tight text-white sm:text-[36px] lg:text-[44px]">
            We make the investor solutions for{" "}
            <span className="relative inline-block">
              <AnimatePresence mode="wait">
                <motion.span
                  animate={{ opacity: 1, y: 0 }}
                  className="text-rotate-word inline-block"
                  exit={{ opacity: 0, y: -20 }}
                  initial={{ opacity: 0, y: 20 }}
                  key={rotatingWords[currentIndex]}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {rotatingWords[currentIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h2>
        </motion.div>

        {/* Play Button */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <button
            aria-label="Play VINMOC story video"
            className="play-btn pulse-glow"
            onClick={() => setIsModalOpen(true)}
            type="button"
          >
            <RiPlayFill aria-hidden className="ml-1 text-navy" size={28} />
          </button>
        </motion.div>

        {/* CTA Text */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="text-lg text-white/70">Together, we can achieve success.</p>
          <Link
            className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-all hover:gap-3"
            href="#contact"
          >
            {"What\u2019s your plan?"}
            <RiArrowRightLine aria-hidden size={18} />
          </Link>
        </motion.div>
      </div>

      {/* YouTube Custom Modal overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />

            {/* Modal Dialog Content Container */}
            <motion.div
              className="relative w-full max-w-4xl rounded-2xl bg-black overflow-hidden shadow-2xl z-10"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
            >
              {/* Close button */}
              <button
                aria-label="Close video"
                className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition-all"
                onClick={() => setIsModalOpen(false)}
              >
                <RiCloseLine size={24} />
              </button>

              {/* Video wrapper */}
              <div className="relative w-full overflow-hidden" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                  src={isModalOpen ? "https://www.youtube.com/embed/X79ttCXe48g?autoplay=1" : ""}
                  title="VINMOC Story"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}