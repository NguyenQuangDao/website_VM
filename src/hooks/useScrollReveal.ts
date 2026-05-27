"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = ".reveal";

export function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        element.classList.add("visible");
      });
      return;
    }

    const observedElements = new WeakSet<Element>();
    let frameId: number | null = null;

    const isElementInRevealRange = (element: Element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      return rect.top <= viewportHeight * 0.85;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const observeRevealElements = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        if (isElementInRevealRange(element)) {
          element.classList.add("visible");
          return;
        }

        if (!observedElements.has(element)) {
          observedElements.add(element);
          observer.observe(element);
        }
      });
    };

    const scheduleRevealCheck = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        observeRevealElements();
      });
    };

    observeRevealElements();
    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck);

    const mutationObserver = new MutationObserver(observeRevealElements);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleRevealCheck);
      window.removeEventListener("resize", scheduleRevealCheck);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
