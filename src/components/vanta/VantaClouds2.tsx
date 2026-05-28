"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaClouds2Props {
  className?: string;
  backgroundColor?: number;
  skyColor?: number;
  cloudColor?: number;
  lightColor?: number;
  speed?: number;
  texturePath?: string;
}

export default function VantaClouds2({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0x0,
  skyColor = 0x1a3a4a,
  cloudColor = 0x334455,
  lightColor = 0xffffff,
  speed = 1.0,
  texturePath = "https://www.vantajs.com/gallery/noise.png",
}: VantaClouds2Props) {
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
          "vanta-clouds2-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.clouds2.min.js",
          () => !!(window as any).VANTA?.CLOUDS2
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.CLOUDS2) {
          effect = (window as any).VANTA.CLOUDS2({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundColor,
            skyColor,
            cloudColor,
            lightColor,
            speed,
            texturePath,
          });
        }
      } catch (err) {
        console.error("Vanta Clouds2 initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      if (effect) {
        effect.destroy();
      }
    };
  }, [backgroundColor, skyColor, cloudColor, lightColor, speed, texturePath]);

  return <div ref={containerRef} className={className} />;
}
