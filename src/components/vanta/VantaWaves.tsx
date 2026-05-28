"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaWavesProps {
  className?: string;
  color?: number;
  shininess?: number;
  waveHeight?: number;
  waveSpeed?: number;
  zoom?: number;
  backgroundAlpha?: number;
}

export default function VantaWaves({
  className = "absolute inset-0 z-0 pointer-events-none",
  color = 0x576269, // Hex for 5726825
  shininess = 30.0,
  waveHeight = 15.0,
  waveSpeed = 1.0,
  zoom = 1.0,
  backgroundAlpha = 1.0,
}: VantaWavesProps) {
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
          "vanta-waves-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js",
          () => !!(window as any).VANTA?.WAVES
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.WAVES) {
          effect = (window as any).VANTA.WAVES({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color,
            shininess,
            waveHeight,
            waveSpeed,
            zoom,
            backgroundAlpha,
          });
        }
      } catch (err) {
        console.error("Vanta Waves initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      if (effect) {
        effect.destroy();
      }
    };
  }, [color, shininess, waveHeight, waveSpeed, zoom, backgroundAlpha]);

  return <div ref={containerRef} className={className} />;
}
