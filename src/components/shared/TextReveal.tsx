"use client";

import { motion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  type?: "char" | "word";
  delay?: number;
  duration?: number;
  staggerDelay?: number;
}

export default function TextReveal({
  text,
  className = "",
  type = "word",
  delay = 0,
  duration = 0.5,
  staggerDelay = 0.04,
}: TextRevealProps) {
  // Split text by word or character
  const items = type === "word" ? text.split(" ") : text.split("");

  // Container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  // Item variants (each character or word)
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 15,
      filter: "blur(2px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: duration,
        ease: [0.215, 0.61, 0.355, 1] as const, // easeOutCubic
      },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
    >
      {items.map((item, idx) => (
        <motion.span
          className="inline-block"
          key={idx}
          variants={itemVariants}
          style={{
            whiteSpace: "pre",
            marginRight: type === "word" ? "0.28em" : "0.01em",
          }}
        >
          {item}
        </motion.span>
      ))}
    </motion.span>
  );
}
