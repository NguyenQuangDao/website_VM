"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltedCardProps {
  imageSrc: string;
  altText?: string;
  captionText?: string;
  containerHeight?: string;
  containerWidth?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  showTooltip?: boolean;
  overlayContent?: React.ReactNode;
  children?: React.ReactNode;
}

export default function TiltedCard({
  imageSrc,
  altText = "Tilted Card",
  captionText,
  containerHeight = "300px",
  containerWidth = "100%",
  rotateAmplitude = 12,
  scaleOnHover = 1.05,
  showTooltip = false,
  overlayContent,
  children,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for tracking cursor relative positions (-0.5 to 0.5)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Smooth springs for rotation and translation
  const springConfig = { damping: 25, stiffness: 180, mass: 0.8 };
  const rotateX = useSpring(useTransform(y, [0, 1], [rotateAmplitude, -rotateAmplitude]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-rotateAmplitude, rotateAmplitude]), springConfig);

  // Light flare effect position
  const flareX = useTransform(x, [0, 1], ["0%", "100%"]);
  const flareY = useTransform(y, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate cursor position relative to the element (from 0 to 1)
    const relativeX = (e.clientX - rect.left) / rect.width;
    const relativeY = (e.clientY - rect.top) / rect.height;
    
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset to center smoothly
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      className="relative flex items-center justify-center"
      ref={cardRef}
      style={{
        height: containerHeight,
        width: containerWidth,
        perspective: "1000px",
      }}
    >
      <motion.div
        className="relative h-full w-full overflow-hidden rounded-[24px] border border-black/5 bg-[#181d2c] shadow-card transition-shadow duration-300"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: isHovered ? scaleOnHover : 1,
          transformStyle: "preserve-3d",
          boxShadow: isHovered 
            ? "0 30px 60px rgba(0, 0, 0, 0.25), 0 0 20px rgba(255, 182, 6, 0.1)" 
            : "0 10px 30px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* Glow Flare Overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-overlay transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.35 : 0,
            background: `radial-gradient(circle 180px at ${flareX} ${flareY}, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 80%)`,
          }}
        />

        {/* Golden Glow Border Overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-15 rounded-[24px] border border-gold/20 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
          }}
        />

        {/* Card Main Image */}
        {imageSrc && (
          <Image
            alt={altText}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover transition-filter duration-300"
            src={imageSrc}
            style={{
              filter: isHovered ? "brightness(0.9) contrast(1.05)" : "brightness(0.85)",
            }}
          />
        )}

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Overlay Content */}
        {overlayContent && (
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
            {overlayContent}
          </div>
        )}

        {/* Children content (flexible layout) */}
        {children && (
          <div className="absolute inset-0 z-20 flex flex-col justify-between p-6">
            {children}
          </div>
        )}

        {/* Interactive Floating Info Text (Caption) */}
        {captionText && (
          <motion.div
            className="absolute bottom-4 left-4 right-4 z-20 rounded-xl bg-black/60 p-3 backdrop-blur-md"
            style={{
              transform: "translateZ(30px)",
            }}
          >
            <p className="text-center text-xs font-semibold text-white">{captionText}</p>
          </motion.div>
        )}
      </motion.div>

      {/* Floating Tooltip Indicator */}
      {showTooltip && isHovered && (
        <motion.div
          className="pointer-events-none absolute z-30 rounded-lg bg-gold px-3 py-1.5 text-xs font-bold text-black shadow-lg"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={{
            top: "10px",
            right: "10px",
          }}
        >
          ✦ Interactive 3D
        </motion.div>
      )}
    </div>
  );
}
