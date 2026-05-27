"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: number;
  suffix?: string;
  className?: string;
};

export default function CountUp({ value, suffix = "", className = "" }: CountUpProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1600;
    const frame = 24;
    const increment = value / (duration / frame);

    const interval = window.setInterval(() => {
      setCount((current) => {
        const next = current + increment;
        if (next >= value) {
          window.clearInterval(interval);
          return value;
        }

        return next;
      });
    }, frame);

    return () => window.clearInterval(interval);
  }, [started, value]);

  return (
    <span ref={ref} className={className}>
      {Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}
