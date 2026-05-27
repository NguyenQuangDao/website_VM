"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RiArrowRightLine, RiCalendarLine } from "react-icons/ri";

const articles = [
  {
    title: "Ebila AI — Trợ thủ đắc lực cho nhà đầu tư",
    category: "Business",
    date: "March 15, 2024",
    excerpt: "Khám phá cách trí tuệ nhân tạo Ebila hỗ trợ nhà đầu tư phân tích thị trường và đưa ra quyết định chính xác hơn.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80"
  },
  {
    title: "Chiến lược đầu tư bền vững trong thời kỳ biến động",
    category: "Investment",
    date: "March 10, 2024",
    excerpt: "Những nguyên tắc vàng giúp nhà đầu tư giữ vững tâm lý và tối ưu lợi nhuận trong giai đoạn thị trường không ổn định.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80"
  },
  {
    title: "VINMOC tổ chức hội thảo đầu tư tại TP.HCM",
    category: "Events",
    date: "March 5, 2024",
    excerpt: "Sự kiện quy tụ hơn 500 nhà đầu tư với chủ đề Mindset - Skill - Tools cho năm tài chính mới.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80"
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function BlogPreview() {
  return (
    <section className="section-gray py-20 lg:py-28" id="blog">
      <div className="section-shell">
        <motion.div
          className="section-heading mb-12"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">Blog</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">Latest articles</h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {articles.map((article) => (
            <motion.article key={article.title} variants={cardVariants}>
              <div className="blog-card group cursor-pointer">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="blog-card-img absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-navy select-none">
                    {article.category}
                  </span>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/80">
                    <RiCalendarLine size={14} />
                    <span className="text-xs">{article.date}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="line-clamp-2 text-lg font-bold leading-snug text-ink-heading group-hover:text-gold transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-body">
                    {article.excerpt}
                  </p>
                  <a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all group-hover:gap-3" href="#">
                    Read more
                    <RiArrowRightLine aria-hidden size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
