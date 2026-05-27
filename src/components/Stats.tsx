"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, Chip, Divider } from "@heroui/react";
import {
  RiAwardLine,
  RiCalendarEventLine,
  RiGlobalLine,
  RiTvLine,
  RiUserStarLine,
  RiYoutubeLine
} from "react-icons/ri";

const achievements = [
  { value: 350, suffix: "+", label: "Sự kiện tổ chức", icon: RiCalendarEventLine, color: "#6C63FF" },
  { value: 5, suffix: "+", label: "Quốc gia hiện diện", icon: RiGlobalLine, color: "#00C9A7" },
  { value: 50000, suffix: "+", label: "Nhà đầu tư hỗ trợ", icon: RiUserStarLine, color: "#FF6B6B" },
  { value: 5000, suffix: "+", label: "Nhà đầu tư ưu tú", icon: RiAwardLine, color: "#FFB800" }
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
    <section className="section-shell py-12" aria-label="VINMOC achievements">
      <Card className="neu-raised reveal relative overflow-hidden rounded-[32px] border-none p-0">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 right-4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <CardBody className="relative p-7 lg:p-10">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Chip className="neu-badge text-primary" size="sm">
                Thành tựu
              </Chip>
              <h2 className="mt-4 font-heading text-2xl font-bold text-[#2D3748] sm:text-3xl">Trust signals của VINMOC Group</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Chip className="neu-flat px-4 text-[#4A5568]" startContent={<RiTvLine aria-hidden className="text-primary" size={18} />}>
                Tài Chính Thông Minh - Info TV
              </Chip>
              <Chip className="neu-flat px-4 text-[#4A5568]" startContent={<RiYoutubeLine aria-hidden className="text-[#FF0000]" size={18} />}>
                Nút Bạc YouTube 2023
              </Chip>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const isLast = index === achievements.length - 1;

              return (
                <div className="contents" key={achievement.label}>
                  <div className="flex flex-col items-center text-center">
                    <div className="neu-icon-circle glow-pulse" style={{ color: achievement.color }}>
                      <Icon aria-hidden size={28} />
                    </div>
                    <div className="gradient-text mt-5 font-mono text-[34px] font-bold leading-none sm:text-[42px] lg:text-5xl">
                      <CountUp suffix={achievement.suffix} value={achievement.value} />
                    </div>
                    <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#718096]">{achievement.label}</p>
                  </div>
                  {!isLast ? <Divider className="hidden h-[60px] bg-[#C8D0D8]/70 md:block" orientation="vertical" /> : null}
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>
    </section>
  );
}
