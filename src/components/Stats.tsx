"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, Divider } from "@heroui/react";
import { RiAwardLine, RiCheckboxCircleLine, RiStarLine, RiUserSmileLine } from "react-icons/ri";

const stats = [
  { value: 500, suffix: "+", label: "Happy Clients", icon: RiUserSmileLine, color: "#6C63FF" },
  { value: 1200, suffix: "+", label: "Projects Done", icon: RiCheckboxCircleLine, color: "#00C9A7" },
  { value: 12, suffix: "+", label: "Years Experience", icon: RiAwardLine, color: "#FF6B6B" },
  { value: 98, suffix: "%", label: "Satisfaction Rate", icon: RiStarLine, color: "#FFB800" }
];

function CountUp({ suffix, value }: { suffix: string; value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1300;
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
  }, [value]);

  return (
    <span>
      {Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section-shell py-12" aria-label="Company results">
      <Card className="neu-raised reveal relative overflow-hidden rounded-[32px] border-none p-0">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 right-4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <CardBody className="relative grid grid-cols-1 gap-8 p-7 sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center lg:p-10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isLast = index === stats.length - 1;

            return (
              <div className="contents" key={stat.label}>
                <div className="flex flex-col items-center text-center">
                  <div className="neu-icon-circle glow-pulse" style={{ color: stat.color }}>
                    <Icon aria-hidden size={28} />
                  </div>
                  <div className="gradient-text mt-5 font-mono text-[38px] font-bold leading-none sm:text-[44px] lg:text-5xl">
                    <CountUp suffix={stat.suffix} value={stat.value} />
                  </div>
                  <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#718096]">{stat.label}</p>
                </div>
                {!isLast ? <Divider className="hidden h-[60px] bg-[#C8D0D8]/70 md:block" orientation="vertical" /> : null}
              </div>
            );
          })}
        </CardBody>
      </Card>
    </section>
  );
}
