"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RiArrowRightLine } from "react-icons/ri";
import SplitText from "@/components/react-bits/SplitText";
import BorderGlow from "@/components/react-bits/BorderGlow";
import Particles from "@/components/react-bits/Particles";
import {
  VantaClouds,
  VantaClouds2,
  VantaTopology,
  VantaWaves,
  VantaBirds
} from "@/components/vanta";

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
  vantaBackground?: "clouds" | "clouds2" | "topology" | "waves" | "birds" | "particles";
};

export default function PageHero({
  title,
  description,
  primaryLabel = "Book a Meeting",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  image,
  stat,
  vantaBackground = "particles"
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black pt-28 text-white lg:pt-32 border-b border-white/5">
      {/* Background Layer */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {vantaBackground === "particles" && (
          <div className="opacity-45 h-full w-full">
            <Particles
              particleCount={140}
              particleSpread={8}
              speed={0.15}
              particleColors={["#d4af37", "#ffffff", "#aa7c11"]}
              moveParticlesOnHover={true}
              particleHoverFactor={1.2}
              alphaParticles={true}
              particleBaseSize={90}
              sizeRandomness={0.8}
            />
          </div>
        )}
        {vantaBackground === "clouds" && (
          <VantaClouds
            backgroundColor={0x000000}
            skyColor={0x030712}
            cloudColor={0x1f2937}
            cloudShadowColor={0x0b0f19}
            sunColor={0xd4af37}
            sunGlareColor={0x451a03}
            sunlightColor={0xf59e0b}
            speed={0.8}
            className="absolute inset-0 z-0 opacity-60"
          />
        )}
        {vantaBackground === "clouds2" && (
          <VantaClouds2
            backgroundColor={0x000000}
            skyColor={0x030712}
            cloudColor={0x1f2937}
            lightColor={0xd4af37}
            speed={0.8}
            className="absolute inset-0 z-0 opacity-70"
          />
        )}
        {vantaBackground === "topology" && (
          <VantaTopology
            backgroundColor={0x000000}
            color={0xd4af37}
            className="absolute inset-0 z-0 opacity-60"
          />
        )}
        {vantaBackground === "waves" && (
          <VantaWaves
            color={0x181510}
            shininess={25.0}
            waveHeight={10.0}
            waveSpeed={0.8}
            zoom={0.9}
            backgroundAlpha={1.0}
            className="absolute inset-0 z-0 opacity-80"
          />
        )}
        {vantaBackground === "birds" && (
          <VantaBirds
            backgroundColor={0x000000}
            color1={0xd4af37}
            color2={0xb8901c}
            quantity={4.0}
            birdSize={1.0}
            wingSpan={25.0}
            speedLimit={4.0}
            backgroundAlpha={1.0}
            className="absolute inset-0 z-0 opacity-70"
          />
        )}
      </div>
      {/* Subtle gold radial background spot */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(212,175,55,0.08),transparent_28%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-black pointer-events-none" />

      <div className="section-shell relative z-10 grid min-h-[440px] items-center gap-12 pb-16 lg:min-h-[480px] lg:grid-cols-[1fr_0.82fr] lg:pb-24">
        <div>
          <h1 className="max-w-5xl break-words text-display-xl md:text-display-xxl font-light leading-tight text-white tracking-tight">
            <SplitText text={title} />
          </h1>
          <motion.p
            className="mt-6 max-w-xl text-body-lg font-light leading-relaxed text-white/50"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="btn-gold inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href={primaryHref}>
              {primaryLabel}
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link className="btn-ghost inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            ) : null}
          </motion.div>
        </div>

        {/* <motion.div
          className="relative hidden md:block"
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <BorderGlow className="border border-white/5 bg-white/[0.01] p-3 shadow-card-lg">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-black">
              {image ? (
                <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-60" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              {stat ? (
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/5 bg-black/80 p-5 backdrop-blur-md">
                  <p className="font-mono text-heading-lg font-light text-gold leading-none">{stat.value}</p>
                  <p className="mt-2 text-micro font-light text-white/55">{stat.label}</p>
                </div>
              ) : null}
            </div>
          </BorderGlow>
        </motion.div> */}
      </div>
    </section>
  );
}
