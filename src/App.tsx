"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { Skeleton } from "@heroui/react";
import { RiArrowUpLine } from "react-icons/ri";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Stats = lazy(() => import("@/components/Stats"));
const About = lazy(() => import("@/components/About"));
const WhyChooseUs = lazy(() => import("@/components/WhyChooseUs"));
const Services = lazy(() => import("@/components/Services"));
const Ecosystem = lazy(() => import("@/components/Ecosystem"));
const ProcessSteps = lazy(() => import("@/components/ProcessSteps"));
const Portfolio = lazy(() => import("@/components/Portfolio"));
const Team = lazy(() => import("@/components/Team"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Partners = lazy(() => import("@/components/Partners"));
const SecurityCertificates = lazy(() => import("@/components/SecurityCertificates"));
const FAQ = lazy(() => import("@/components/FAQ"));
const BlogPreview = lazy(() => import("@/components/BlogPreview"));
const GlobalCTA = lazy(() => import("@/components/GlobalCTA"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

function SectionFallback() {
  return (
    <div className="section-shell py-16">
      <Skeleton className="h-72 rounded-[20px]" />
    </div>
  );
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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

      // Scroll progress
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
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
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="min-h-screen bg-white">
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
            <WhyChooseUs />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Services />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Ecosystem />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ProcessSteps />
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
            <Partners />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <SecurityCertificates />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <FAQ />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <BlogPreview />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <GlobalCTA />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {showBackToTop ? (
          <button
            aria-label="Back to top"
            className="btn-gold fixed bottom-6 right-6 z-50 h-12 w-12 min-w-12 sm:bottom-8 sm:right-8 flex items-center justify-center rounded-full transition-all"
            onClick={scrollToTop}
          >
            <RiArrowUpLine aria-hidden color="#242e45" size={20} />
          </button>
        ) : null}
      </div>
    </>
  );
}