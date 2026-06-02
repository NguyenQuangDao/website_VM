"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { NavItem } from "@/lib/site-data";

type PillNavProps = {
  items: NavItem[];
  pathname: string;
  isLightText?: boolean;
  onNavigate?: () => void;
};

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function PillNav({ items, pathname, onNavigate }: PillNavProps) {
  const { t } = useTranslation();
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  const servicesSubItems = [
    { label: t("nav.services_overview"), href: "/services" },
    { label: t("nav.services_finance"), href: "/services/finance" },
    { label: t("nav.services_tech"), href: "/services/tech" },
  ];

  return (
    <nav className="hidden items-center gap-1 rounded-3xl border border-white/5 bg-white/[0.03] p-2 backdrop-blur-md lg:flex" style={{
      boxShadow: "0 0 20px rgba(212, 175, 55, 0.05),0 0 60px rgba(212, 175, 55, 0.03),0 0 120px rgba(212, 175, 55, 0.12)"
    }}>
      {items.map((item) => {
        const active = isActiveRoute(pathname, item.href);
        const isServices = item.href === "/services";

        return (
          <div
            key={item.href}
            className="relative"
            onMouseEnter={isServices ? () => setIsServicesHovered(true) : undefined}
            onMouseLeave={isServices ? () => setIsServicesHovered(false) : undefined}
          >
            <Link
              className={`relative block rounded-2xl px-4 py-2 text-button-sm font-normal tracking-wide transition-colors ${active
                ? "text-black"
                : "text-white/60 hover:text-white"
                }`}
              href={item.href}
              onClick={onNavigate}
            >
              {active ? (
                <motion.span
                  className="absolute inset-0 rounded-3xl bg-gold shadow-[0_4px_16px_rgba(212,175,55,0.2)]"
                  layoutId="vinmoc-nav-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 34 }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </Link>

            {isServices && (
              <AnimatePresence>
                {isServicesHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-48 rounded-2xl border border-white/10 bg-black/90 p-2 backdrop-blur-md shadow-[0_10px_30px_rgba(212,175,55,0.08)] z-50 flex flex-col gap-1"
                  >
                    {servicesSubItems.map((subItem) => {
                      const subActive = pathname === subItem.href;
                      return (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={() => {
                            setIsServicesHovered(false);
                            if (onNavigate) onNavigate();
                          }}
                          className={`rounded-xl px-4 py-2.5 text-button-sm font-light tracking-wide transition-all ${
                            subActive
                              ? "text-gold bg-white/[0.04]"
                              : "text-white/60 hover:text-gold hover:bg-white/[0.02]"
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </nav>
  );
}
