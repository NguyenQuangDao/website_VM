"use client";

import { Avatar, AvatarGroup, Button, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import {
  RiArrowRightLine,
  RiAwardLine,
  RiBarChartLine,
  RiBookOpenLine,
  RiGlobalLine,
  RiLineChartLine,
  RiPulseLine
} from "react-icons/ri";

const dashboardStats = [
  { value: "50K+", label: "Nhà đầu tư", icon: RiBarChartLine, color: "#6C63FF" },
  { value: "5+", label: "Quốc gia", icon: RiGlobalLine, color: "#00C9A7" },
  { value: "2015", label: "Thành lập", icon: RiAwardLine, color: "#FF6B6B" }
];

const pillars = [
  { label: "Tri thức đầu tư", value: 95 },
  { label: "Công nghệ tài chính", value: 88 },
  { label: "Cộng đồng toàn cầu", value: 92 }
];

export default function Hero() {
  return (
    <section
      className="section-shell grid grid-cols-1 items-center gap-12 pb-16 pt-16 md:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.72fr)] md:pb-20 md:pt-24 lg:gap-16 lg:pt-28"
      id="home"
    >
      <div className="max-w-3xl">
        <Chip className="neu-badge mb-7 w-fit text-primary" size="sm" variant="flat">
          Global investment knowledge & fintech ecosystem
        </Chip>

        <h1 className="max-w-3xl text-[42px] font-extrabold leading-[1.08] text-[#2D3748] sm:text-[52px] lg:text-[60px] xl:text-[64px]">
          Empowering Global Investors
          <span className="block">
            Through <span className="gradient-text">Knowledge & Technology</span>
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-[17px] leading-8 text-[#718096] sm:text-lg">
          VINMOC Group đồng hành cùng nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bền vững bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <AvatarGroup isBordered max={4} size="md">
            <Avatar color="primary" name="VI" />
            <Avatar color="secondary" name="AI" />
            <Avatar color="success" name="ED" />
            <Avatar color="warning" name="FX" />
          </AvatarGroup>
          <span className="text-sm font-medium text-[#4A5568]">50,000+ nhà đầu tư được hỗ trợ</span>
        </div>

        <div className="mt-9 flex flex-wrap gap-4">
          <Button
            as="a"
            className="neu-btn-primary h-14 px-7 text-[15px] font-semibold"
            endContent={<RiArrowRightLine aria-hidden size={20} />}
            href="#ecosystem"
            radius="full"
            size="lg"
          >
            Khám phá hệ sinh thái
          </Button>
          <Button
            as="a"
            className="neu-btn h-14 px-7 text-[15px] font-semibold text-[#4A5568]"
            href="#contact"
            radius="full"
            size="lg"
            startContent={<RiBookOpenLine aria-hidden className="text-primary" size={22} />}
          >
            Book a Meeting
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:max-w-[470px]">
        <div className="neu-raised relative aspect-square overflow-hidden rounded-[40px] p-6 sm:p-8">
          <div className="absolute inset-8 rounded-full border border-white/60" />
          <div className="absolute inset-16 rounded-full border border-primary/15" />
          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/15 to-secondary/20 blur-2xl" />

          <div className="relative grid grid-cols-3 gap-3">
            {dashboardStats.map((item) => {
              const Icon = item.icon;

              return (
                <div className="neu-pressed rounded-2xl p-3" key={item.label}>
                  <Icon aria-hidden color={item.color} size={22} />
                  <div className="mt-3 font-mono text-[20px] font-bold leading-none text-[#2D3748]">{item.value}</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#718096]">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative mt-8 space-y-6">
            {pillars.map((pillar, index) => (
              <div key={pillar.label}>
                <div className="mb-2 flex items-center justify-between text-[13px] font-semibold text-[#4A5568]">
                  <span>{pillar.label}</span>
                  <span className="font-mono text-[#2D3748]">{pillar.value}%</span>
                </div>
                <div className="neu-progress-track h-2.5">
                  <motion.div
                    aria-label={`${pillar.label} ${pillar.value}%`}
                    className="neu-progress-fill h-full"
                    initial={{ width: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + index * 0.12, ease: "easeOut" }}
                    viewport={{ once: true }}
                    whileInView={{ width: `${pillar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="neu-flat relative mt-8 flex items-center gap-3 rounded-2xl p-3">
            <Avatar color="primary" isBordered name="VM" size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#2D3748]">Ebila AI Signal Brief</p>
              <p className="text-xs text-[#718096]">Market intelligence</p>
            </div>
            <Chip color="success" size="sm" variant="dot">
              Active
            </Chip>
          </div>

          <div className="absolute inset-x-10 bottom-4 h-16 rounded-full bg-white/20 blur-3xl" />
        </div>

        <div className="neu-raised glow-pulse float-anim absolute -right-3 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 sm:-right-5">
          <RiLineChartLine aria-hidden color="#6C63FF" size={28} />
        </div>
        <div className="neu-raised float-anim absolute -bottom-5 -left-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/10 to-primary/10 sm:-left-5">
          <RiPulseLine aria-hidden color="#00C9A7" size={28} />
        </div>
      </div>
    </section>
  );
}
