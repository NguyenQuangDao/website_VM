"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  RiArrowLeftSLine,
  RiArrowRightLine,
  RiArrowRightSLine,
  RiBookOpenLine,
  RiHeartPulseLine,
  RiLineChartLine,
  RiRobot2Line,
  RiRocketLine,
  RiTeamLine
} from "react-icons/ri";
import { useRef } from "react";

const services = [
  { title: "Investment Education", subtitle: "Knowledge is power", icon: RiBookOpenLine, color: "#ffb606", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80" },
  { title: "Trading Technology", subtitle: "AI-powered tools", icon: RiRobot2Line, color: "#00C9A7", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" },
  { title: "Social Responsibility", subtitle: "Creating community value", icon: RiHeartPulseLine, color: "#FF6B6B", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&q=80" },
  { title: "Moving Forward", subtitle: "Creating lasting value", icon: RiRocketLine, color: "#ffd45c", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80" },
  { title: "Continuous Growth", subtitle: "Always enhancing", icon: RiLineChartLine, color: "#847AFF", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80" },
  { title: "Empathy", subtitle: "Understanding people", icon: RiTeamLine, color: "#00C9A7", image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&q=80" }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function Services() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="section-dark py-20 lg:py-28" id="services">
      <div className="section-shell">
        <motion.div
          className="section-heading mb-12"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label-dark">Services</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-white sm:text-[40px]">
            Ba trụ cột giúp nhà đầu tư <span className="gradient-text-hero">phát triển bền vững</span>
          </h2>
        </motion.div>

        {/* Navigation arrows */}
        <div className="mb-6 flex justify-end gap-2 lg:hidden">
          <button
            aria-label="Scroll services left"
            className="h-10 w-10 min-w-10 flex items-center justify-center border border-white/10 bg-white/5 text-white hover:bg-gold hover:text-navy rounded-full transition-colors"
            onClick={() => scroll("left")}
          >
            <RiArrowLeftSLine size={20} />
          </button>
          <button
            aria-label="Scroll services right"
            className="h-10 w-10 min-w-10 flex items-center justify-center border border-white/10 bg-white/5 text-white hover:bg-gold hover:text-navy rounded-full transition-colors"
            onClick={() => scroll("right")}
          >
            <RiArrowRightSLine size={20} />
          </button>
        </div>

        {/* Mobile: scrollable row / Desktop: grid */}
        <div
          className="scrollbar-hide -mx-4 flex gap-5 overflow-x-auto px-4 snap-x snap-mandatory lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
          ref={scrollRef}
        >
          <motion.div
            className="contents"
            initial="hidden"
            variants={containerVariants}
            viewport={{ once: true }}
            whileInView="visible"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  className="min-w-[280px] snap-start lg:min-w-0"
                  key={service.title}
                  variants={cardVariants}
                >
                  <div className="group relative cursor-pointer rounded-[20px] overflow-hidden transition-all duration-500 hover:-translate-y-2">
                    {/* Background image with overlay */}
                    <div className="absolute inset-0">
                      <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f35] via-[#1a1f35]/80 to-[#1a1f35]/40" />
                    </div>

                    {/* Content */}
                    <div className="relative p-7">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-xl backdrop-blur-md"
                        style={{ backgroundColor: `${service.color}25` }}
                      >
                        <Icon aria-hidden size={26} style={{ color: service.color }} />
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/60">{service.subtitle}</p>
                      <a
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all group-hover:gap-3"
                        href="#"
                      >
                        Explore services
                        <RiArrowRightLine aria-hidden size={16} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
