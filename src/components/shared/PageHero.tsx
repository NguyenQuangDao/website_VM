"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RiArrowRightLine } from "react-icons/ri";
import SplitText from "@/components/react-bits/SplitText";
import BorderGlow from "@/components/react-bits/BorderGlow";

type PageHeroProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image?: string;
  stat?: {
    value: string;
    label: string;
  };
};

export default function PageHero({
  title,
  description,
  primaryLabel = "Book a Meeting",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  image,
  stat
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep pt-28 text-white lg:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,182,6,0.14),transparent_28%),linear-gradient(135deg,rgba(36,46,69,1),rgba(13,17,32,1))]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white" />

      <div className="section-shell relative z-10 grid min-h-[480px] items-center gap-12 pb-20 lg:min-h-[520px] lg:grid-cols-[1fr_0.82fr] lg:pb-28">
        <div>
          <h1 className="max-w-5xl break-words font-heading text-[36px] font-black leading-[1.08] text-white sm:text-[56px] lg:text-[70px]">
            <SplitText text={title} />
          </h1>
          <motion.p
            className="mt-7 max-w-2xl text-[17px] leading-8 text-white/64 sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="btn-gold inline-flex h-13 items-center justify-center gap-2 px-7 text-sm font-black" href={primaryHref}>
              {primaryLabel}
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link className="btn-ghost inline-flex h-13 items-center justify-center gap-2 px-7 text-sm font-black" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            ) : null}
          </motion.div>
        </div>

        <motion.div
          className="relative hidden md:block"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <BorderGlow className="border border-white/10 bg-white/[0.055] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.32)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-navy">
              {image ? (
                <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-[0.82]" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-transparent" />
              {stat ? (
                <div className="absolute bottom-5 left-5 right-5 rounded-[18px] border border-white/12 bg-navy-deep/78 p-5 backdrop-blur-md">
                  <p className="font-mono text-4xl font-black text-gold">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-white/68">{stat.label}</p>
                </div>
              ) : null}
            </div>
          </BorderGlow>
        </motion.div>
      </div>
    </section>
  );
}
