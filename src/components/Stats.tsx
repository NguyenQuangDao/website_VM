"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RiAwardLine, RiCalendarEventLine, RiGlobalLine, RiUserStarLine } from "react-icons/ri";

const achievements = [
  { value: 350, suffix: "+", label: "Sự kiện tổ chức", icon: RiCalendarEventLine },
  { value: 5, suffix: "+", label: "Quốc gia hiện diện", icon: RiGlobalLine },
  { value: 50000, suffix: "+", label: "Nhà đầu tư hỗ trợ", icon: RiUserStarLine },
  { value: 5000, suffix: "+", label: "Nhà đầu tư ưu tú", icon: RiAwardLine }
];

function CountUp({ suffix, value, start }: { suffix: string; value: number; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 2000;
    const frameMs = 24;
    const increment = value / (duration / frameMs);

    const interval = window.setInterval(() => {
      setCount((current) => {
        const nextValue = current + increment;
        if (nextValue >= value) {
          window.clearInterval(interval);
          return value;
        }
        return nextValue;
      });
    }, frameMs);

    return () => window.clearInterval(interval);
  }, [value, start]);

  return (
    <span>
      {Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function Stats() {
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-gray py-16 lg:py-20"
      aria-label="VINMOC achievements"
    >
      <motion.div
        className="section-shell grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        variants={containerVariants}
        viewport={{ once: true }}
        whileInView="visible"
      >
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              className="group flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-card cursor-default"
              key={achievement.label}
              variants={itemVariants}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 group-hover:bg-gold/20 transition-all duration-300">
                <Icon aria-hidden className="text-gold" size={28} />
              </div>
              <div className="separator-gold mx-auto mt-4" />
              <div className="mt-4 font-mono text-[38px] font-bold leading-none text-gold lg:text-[44px]">
                <CountUp start={hasStarted} suffix={achievement.suffix} value={achievement.value} />
              </div>
              <p className="mt-3 text-[14px] font-semibold uppercase tracking-[0.06em] text-ink-body">
                {achievement.label}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}