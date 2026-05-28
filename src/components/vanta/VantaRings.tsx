"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaRingsProps {
  className?: string;
  backgroundColor?: number;
  color?: number;
  backgroundAlpha?: number;
}

export default function VantaRings({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0x000000,
  color = 0xd4af37,
  backgroundAlpha = 1.0,
}: VantaRingsProps) {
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
          "vanta-rings-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.rings.min.js",
          () => !!(window as any).VANTA?.RINGS
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.RINGS) {
          effect = (window as any).VANTA.RINGS({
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
            backgroundAlpha,
          });
        }
      } catch (err) {
        console.error("Vanta Rings initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      if (effect) {
        effect.destroy();
      }
    };
  }, [backgroundColor, color, backgroundAlpha]);

  return <div ref={containerRef} className={className} />;
}
