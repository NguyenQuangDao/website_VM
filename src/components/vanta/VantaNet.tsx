"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaNetProps {
  className?: string;
  backgroundColor?: number;
  color?: number;
  points?: number;
  maxDistance?: number;
  spacing?: number;
  showDots?: boolean;
  backgroundAlpha?: number;
}

export default function VantaNet({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0x000000,
  color = 0xd4af37,
  points = 10.0,
  maxDistance = 20.0,
  spacing = 15.0,
  showDots = true,
  backgroundAlpha = 1.0,
}: VantaNetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let effect: any = null;
    let isMounted = true;

    const initVanta = async () => {
      try {
        await loadScript(
          "three-js-script",
          "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js",
          () => !!(window as any).THREE
        );

        await loadScript(
          "vanta-net-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js",
          () => !!(window as any).VANTA?.NET
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.NET) {
          effect = (window as any).VANTA.NET({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            backgroundColor,
            color,
            points,
            maxDistance,
            spacing,
            showDots,
            backgroundAlpha,
          });
        }
      } catch (err) {
        console.error("Vanta Net initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      if (effect) {
        effect.destroy();
      }
    };
  }, [
    backgroundColor,
    color,
    points,
    maxDistance,
    spacing,
    showDots,
    backgroundAlpha,
  ]);

  return <div ref={containerRef} className={className} />;
}
