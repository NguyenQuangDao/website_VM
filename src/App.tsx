"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { Button, HeroUIProvider, Skeleton } from "@heroui/react";
import { RiArrowUpLine } from "react-icons/ri";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Stats = lazy(() => import("@/components/Stats"));
const About = lazy(() => import("@/components/About"));
const Services = lazy(() => import("@/components/Services"));
const Portfolio = lazy(() => import("@/components/Portfolio"));
const Team = lazy(() => import("@/components/Team"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

function SectionFallback() {
  return (
    <div className="section-shell py-16">
      <Skeleton className="neu-raised h-72 rounded-[28px]" />
    </div>
  );
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useScrollReveal();

  useEffect(() => {
    let timeoutId: number | null = null;

    const handleScroll = () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }

      timeoutId = window.setTimeout(() => {
        setShowBackToTop(window.scrollY > 400);
      }, 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <HeroUIProvider>
      <div className="min-h-screen bg-[#E8EDF2]">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<SectionFallback />}>
            <Stats />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <About />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Services />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Portfolio />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Team />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Testimonials />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {showBackToTop ? (
          <Button
            aria-label="Back to top"
            className="neu-btn-primary glow-pulse fixed bottom-6 right-6 z-50 h-12 w-12 min-w-12 sm:bottom-8 sm:right-8"
            isIconOnly
            radius="full"
            onPress={scrollToTop}
          >
            <RiArrowUpLine aria-hidden color="white" size={20} />
          </Button>
        ) : null}
      </div>
    </HeroUIProvider>
  );
}
