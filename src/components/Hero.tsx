"use client";

import { Avatar, AvatarGroup, Button, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import {
  RiArrowRightLine,
  RiAwardLine,
  RiBarChartLine,
  RiCodeSSlashLine,
  RiPaletteLine,
  RiPlayCircleLine,
  RiStarLine
} from "react-icons/ri";

const dashboardStats = [
  { value: "94%", label: "Projects Done", icon: RiBarChartLine, color: "#6C63FF", prefix: "up" },
  { value: "4.9", label: "Rating", icon: RiStarLine, color: "#00C9A7", prefix: "star" },
  { value: "12y", label: "Experience", icon: RiAwardLine, color: "#FF6B6B", prefix: "" }
];

const skills = [
  { label: "React Development", value: 95 },
  { label: "UI/UX Design", value: 88 },
  { label: "Cloud Solutions", value: 92 }
];

export default function Hero() {
  return (
    <section className="section-shell grid grid-cols-1 items-center gap-12 pb-16 pt-16 md:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.72fr)] md:pb-20 md:pt-24 lg:gap-16 lg:pt-28" id="home">
      <div className="max-w-3xl">
        <Chip className="neu-badge mb-7 w-fit text-primary" size="sm" variant="flat">
          🚀 Trusted by 500+ Companies
        </Chip>

        <h1 className="max-w-3xl text-[42px] font-extrabold leading-[1.08] text-[#2D3748] sm:text-[52px] lg:text-[60px] xl:text-[64px]">
          We Build
          <span className="block">
            Digital <span className="gradient-text">Experiences</span>
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-[17px] leading-8 text-[#718096] sm:text-lg">
          Transforming ideas into powerful digital solutions that drive growth and inspire innovation.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <AvatarGroup isBordered max={4} size="md">
            <Avatar color="primary" name="AJ" />
            <Avatar color="secondary" name="SC" />
            <Avatar color="success" name="MD" />
            <Avatar color="warning" name="EW" />
          </AvatarGroup>
          <span className="text-sm font-medium text-[#4A5568]">500+ clients trust us</span>
        </div>

        <div className="mt-9 flex flex-wrap gap-4">
          <Button
            as="a"
            className="neu-btn-primary h-14 px-7 text-[15px] font-semibold"
            endContent={<RiArrowRightLine aria-hidden size={20} />}
            href="#contact"
            radius="full"
            size="lg"
          >
            Start Your Project
          </Button>
          <Button
            as="a"
            className="neu-btn h-14 px-7 text-[15px] font-semibold text-[#4A5568]"
            href="#portfolio"
            radius="full"
            size="lg"
            startContent={<RiPlayCircleLine aria-hidden className="text-primary" size={22} />}
          >
            Watch Demo
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:max-w-[470px]">
        <div className="neu-raised relative aspect-square overflow-hidden rounded-[40px] p-6 sm:p-8">
          <div className="grid grid-cols-3 gap-3">
            {dashboardStats.map((item) => {
              const Icon = item.icon;

              return (
                <div className="neu-pressed rounded-2xl p-3" key={item.label}>
                  <Icon aria-hidden color={item.color} size={22} />
                  <div className="mt-3 font-mono text-[20px] font-bold leading-none text-[#2D3748]">
                    {item.prefix === "up" ? "↑ " : item.prefix === "star" ? "★ " : ""}
                    {item.value}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase leading-4 tracking-[0.05em] text-[#718096]">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 space-y-6">
            {skills.map((skill, index) => (
              <div key={skill.label}>
                <div className="mb-2 flex items-center justify-between text-[13px] font-semibold text-[#4A5568]">
                  <span>{skill.label}</span>
                  <span className="font-mono text-[#2D3748]">{skill.value}%</span>
                </div>
                <div className="neu-progress-track h-2.5">
                  <motion.div
                    aria-label={`${skill.label} ${skill.value}%`}
                    className="neu-progress-fill h-full"
                    initial={{ width: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + index * 0.12, ease: "easeOut" }}
                    viewport={{ once: true }}
                    whileInView={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="neu-flat mt-8 flex items-center gap-3 rounded-2xl p-3">
            <Avatar color="primary" isBordered name="NX" size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#2D3748]">New project started</p>
              <p className="text-xs text-[#718096]">Just now</p>
            </div>
            <Chip color="success" size="sm" variant="dot">
              Live
            </Chip>
          </div>

          <div className="absolute inset-x-10 bottom-4 h-16 rounded-full bg-white/20 blur-3xl" />
        </div>

        <div className="neu-raised glow-pulse float-anim absolute -right-3 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 sm:-right-5">
          <RiCodeSSlashLine aria-hidden color="#6C63FF" size={28} />
        </div>
        <div className="neu-raised float-anim absolute -bottom-5 -left-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/10 to-primary/10 sm:-left-5">
          <RiPaletteLine aria-hidden color="#00C9A7" size={28} />
        </div>
      </div>
    </section>
  );
}
