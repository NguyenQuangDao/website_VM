"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  RiCommunityLine,
  RiEyeLine,
  RiGlobalLine,
  RiLightbulbLine,
  RiRocketLine,
  RiShieldCheckLine,
  RiTeamLine
} from "react-icons/ri";
import TiltedCard from "@/components/shared/TiltedCard";

const values = [
  { label: "Together to Success", icon: RiTeamLine },
  { label: "Partnership", icon: RiShieldCheckLine },
  { label: "Community", icon: RiCommunityLine },
  { label: "Sustainability", icon: RiRocketLine }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function About() {
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <section className="section-shell grid grid-cols-1 items-center gap-14 py-20 md:grid-cols-[1fr_1fr] lg:gap-20 lg:py-28" id="about">
      {/* Left: Image Collage */}
      <motion.div
        className="relative mx-auto w-full max-w-[520px] lg:mx-0"
        initial={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-br from-navy/5 via-gold/5 to-navy/5 shadow-card-lg">
          {/* Background image */}
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
            alt="VINMOC Team Collaboration"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />

          <div className="absolute left-10 top-12 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />
          <div className="absolute bottom-12 right-8 h-56 w-56 rounded-full bg-navy/20 blur-3xl" />

          {/* Grid of badges */}
          <div className="absolute left-8 right-8 top-10 grid grid-cols-2 gap-4 z-20">
            {["Knowledge", "Technology", "Investors", "Prosperity"].map((label) => (
              <div 
                className="rounded-2xl border border-white/20 bg-white/90 p-5 shadow-card backdrop-blur-sm hover:bg-white transition-all duration-300" 
                key={label}
              >
                <p className="font-mono text-lg font-bold text-gold">✦</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.06em] text-ink-heading">{label}</p>
              </div>
            ))}
          </div>

          <div className="absolute inset-x-8 bottom-12 rounded-[20px] border border-white/20 bg-white/90 p-5 shadow-card backdrop-blur-sm z-20">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20">
                <RiGlobalLine aria-hidden className="text-gold" size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-ink-heading">Global Investor Journey</p>
                <p className="text-xs text-ink-body">Knowledge, coaching, fintech tools</p>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-navy/10 overflow-hidden">
              <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-gold to-gold-dark" />
            </div>
          </div>
        </div>

        {/* Floating badges using TiltedCard */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          className="absolute -right-3 top-6 w-44 sm:-right-6 z-30"
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-card-hover">
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-gold">🏆 Trust Hub</p>
            <p className="mt-1 text-sm font-bold text-ink-heading">Nút Bạc YouTube</p>
            <span className="mt-2 inline-block rounded-md bg-light-gray px-2.5 py-0.5 text-xs font-semibold text-ink-body border border-black/5">
              2023
            </span>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          className="absolute -left-3 bottom-6 w-44 sm:-left-6 z-30"
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-card-hover">
            {/* Custom Avatar Group */}
            <div className="flex -space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gold text-xs font-bold text-navy shadow-sm">VI</div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-purple-500 text-xs font-bold text-white shadow-sm">AI</div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-green-500 text-xs font-bold text-white shadow-sm">FX</div>
            </div>
            <p className="mt-3 text-[13px] font-bold text-ink-heading">5+ quốc gia hiện diện</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Right: Content */}
      <motion.div
        initial="hidden"
        variants={containerVariants}
        viewport={{ once: true }}
        whileInView="visible"
      >
        <motion.div variants={itemVariants}>
          <span className="section-label">About VINMOC</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Kiến tạo thịnh vượng
            <span className="block gradient-text">bằng tri thức và công nghệ</span>
          </h2>
        </motion.div>
        <motion.p className="mt-5 max-w-xl text-[17px] leading-8 text-ink-body sm:text-lg" variants={itemVariants}>
          VINMOC Group trang bị cho nhà đầu tư kiến thức, công cụ và hệ thống đúng để đạt được tăng trưởng bền vững trên thị trường tài chính.
        </motion.p>

        {/* Custom Tabs */}
        <motion.div className="mt-8" variants={itemVariants}>
          <div className="flex gap-2 p-1.5 bg-light-gray rounded-2xl w-fit">
            {["mission", "vision", "values"].map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`relative px-5 py-2.5 text-[14px] font-bold rounded-xl transition-all duration-300 ${
                  activeTab === tabKey ? "text-navy" : "text-ink-body hover:text-navy"
                }`}
              >
                {activeTab === tabKey && (
                  <motion.div
                    layoutId="aboutActiveTab"
                    className="absolute inset-0 bg-white shadow-card rounded-xl"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {tabKey === "mission" ? "Sứ mệnh" : tabKey === "vision" ? "Tầm nhìn" : "Giá trị"}
                </span>
              </button>
            ))}
          </div>

          <div className="pt-6 min-h-[140px]">
            {activeTab === "mission" && (
              <motion.div 
                className="flex gap-4 rounded-2xl border border-black/5 bg-white p-6 hover:bg-gold/[0.01] transition-colors shadow-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <RiRocketLine aria-hidden size={23} />
                </div>
                <p className="text-[15px] leading-7 text-ink-body">
                  Trang bị cho nhà đầu tư kiến thức, hệ thống và công cụ phù hợp để đạt được tăng trưởng bền vững.
                </p>
              </motion.div>
            )}

            {activeTab === "vision" && (
              <motion.div 
                className="flex gap-4 rounded-2xl border border-black/5 bg-white p-6 hover:bg-gold/[0.01] transition-colors shadow-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <RiEyeLine aria-hidden size={23} />
                </div>
                <p className="text-[15px] leading-7 text-ink-body">
                  Trở thành hệ sinh thái tri thức và công nghệ tài chính hàng đầu, đồng hành cùng nhà đầu tư toàn cầu.
                </p>
              </motion.div>
            )}

            {activeTab === "values" && (
              <motion.div 
                className="grid gap-3 sm:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {values.map((value) => {
                  const Icon = value.icon;
                  return (
                    <div
                      className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-card hover:border-gold/20 hover:bg-gold/[0.01] transition-all"
                      key={value.label}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                        <Icon aria-hidden size={18} />
                      </div>
                      <span className="text-sm font-bold text-ink-heading">{value.label}</span>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" variants={itemVariants}>
          {[
            { label: "Tri thức", icon: RiLightbulbLine, desc: "Hệ thống hóa lộ trình đào tạo bài bản" },
            { label: "Công nghệ", icon: RiRocketLine, desc: "Công cụ phân tích Ebila AI hiện đại" },
            { label: "Cộng đồng", icon: RiCommunityLine, desc: "Gắn kết hơn 5,000 nhà đầu tư ưu tú" }
          ].map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                className="rounded-2xl border border-black/5 bg-white p-5 text-center shadow-card hover:shadow-card-hover transition-all duration-300"
                key={feature.label}
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold mb-3">
                  <Icon aria-hidden size={20} />
                </div>
                <p className="text-[15px] font-bold text-ink-heading">{feature.label}</p>
                <p className="mt-1 text-[12px] text-ink-body">{feature.desc}</p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
