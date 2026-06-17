"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { RiArrowRightLine, RiCloseLine, RiMenuLine, RiTranslate2 } from "react-icons/ri";
import PillNav from "@/components/react-bits/PillNav";
import { navItems } from "@/lib/site-data";
import { useTranslation } from "react-i18next";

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
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  // Always use light text because the overall theme background is black #000
  const lightText = true;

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

  const toggleLanguage = () => {
    const nextLang = currentLang.startsWith("vi") ? "en" : "vi";
    i18n.changeLanguage(nextLang);
  };

  const translatedNavItems = navItems.map((item) => ({
    ...item,
    label: t(`nav.${item.href === "/" ? "home" : item.href.slice(1)}`)
  }));

  return (
    <>
      <motion.header
        className={`inset-0 bg-gradient-to-b from-black via-black/90 to-black fixed inset-x-0 top-0 z-50 h-20 transition-all duration-300 ${isScrolled ? "border-b border-white/5 bg-black/80 shadow-md backdrop-blur-xl" : "bg-transparent"
          }`}
        animate={{ y: isVisible ? 0 : -84 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-6">
          <Link aria-label="VINMOC home" className="flex items-center gap-3" href="/">
            <Image
              src="/images/logo/Logo_tren_nen_den.png"
              alt="VINMOC Logo"
              width={150}
              height={60}
              priority
              className="w-[150px] h-auto object-contain"
            />
          </Link>

          <PillNav isLightText={lightText} items={translatedNavItems} pathname={pathname} />

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="hidden sm:flex h-10 px-3 flex items-center justify-center rounded-full border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-caption font-light uppercase tracking-wider text-white gap-1.5 cursor-pointer"
              aria-label="Switch Language"
            >
              <RiTranslate2 className="text-gold" size={16} />
              <span className={currentLang.startsWith("vi") ? "text-gold font-normal" : "text-white/40"}>VI</span>
              <span className="text-white/20">|</span>
              <span className={currentLang.startsWith("en") ? "text-gold font-normal" : "text-white/40"}>EN</span>
            </button>

            <Link
              className="hidden h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 text-button-sm font-normal text-black shadow-[0_4px_16px_rgba(212,175,55,0.15)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
              href="/contact"
            >
              {t("nav.book_meeting")}
              <RiArrowRightLine aria-hidden size={16} />
            </Link>
            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:bg-white/5 lg:hidden"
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
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.aside
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[500px] bg-black/95 shadow-[0_0_50px_rgba(0,0,0,0.8)] lg:hidden border-l border-white/10 backdrop-blur-2xl overflow-hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
            >
              {/* Decorative Ambient Glow Blobs */}
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)] pointer-events-none blur-3xl rounded-full z-0" />
              <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none blur-3xl rounded-full z-0" />

              <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-8">
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-8">
                    <Link className="flex items-center gap-3" href="/" onClick={() => setIsMenuOpen(false)}>
                      <Image
                        src="/images/logo/Logo_tren_nen_den.png"
                        alt="VINMOC Logo"
                        width={120}
                        height={48}
                        className="w-[120px] h-auto object-contain"
                      />
                    </Link>
                    <button
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:bg-white/5 cursor-pointer transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                      type="button"
                    >
                      <RiCloseLine aria-hidden size={22} />
                    </button>
                  </div>

                  {/* Navigation Links */}
                  <nav className="space-y-4">
                    {translatedNavItems.map((item, index) => {
                      const active = isActiveRoute(pathname, item.href);
                      const isServices = item.href === "/services";

                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.04 }}
                          className="flex flex-col gap-1"
                        >
                          <Link
                            className={`group flex items-center justify-between px-2 py-1 text-heading-md font-light tracking-wide transition-all ${active ? "text-gold pl-2" : "text-white/60 hover:text-white hover:pl-2"
                              }`}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-micro text-gold/40 tracking-wider">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span>{item.label}</span>
                            </div>
                            {active && (
                              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_#d4af37,0_0_15px_#d4af37]" />
                            )}
                          </Link>

                          {isServices && (
                            <div className="pl-9 flex flex-col gap-2.5 border-l border-white/5 ml-4 mt-1">
                              {[
                                { label: t("nav.services_overview"), href: "/services" },
                                { label: t("nav.services_finance"), href: "/services/finance" },
                                { label: t("nav.services_tech"), href: "/services/tech" },
                              ].map((subItem) => {
                                const subActive = pathname === subItem.href;
                                return (
                                  <Link
                                    key={subItem.href}
                                    href={subItem.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`text-body-md font-light py-0.5 transition-all hover:pl-1 ${subActive ? "text-gold font-normal" : "text-white/40 hover:text-white"
                                      }`}
                                  >
                                    {subItem.label}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* Footer section of menu */}
                <div className="border-t border-white/10 pt-6 mt-6 space-y-6">
                  {/* Additional Contact details */}
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div>
                      <p className="text-micro font-mono uppercase tracking-widest text-white/30">Email</p>
                      <a href="mailto:support@vinmoc.com" className="text-body-md font-light text-white/60 hover:text-gold transition-colors">
                        support@vinmoc.com
                      </a>
                    </div>
                    <div>
                      <p className="text-micro font-mono uppercase tracking-widest text-white/30">Hotline</p>
                      <a href="tel:+84862421919" className="text-body-md font-light text-white/60 hover:text-gold transition-colors">
                        +84 86242 1919
                      </a>
                    </div>
                  </div>

                  {/* Actions & Language Selector inside drawer */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Mobile Switch Language */}
                    <button
                      onClick={toggleLanguage}
                      className="h-12 px-4 flex items-center justify-center rounded-full border border-white/10 hover:border-gold/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-caption font-light uppercase tracking-wider text-white gap-2 cursor-pointer w-full sm:w-auto"
                      aria-label="Switch Language"
                    >
                      <RiTranslate2 className="text-gold" size={16} />
                      <span className={currentLang.startsWith("vi") ? "text-gold font-normal" : "text-white/40"}>VI</span>
                      <span className="text-white/25">|</span>
                      <span className={currentLang.startsWith("en") ? "text-gold font-normal" : "text-white/40"}>EN</span>
                    </button>

                    <Link
                      className="flex h-12 p-2 flex-1 items-center justify-center gap-2 rounded-full bg-gold text-button-sm font-normal text-black hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_16px_rgba(212,175,55,0.15)]"
                      href="/contact"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {t("nav.book_meeting")}
                      <RiArrowRightLine aria-hidden size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

