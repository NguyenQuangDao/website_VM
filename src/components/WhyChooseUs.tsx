"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RiFlowChart, RiPlantLine, RiRobot2Line } from "react-icons/ri";

const reasons = [
  {
    title: "Hệ thống",
    desc: "Hệ thống hóa kiến thức thành lộ trình bài bản, giúp nhà đầu tư định hình con đường phát triển rõ ràng.",
    icon: RiFlowChart,
    color: "#6C63FF",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80"
  },
  {
    title: "Bền vững",
    desc: "Tập trung vào tư duy nền tảng cốt lõi, ưu tiên giá trị dài hạn hơn lợi ích ngắn hạn.",
    icon: RiPlantLine,
    color: "#00C9A7",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
  },
  {
    title: "Công nghệ",
    desc: "Hỗ trợ nhà đầu tư bằng công nghệ hiện đại, dữ liệu cập nhật và công cụ theo xu hướng thị trường.",
    icon: RiRobot2Line,
    color: "#FF6B6B",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80"
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function WhyChooseUs() {
  return (
    <section className="section-gray py-20 lg:py-28" id="why">
      <div className="section-shell grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          className="lg:sticky lg:top-28 lg:self-start"
          initial={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <span className="section-label">Why VINMOC</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Vì sao nhà đầu tư chọn <span className="gradient-text">VINMOC Group?</span>
          </h2>
          <p className="mt-5 text-[17px] leading-8 text-ink-body">
            Chúng tôi không chỉ cung cấp thông tin, mà xây dựng một hệ thống học tập, công cụ và cộng đồng giúp nhà đầu tư ra quyết định kỷ luật hơn.
          </p>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                className="group relative overflow-hidden rounded-[24px] bg-white shadow-card transition-all duration-500 hover:shadow-card-hover"
                key={reason.title}
                variants={itemVariants}
              >
                <div className="relative z-10 grid gap-5 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${reason.color}15` }}
                  >
                    <Icon aria-hidden size={28} style={{ color: reason.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-ink-muted">0{index + 1}</span>
                      <h3 className="font-heading text-2xl font-bold text-ink-heading">{reason.title}</h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-7 text-ink-body">{reason.desc}</p>
                  </div>
                  <div className="relative hidden h-24 w-24 overflow-hidden rounded-full sm:block">
                    <Image
                      src={reason.image}
                      alt=""
                      fill
                      sizes="96px"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                {/* Gradient border bottom */}
                <div
                  className="absolute bottom-0 left-0 h-1 w-0 rounded-full transition-all duration-500 group-hover:w-full"
                  style={{ background: `linear-gradient(90deg, ${reason.color}, ${reason.color}88)` }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
