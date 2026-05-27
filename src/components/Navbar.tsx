"use client";

import { useEffect, useState } from "react";
import { Link } from "@heroui/react";
import { RiArrowRightLine, RiCloseLine, RiMenuLine } from "react-icons/ri";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" }, // Updated to anchor for single-page scrolling or routing
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Team", href: "#team" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if background should be scrolled (glass style)
      setIsScrolled(currentScrollY > 50);

      // Determine visibility (hide on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false); // scrolling down
      } else {
        setIsVisible(true); // scrolling up
      }
      
      setLastScrollY(currentScrollY);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Adjust scroll destination for smooth anchors
  const handleNavClick = (e: React.MouseEvent<any>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        setIsMenuOpen(false);
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm" 
            : "bg-transparent"
        }`}
        animate={{ y: isVisible ? 0 : -80 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
          {/* Logo Brand */}
          <Link 
            aria-label="VINMOC home" 
            className="flex items-center gap-2" 
            href="/"
            onClick={(e) => handleNavClick(e, "#top")}
          >
            <motion.span 
              className="h-3 w-3 rounded-full bg-gold"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <span className={`font-heading text-2xl font-bold leading-none transition-colors duration-300 ${
              isScrolled || pathname !== "/" ? "text-ink-heading" : "text-white"
            }`}>
              VINMOC
            </span>
          </Link>

          {/* Desktop Nav List */}
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => {
              // Simple active logic for anchors or pathname
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  className={`group relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                    isActive 
                      ? "text-gold" 
                      : isScrolled || pathname !== "/" 
                        ? "text-navy/80 hover:text-gold" 
                        : "text-white/80 hover:text-gold"
                  }`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                  {/* Underline Indicator */}
                  <span className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gold transition-transform duration-300 origin-center ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              className="hidden sm:inline-flex items-center justify-center bg-gold text-navy font-bold h-11 px-6 rounded-full shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:scale-102 hover:brightness-105 transition-all duration-300 text-sm select-none"
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
            >
              Contact Us
              <RiArrowRightLine aria-hidden size={16} className="ml-1.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${
                isScrolled || pathname !== "/"
                  ? "border-black/10 text-navy hover:bg-black/5"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop blur */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Drawer menu */}
            <motion.div
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-sm bg-white p-6 shadow-2xl lg:hidden flex flex-col justify-between"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between border-b border-black/5 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-gold" />
                    <span className="font-heading text-xl font-bold text-navy">VINMOC</span>
                  </div>
                  <button
                    aria-label="Close menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 text-navy hover:bg-black/5"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <RiCloseLine size={22} />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-2">
                  {navItems.map((item, idx) => {
                    const isActive = pathname === item.href;
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link
                          className={`block w-full rounded-xl px-4 py-3 text-base font-bold transition-all ${
                            isActive
                              ? "text-gold bg-gold/5"
                              : "text-navy/80 hover:bg-black/5 hover:text-gold"
                          }`}
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom CTA */}
              <div className="border-t border-black/5 pt-6 mt-6">
                <Link
                  className="w-full flex items-center justify-center bg-gold text-navy font-bold h-12 rounded-xl text-base select-none"
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                >
                  Contact Us
                  <RiArrowRightLine aria-hidden size={18} className="ml-1.5" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}