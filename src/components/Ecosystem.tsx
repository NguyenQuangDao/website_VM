"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RiArrowRightLine, RiBookOpenLine, RiGraduationCapLine, RiLineChartLine, RiRobot2Line } from "react-icons/ri";

const products = [
  {
    name: "ebila.net",
    tag: "E-learning",
    desc: "Nền tảng học đầu tư với khóa học, video, bài học và lộ trình phát triển kỹ năng.",
    icon: RiBookOpenLine,
    color: "#6C63FF",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80"
  },
  {
    name: "ebila.ai",
    tag: "AI Signals",
    desc: "Bản tin tín hiệu và công nghệ AI hỗ trợ phân tích, cập nhật bối cảnh thị trường.",
    icon: RiRobot2Line,
    color: "#00C9A7",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80"
  },
  {
    name: "Khóa học offline",
    tag: "Workshop",
    desc: "Các chương trình huấn luyện, coaching, sự kiện đào tạo và kết nối cộng đồng.",
    icon: RiGraduationCapLine,
    color: "#FFB800",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80"
  },
  {
    name: "Tư vấn & huấn luyện",
    tag: "Advisory",
    desc: "Đồng hành cá nhân hóa, tối ưu hiệu suất đầu tư và quản trị rủi ro dài hạn.",
    icon: RiLineChartLine,
    color: "#FF6B6B",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&q=80"
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function Ecosystem() {
  return (
    <section className="py-20 lg:py-24" id="ecosystem">
      <div className="section-shell">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">Ecosystem</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Hệ sinh thái sản phẩm <span className="gradient-text">VINMOC Group</span>
          </h2>
          <p className="mt-4 text-[17px] leading-8 text-ink-body">
            Mỗi sản phẩm giữ một vai trò trong hành trình tri thức, công nghệ và cộng đồng đầu tư.
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <motion.div key={product.name} variants={cardVariants}>
                <div className="group relative overflow-hidden rounded-[24px] bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover">
                  {/* Image header */}
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span 
                      className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold text-white select-none shadow-sm"
                      style={{ backgroundColor: product.color }}
                    >
                      {product.tag}
                    </span>
                  </div>

                  <div className="p-6 pt-5">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${product.color}15` }}
                      >
                        <Icon aria-hidden size={24} style={{ color: product.color }} />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-ink-heading">{product.name}</h3>
                        <p className="mt-2 text-[15px] leading-7 text-ink-body">{product.desc}</p>
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-0">
                    <div className="mb-4 h-px bg-[rgba(0,0,0,0.06)]" />
                    <a
                      className="inline-flex items-center gap-2 font-bold text-gold hover:text-gold-dark hover:gap-3 transition-all text-sm"
                      href="#contact"
                    >
                      Tìm hiểu thêm
                      <RiArrowRightLine aria-hidden size={16} />
                    </a>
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
