"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { RiArrowRightLine, RiCloseLine, RiMenuLine } from "react-icons/ri";
import PillNav from "@/components/react-bits/PillNav";
import { navItems } from "@/lib/site-data";

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const lightText = !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setIsScrolled(current > 40);
      setIsVisible(!(current > lastScrollY.current && current > 180));
      lastScrollY.current = current;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 h-20 transition-all duration-300 ${
          isScrolled ? "border-b border-black/5 bg-white/88 shadow-sm backdrop-blur-xl" : "bg-transparent"
        }`}
        animate={{ y: isVisible ? 0 : -84 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-6">
          <Link aria-label="VINMOC home" className="flex items-center gap-3" href="/">
            <motion.span
              aria-hidden
              className="h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_rgba(255,182,6,0.6)]"
              animate={{ scale: [1, 1.22, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className={`font-heading text-2xl font-black leading-none transition-colors ${lightText ? "text-white" : "text-ink-heading"}`}>
              VINMOC
            </span>
          </Link>

          <PillNav isLightText={lightText} items={navItems} pathname={pathname} />

          <div className="flex items-center gap-3">
            <Link
              className="hidden h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-black text-navy shadow-[0_10px_30px_rgba(255,182,6,0.28)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
              href="/contact"
            >
              Book a Meeting
              <RiArrowRightLine aria-hidden size={16} />
            </Link>
            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                lightText ? "border-white/20 text-white hover:bg-white/10" : "border-black/10 text-navy hover:bg-black/5"
              }`}
              onClick={() => setIsMenuOpen((value) => !value)}
              type="button"
            >
              {isMenuOpen ? <RiCloseLine aria-hidden size={24} /> : <RiMenuLine aria-hidden size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen ? (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-navy-deep/74 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.aside
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-sm flex-col justify-between bg-white p-6 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 230 }}
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-black/5 pb-5">
                  <Link className="flex items-center gap-3" href="/" onClick={() => setIsMenuOpen(false)}>
                    <span className="h-3 w-3 rounded-full bg-gold" />
                    <span className="font-heading text-xl font-black text-navy">VINMOC</span>
                  </Link>
                  <button
                    aria-label="Close menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-navy hover:bg-black/5"
                    onClick={() => setIsMenuOpen(false)}
                    type="button"
                  >
                    <RiCloseLine aria-hidden size={22} />
                  </button>
                </div>
                <nav className="space-y-2">
                  {navItems.map((item, index) => {
                    const active = isActiveRoute(pathname, item.href);

                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.035 }}
                      >
                        <Link
                          className={`block rounded-[16px] px-4 py-3 font-heading text-base font-bold transition-colors ${
                            active ? "bg-gold text-navy" : "text-navy/72 hover:bg-navy/5 hover:text-navy"
                          }`}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
              <div className="border-t border-black/5 pt-6">
                <Link className="flex h-12 w-full items-center justify-center gap-2 rounded-[16px] bg-gold text-sm font-black text-navy" href="/contact" onClick={() => setIsMenuOpen(false)}>
                  Book a Meeting
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
