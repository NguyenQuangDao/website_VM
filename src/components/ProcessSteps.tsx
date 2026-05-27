"use client";

import { motion } from "framer-motion";
import { RiArrowRightLine, RiGlobalLine, RiLightbulbLine, RiRocketLine, RiSettings3Line } from "react-icons/ri";

const steps = [
  {
    number: "01",
    title: "Mindset",
    description: "Xây dựng tư duy đầu tư đúng đắn — nền tảng để đưa ra quyết định sáng suốt và quản lý rủi ro hiệu quả.",
    icon: RiLightbulbLine
  },
  {
    number: "02",
    title: "Skill",
    description: "Nâng cao kỹ năng phân tích thị trường, đọc biểu đồ và xây dựng chiến lược đầu tư bài bản.",
    icon: RiSettings3Line
  },
  {
    number: "03",
    title: "Tools",
    description: "Trang bị công cụ công nghệ tài chính hiện đại — từ AI, bots đến hệ thống tín hiệu chuyên sâu.",
    icon: RiRocketLine
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } }
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function ProcessSteps() {
  return (
    <section className="py-20 lg:py-28" id="journey">
      <div className="section-shell grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Left: Process Steps */}
        <motion.div
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          <motion.div variants={stepVariants}>
            <span className="section-label">Key focus</span>
            <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
              The road to <span className="gradient-text">enduring success</span>
            </h2>
          </motion.div>

          <div className="relative mt-10 space-y-0">
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;

              return (
                <motion.div className="relative flex gap-6 pb-10" key={step.number} variants={stepVariants}>
                  {/* Number + Line */}
                  <div className="relative flex flex-col items-center">
                    <div className="step-number">{step.number}</div>
                    {!isLast && <div className="step-line" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-xl font-bold text-ink-heading">{step.title}</h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-7 text-ink-body">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div className="mt-4" variants={stepVariants}>
            <a
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink-body hover:text-gold transition-colors"
              href="#contact"
            >
              Together, we can achieve success.{" "}
              <span className="gradient-text font-bold">What&apos;s your plan?</span>
              <RiArrowRightLine aria-hidden className="text-gold" size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Visual */}
        <motion.div
          className="relative mx-auto w-full max-w-[520px] lg:mx-0"
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-br from-navy/[0.03] via-gold/[0.06] to-navy/[0.03] shadow-card-lg">
            {/* Decorative blurs */}
            <div className="absolute left-8 top-10 h-32 w-32 rounded-full bg-gold/15 blur-2xl" />
            <div className="absolute bottom-12 right-6 h-40 w-40 rounded-full bg-navy/10 blur-3xl" />

            {/* Dashboard mock */}
            <div className="absolute inset-x-8 top-10 flex flex-col gap-4">
              <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10">
                  <RiLightbulbLine aria-hidden className="text-gold" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-heading">Mindset Training</p>
                  <p className="text-xs text-ink-muted">12 modules completed</p>
                </div>
                <span className="ml-auto rounded-full bg-gold/10 px-2.5 py-0.5 text-xs font-bold text-gold select-none">Active</span>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00C9A7]/10">
                  <RiSettings3Line aria-hidden className="text-[#00C9A7]" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-heading">Skill Development</p>
                  <p className="text-xs text-ink-muted">Advanced chart reading</p>
                </div>
                <span className="ml-auto rounded-full bg-[#00C9A7]/10 px-2.5 py-0.5 text-xs font-bold text-[#00C9A7] select-none">Level 3</span>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-card backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#847AFF]/10">
                  <RiRocketLine aria-hidden className="text-[#847AFF]" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-heading">Ebila AI Tools</p>
                  <p className="text-xs text-ink-muted">Signal accuracy 89%</p>
                </div>
                <span className="ml-auto rounded-full bg-[#847AFF]/10 px-2.5 py-0.5 text-xs font-bold text-[#847AFF] select-none">AI</span>
              </div>
            </div>

            {/* Floating elements */}
            <div className="float-anim absolute bottom-20 right-8 rounded-2xl bg-white/90 px-5 py-4 shadow-card backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <RiGlobalLine aria-hidden className="text-gold" size={18} />
                <span className="text-sm font-bold text-ink-heading">5+ Countries</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
