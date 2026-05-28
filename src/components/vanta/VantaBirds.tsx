"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaBirdsProps {
  className?: string;
  backgroundColor?: number;
  color1?: number;
  color2?: number;
  quantity?: number;
  birdSize?: number;
  wingSpan?: number;
  speedLimit?: number;
  separation?: number;
  alignment?: number;
  cohesion?: number;
  backgroundAlpha?: number;
}

export default function VantaBirds({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0x07182f,
  color1 = 0xd4af37,
  color2 = 0xb8901c,
  quantity = 5.0,
  birdSize = 1.0,
  wingSpan = 30.0,
  speedLimit = 5.0,
  separation = 20.0,
  alignment = 20.0,
  cohesion = 20.0,
  backgroundAlpha = 1.0,
}: VantaBirdsProps) {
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
          "vanta-birds-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.birds.min.js",
          () => !!(window as any).VANTA?.BIRDS
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.BIRDS) {
          effect = (window as any).VANTA.BIRDS({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            backgroundColor,
            color1,
            color2,
            colorMode: "varianceGradient",
            birdSize,
            wingSpan,
            speedLimit,
            separation,
            alignment,
            cohesion,
            quantity,
            backgroundAlpha,
          });
        }
      } catch (err) {
        console.error("Vanta Birds initialization failed:", err);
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
    color1,
    color2,
    quantity,
    birdSize,
    wingSpan,
    speedLimit,
    separation,
    alignment,
    cohesion,
    backgroundAlpha,
  ]);

  return <div ref={containerRef} className={className} />;
}
