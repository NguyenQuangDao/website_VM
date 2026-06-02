"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { RiCloseLine, RiGlobalLine, RiLinkedinLine } from "react-icons/ri";
import type { TeamMember } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { useTranslation } from "react-i18next";

type TeamGridProps = {
  members: TeamMember[];
};

export default function TeamGrid({ members }: TeamGridProps) {
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member) => (
          <BorderGlow className="h-full border border-white/5 bg-white/[0.01] rounded-[24px] shadow-card hover:border-gold/20 transition-all duration-300 cursor-pointer" key={member.id}>
            <button
              className="group overflow-hidden rounded-[24px] text-left flex flex-col h-full justify-between w-full"
              onClick={() => setSelected(member)}
              type="button"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src={member.avatar} alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-heading-sm font-normal text-white">{member.name}</p>
                  <p className="mt-1 text-micro-cap font-normal uppercase tracking-[0.1em] text-gold">
                    {t(`data.teamMembers.${member.id}.role`, member.role)}
                  </p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-body-md font-light leading-relaxed text-white/50">
                  {t(`data.teamMembers.${member.id}.bio`, member.bio)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {member.experience.map((item, idx) => (
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-micro font-light text-white/60" key={item}>
                      {t(`data.teamMembers.${member.id}.experience.${idx}`, item)}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </BorderGlow>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/5 bg-black shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <button
                aria-label="Close team detail"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 border-0 transition-colors"
                onClick={() => setSelected(null)}
                type="button"
              >
                <RiCloseLine aria-hidden size={22} />
              </button>
              <div className="relative h-72 w-full">
                <Image src={selected.avatar} alt="" fill sizes="100vw" className="object-contain" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="text-display-md font-light text-white">{selected.name}</h3>
                  <p className="mt-2 text-micro-cap font-normal uppercase tracking-[0.12em] text-gold">
                    {t(`data.teamMembers.${selected.id}.role`, selected.role)}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-body-lg font-light leading-relaxed text-white/50">
                  {t(`data.teamMembers.${selected.id}.bio`, selected.bio)}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.experience.map((item, idx) => (
                    <span className="rounded-full bg-gold/10 px-3 py-1 text-micro font-light text-gold-light" key={item}>
                      {t(`data.teamMembers.${selected.id}.experience.${idx}`, item)}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3 border-t border-white/5 pt-4">
                  {selected.socialLinks.linkedin && (
                    <a href={selected.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-gold hover:border-gold transition-colors">
                      <RiLinkedinLine aria-hidden size={18} />
                    </a>
                  )}
                  {selected.socialLinks.website && (
                    <a href={selected.socialLinks.website} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-gold hover:border-gold transition-colors">
                      <RiGlobalLine aria-hidden size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

