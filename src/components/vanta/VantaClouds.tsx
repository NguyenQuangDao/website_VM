"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaCloudsProps {
  className?: string;
  backgroundColor?: number;
  skyColor?: number;
  cloudColor?: number;
  cloudShadowColor?: number;
  sunColor?: number;
  sunGlareColor?: number;
  sunlightColor?: number;
  speed?: number;
}

export default function VantaClouds({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0xffffff,
  skyColor = 0x68b0d8,
  cloudColor = 0xd3e2e2,
  cloudShadowColor = 0x183747,
  sunColor = 0xff9900,
  sunGlareColor = 0xff6600,
  sunlightColor = 0xff9900,
  speed = 1.0,
}: VantaCloudsProps) {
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
          "vanta-clouds-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.clouds.min.js",
          () => !!(window as any).VANTA?.CLOUDS
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.CLOUDS) {
          effect = (window as any).VANTA.CLOUDS({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundColor,
            skyColor,
            cloudColor,
            cloudShadowColor,
            sunColor,
            sunGlareColor,
            sunlightColor,
            speed,
          });
        }
      } catch (err) {
        console.error("Vanta Clouds initialization failed:", err);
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
    skyColor,
    cloudColor,
    cloudShadowColor,
    sunColor,
    sunGlareColor,
    sunlightColor,
    speed,
  ]);

  return <div ref={containerRef} className={className} />;
}
