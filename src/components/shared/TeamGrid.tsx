"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { RiCloseLine, RiGlobalLine, RiLinkedinLine } from "react-icons/ri";
import type { TeamMember } from "@/lib/site-data";

type TeamGridProps = {
  members: TeamMember[];
};

export default function TeamGrid({ members }: TeamGridProps) {
  const [selected, setSelected] = useState<TeamMember | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member) => (
          <button
            className="group overflow-hidden rounded-[24px] border border-black/[0.06] bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            key={member.id}
            onClick={() => setSelected(member)}
            type="button"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={member.avatar} alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-heading text-xl font-bold text-white">{member.name}</p>
                <p className="mt-1 text-xs font-black uppercase tracking-[0.1em] text-gold">{member.role}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-[15px] leading-7 text-ink-body">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.experience.map((item) => (
                  <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-bold text-ink-muted" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              className="absolute inset-0 bg-navy-deep/82 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] bg-white shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <button
                aria-label="Close team detail"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-card"
                onClick={() => setSelected(null)}
                type="button"
              >
                <RiCloseLine aria-hidden size={22} />
              </button>
              <div className="relative h-56">
                <Image src={selected.avatar} alt="" fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/86 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="font-heading text-3xl font-black text-white">{selected.name}</h3>
                  <p className="mt-2 text-sm font-black uppercase tracking-[0.12em] text-gold">{selected.role}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[16px] leading-8 text-ink-body">{selected.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.experience.map((item) => (
                    <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-black text-gold-dark" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 text-ink-muted">
                    <RiLinkedinLine aria-hidden size={18} />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 text-ink-muted">
                    <RiGlobalLine aria-hidden size={18} />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
