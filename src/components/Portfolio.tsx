"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiCloseLine } from "react-icons/ri";
import TiltedCard from "@/components/shared/TiltedCard";
import InfiniteMarquee from "@/components/shared/InfiniteMarquee";

const projects = [
  { name: "Ebila E-learning Platform", category: "Fintech Education", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
  { name: "Ebila AI Trading Signals", category: "AI Technology", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80" },
  { name: "VINMOC Investor Conference 2024", category: "Events", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80" },
  { name: "Global Investment Workshop", category: "Education", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80" },
  { name: "VINMOC Community Meetup", category: "Community", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80" },
  { name: "Financial Technology Summit", category: "Technology", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80" }
];

const brands = ["VINMOC", "Ebila", "Cashching", "Richlife", "TCHTM", "Ebila AI", "Global Investors"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="section-gray py-20 lg:py-28" id="portfolio">
      <div className="section-shell">
        <motion.div
          className="section-heading mb-16 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">Our Projects</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Dự án & Sự kiện tiêu biểu
          </h2>
          <p className="mt-4 text-[16px] text-ink-body">
            Hình ảnh thực tế về hệ sinh thái sản phẩm công nghệ, các sự kiện đào tạo lớn và hoạt động cộng đồng nổi bật của VINMOC Group.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {projects.map((project) => (
            <motion.div
              key={project.name}
              variants={cardVariants}
              onClick={() => setSelectedImage(project.image)}
              className="cursor-pointer"
            >
              <TiltedCard
                imageSrc={project.image}
                altText={project.name}
                containerHeight="320px"
                containerWidth="100%"
                rotateAmplitude={12}
                scaleOnHover={1.04}
                showTooltip={false}
                overlayContent={
                  <div className="absolute inset-x-0 bottom-0 p-6 z-20">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold">{project.category}</span>
                    <h3 className="mt-1.5 text-[17px] font-bold text-white leading-snug">{project.name}</h3>
                  </div>
                }
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Brand logos row with InfiniteMarquee */}
        <div className="mt-20">
          <p className="text-center text-xs font-bold uppercase tracking-[0.1em] text-ink-muted/60 mb-6">
            Thương hiệu thuộc hệ sinh thái VINMOC Group
          </p>
          <InfiniteMarquee speed={25} className="py-6 border-y border-black/5 bg-white/60 backdrop-blur-sm rounded-2xl">
            {brands.map((brand) => (
              <span
                className="cursor-default text-lg font-black tracking-[0.08em] text-navy/40 hover:text-gold transition-colors duration-300 mx-8 uppercase select-none"
                key={brand}
              >
                ✦ {brand}
              </span>
            ))}
          </InfiniteMarquee>
        </div>
      </div>

      {/* Lightbox Modal with AnimatePresence */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            />

            {/* Image and close button container */}
            <div className="relative max-w-5xl w-full z-10 flex items-center justify-center">
              <button
                className="absolute -top-14 right-0 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all border border-white/10"
                onClick={() => setSelectedImage(null)}
              >
                <RiCloseLine size={24} />
              </button>
              <motion.img
                alt="Enlarged project"
                className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                src={selectedImage}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}