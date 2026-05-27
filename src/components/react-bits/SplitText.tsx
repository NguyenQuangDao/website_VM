"use client";

import { motion } from "framer-motion";

type SplitTextProps = {
  text: string;
  className?: string;
  as?: "span" | "div";
  mode?: "word" | "char";
  delay?: number;
};

export default function SplitText({
  text,
  className = "",
  as = "span",
  mode = "word",
  delay = 0
}: SplitTextProps) {
  const items = mode === "word" ? text.split(" ") : text.split("");
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={`block ${className}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: delay,
            staggerChildren: mode === "word" ? 0.045 : 0.018
          }
        }
      }}
    >
      {items.map((item, index) => (
        <motion.span
          className="inline-block"
          key={`${item}-${index}`}
          variants={{
            hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
            }
          }}
          style={{
            marginRight: mode === "word" ? "0.24em" : "0",
            whiteSpace: mode === "word" ? "normal" : "pre"
          }}
        >
          {item}
        </motion.span>
      ))}
    </MotionTag>
  );
}
