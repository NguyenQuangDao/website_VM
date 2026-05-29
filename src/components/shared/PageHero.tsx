"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RiArrowRightLine } from "react-icons/ri";
import BorderGlow from "@/components/react-bits/BorderGlow";
import Particles from "@/components/react-bits/Particles";
import TrueFocus from "@/components/react-bits/TrueFocus";
import TextType from "@/components/react-bits/TextType";
import dynamic from "next/dynamic";

const VantaClouds = dynamic(() => import("@/components/vanta/VantaClouds"), { ssr: false });
const VantaClouds2 = dynamic(() => import("@/components/vanta/VantaClouds2"), { ssr: false });
const VantaTopology = dynamic(() => import("@/components/vanta/VantaTopology"), { ssr: false });
const VantaWaves = dynamic(() => import("@/components/vanta/VantaWaves"), { ssr: false });
const VantaBirds = dynamic(() => import("@/components/vanta/VantaBirds"), { ssr: false });
const VantaRings = dynamic(() => import("@/components/vanta/VantaRings"), { ssr: false });
const VantaNet = dynamic(() => import("@/components/vanta/VantaNet"), { ssr: false });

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
  vantaBackground?: "clouds" | "clouds2" | "topology" | "waves" | "birds" | "particles" | "rings" | "net";
};

function PageHeroTitle({ title }: { title: string }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <h1
      className="max-w-5xl break-words text-display-xl md:text-display-xxl font-light leading-tight text-white tracking-tight cursor-default"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <TrueFocus
        sentence={title}
        manualMode={isHovered}
        blurAmount={4}
        borderColor="#d4af37"
        glowColor="rgba(212, 175, 55, 0.4)"
        animationDuration={0.2}
        pauseBetweenAnimations={0.5}
      />
    </h1>
  );
}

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
    <section className="relative isolate overflow-hidden bg-black pt-28 text-white lg:pt-32 border-b border-white/5 min-h-[100vh] flex flex-col justify-center">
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
            speed={1.2}
            className="absolute inset-0 z-0 opacity-80"
          />
        )}
        {vantaBackground === "clouds2" && (
          <VantaClouds2
            speed={1.2}
            className="absolute inset-0 z-0 opacity-100"
          />
        )}
        {vantaBackground === "topology" && (
          <VantaTopology
            backgroundColor={0x000000}
            color={0xd4af37}
            className="absolute inset-0 z-0 opacity-80"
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
            className="absolute inset-0 z-0 opacity-80"
          />
        )}
        {vantaBackground === "rings" && (
          <VantaRings
            backgroundColor={0x000000}
            color={0xd4af37}
            backgroundAlpha={1.0}
            className="absolute inset-0 z-0 opacity-80"
          />
        )}
        {vantaBackground === "net" && (
          <VantaNet
            backgroundColor={0x000000}
            color={0xd4af37}
            points={12.0}
            maxDistance={22.0}
            spacing={16.0}
            showDots={true}
            backgroundAlpha={1.0}
            className="absolute inset-0 z-0 opacity-80"
          />
        )}
      </div>
      {/* Subtle gold radial background spot */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(212,175,55,0.08),transparent_28%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-black pointer-events-none" />

      <div className="section-shell relative z-10 grid min-h-[440px] items-center gap-12 pb-16 lg:min-h-[480px] lg:grid-cols-[1fr_0.82fr] lg:pb-24">
        <div>
          <PageHeroTitle title={title} />
          <div className="mt-6 max-w-xl text-body-lg font-light leading-relaxed text-white/50 min-h-[3em]">
            <TextType
              text={description}
              typingSpeed={20}
              loop={true}
              showCursor={true}
              cursorCharacter="|"
              cursorClassName="text-gold"
            />
          </div>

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
      </div>
    </section>
  );
}
