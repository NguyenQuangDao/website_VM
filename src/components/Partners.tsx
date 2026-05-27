"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
  { name: "FxPro", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&q=80" },
  { name: "Keap", image: "https://images.unsplash.com/photo-1553729459-afe8f2e9b10b?w=200&q=80" },
  { name: "Amazon", image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&q=80" },
  { name: "Ebila", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&q=80" },
  { name: "Cashching", image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&q=80" }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function Partners() {
  return (
    <section className="py-16 lg:py-20" id="partners">
      <div className="section-shell">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">Partners</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Đối tác và thương hiệu <span className="gradient-text">tiêu biểu</span>
          </h2>
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-5"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
            {partners.map((partner) => (
            <motion.div key={partner.name} variants={itemVariants}>
              <div className="group relative overflow-hidden rounded-[20px] bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover">
                <div className="absolute inset-0">
                  <Image src={partner.image} alt="" fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover opacity-20 transition-opacity duration-500 group-hover:opacity-30" />
                </div>
                <div className="relative flex h-28 items-center justify-center p-4">
                  <span className="gradient-text font-heading text-xl font-bold">{partner.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
