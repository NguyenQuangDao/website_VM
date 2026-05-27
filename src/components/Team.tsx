"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { RiFacebookLine, RiGlobalLine, RiLinkedinLine } from "react-icons/ri";

const teamMembers = [
  { name: "Leadership Team", role: "Chiến lược & định hướng", skills: ["Vision", "Growth"], color: "#ffb606", image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=300&q=80" },
  { name: "Investment Experts", role: "Chuyên gia đầu tư", skills: ["Research", "Risk"], color: "#00C9A7", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
  { name: "Education Team", role: "Đào tạo & coaching", skills: ["Workshop", "Mentoring"], color: "#847AFF", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80" },
  { name: "Technology Team", role: "Fintech & AI", skills: ["Ebila AI", "Data"], color: "#FF6B6B", image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&q=80" }
];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinLine },
  { label: "Facebook", icon: RiFacebookLine },
  { label: "Website", icon: RiGlobalLine }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

function MemberCard({ member }: { member: typeof teamMembers[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for tilt tracking
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width;
    const relativeY = (e.clientY - rect.top) / rect.height;
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
      className="w-full"
    >
      <motion.div
        className="group relative overflow-hidden rounded-[24px] border border-black/5 bg-white p-0 text-center shadow-card transition-all duration-300"
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: isHovered ? 1.02 : 1,
          transformStyle: "preserve-3d",
          boxShadow: isHovered
            ? "0 25px 50px rgba(0, 0, 0, 0.12), 0 0 15px rgba(255,182,6,0.05)"
            : "0 10px 30px rgba(0, 0, 0, 0.04)"
        }}
      >
        {/* Header with background image */}
        <div className="relative h-32 overflow-hidden">
          <Image
            src={member.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
          
          {/* Avatar frame */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border-4 shadow-lg overflow-hidden bg-white flex items-center justify-center"
            style={{ 
              borderColor: member.color,
              width: "76px",
              height: "76px"
            }}
          >
            <div 
              className="w-full h-full flex items-center justify-center text-white font-heading text-lg font-bold"
              style={{ backgroundColor: member.color }}
            >
              {member.name.split(" ")[0][0]}
              {member.name.split(" ")[1] ? member.name.split(" ")[1][0] : ""}
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-5 pb-5 pt-12">
          <h3 className="font-heading text-lg font-bold text-ink-heading">{member.name}</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-wider" style={{ color: member.color }}>
            {member.role}
          </p>
          
          {/* Custom Divider */}
          <div className="mx-auto my-4 h-[1px] w-12 bg-black/5" />
          
          {/* Custom Chips/Tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="inline-block rounded-full border border-black/5 bg-[#fbfbfb] px-3 py-1 text-xs font-bold transition-all hover:bg-gold/5"
                style={{ color: member.color }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer (Social Links) */}
        <div className="flex justify-center gap-3 border-t border-black/5 pb-5 pt-4 bg-light-gray/20">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <button
                aria-label={`${member.name} ${social.label}`}
                key={social.label}
                className="relative group/btn flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white text-ink-body hover:border-gold hover:text-gold transition-all shadow-sm"
              >
                <Icon aria-hidden size={16} />
                {/* Micro tooltip */}
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 rounded bg-navy px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover/btn:opacity-100 shadow-sm z-50">
                  {social.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="section-shell py-20 lg:py-28" id="team">
      <motion.div
        className="section-heading mb-16 text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <span className="section-label">Team</span>
        <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
          Core team dẫn dắt <span className="gradient-text">hệ sinh thái VINMOC</span>
        </h2>
        <p className="mt-4 text-[16px] leading-7 text-ink-body">
          Đội ngũ lãnh đạo, chuyên gia đầu tư, đào tạo và công nghệ cùng vận hành một hệ sinh thái hướng tới nhà đầu tư toàn cầu.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        variants={containerVariants}
        viewport={{ once: true }}
        whileInView="visible"
      >
        {teamMembers.map((member) => (
          <motion.div 
            key={member.name} 
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
          >
            <MemberCard member={member} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
