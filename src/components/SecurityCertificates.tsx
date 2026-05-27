"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RiFileShield2Line, RiLockPasswordLine, RiShieldCheckLine, RiVerifiedBadgeLine } from "react-icons/ri";

const trustBadges = [
  {
    title: "Bảo mật website",
    desc: "Ưu tiên kết nối an toàn, bảo vệ dữ liệu form và trải nghiệm truy cập ổn định.",
    icon: RiLockPasswordLine,
    color: "#6C63FF",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=400&q=80"
  },
  {
    title: "Minh bạch dữ liệu",
    desc: "Cam kết xử lý thông tin liên hệ, ứng tuyển và hợp tác theo mục đích rõ ràng.",
    icon: RiFileShield2Line,
    color: "#00C9A7",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80"
  },
  {
    title: "Chứng nhận đối tác",
    desc: "Khu vực dành cho logo, chứng chỉ và các xác nhận hợp tác khi có dữ liệu thật.",
    icon: RiVerifiedBadgeLine,
    color: "#FFB800",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&q=80"
  },
  {
    title: "Trust hub",
    desc: "Tổng hợp thành tựu, đối tác, testimonial, báo chí và giải thưởng của VINMOC.",
    icon: RiShieldCheckLine,
    color: "#FF6B6B",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&q=80"
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function SecurityCertificates() {
  return (
    <section className="section-gray py-16 lg:py-20" id="security">
      <div className="section-shell">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">Security & Certificates</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Niềm tin, bảo mật và <span className="gradient-text">minh bạch</span>
          </h2>
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.div key={badge.title} variants={cardVariants}>
                <div className="group relative overflow-hidden rounded-[20px] bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover">
                  <div className="absolute inset-0">
                    <Image src={badge.image} alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover opacity-10 transition-opacity duration-500 group-hover:opacity-20" />
                  </div>
                  <div className="relative p-6">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${badge.color}15` }}
                    >
                      <Icon aria-hidden size={23} style={{ color: badge.color }} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-ink-heading">{badge.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-body">{badge.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
