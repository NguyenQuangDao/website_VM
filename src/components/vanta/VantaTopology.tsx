"use client";

import { useEffect, useRef } from "react";
import { loadScript } from "./loader";

interface VantaTopologyProps {
  className?: string;
  backgroundColor?: number;
  color?: number;
}

export default function VantaTopology({
  className = "absolute inset-0 z-0 pointer-events-none",
  backgroundColor = 0x191919,
  color = 0x0077ff,

}: VantaTopologyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let effect: any = null;
    let isMounted = true;

    const initVanta = async () => {
      try {
        await loadScript(
          "p5-js-script",
          "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js",
          () => !!(window as any).p5
        );

        await loadScript(
          "vanta-topology-script",
          "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.topology.min.js",
          () => !!(window as any).VANTA?.TOPOLOGY
        );

        if (isMounted && containerRef.current && (window as any).VANTA?.TOPOLOGY) {
          effect = (window as any).VANTA.TOPOLOGY({
            el: containerRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundColor,
            color,
          });
        }
      } catch (err) {
        console.error("Vanta Topology initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      if (effect) {
        effect.destroy();
      }
    };
  }, [backgroundColor, color]);

  return <div ref={containerRef} className={className} />;
}
