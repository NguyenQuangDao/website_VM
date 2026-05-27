"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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

export default function PillNav({ items, pathname, isLightText = false, onNavigate }: PillNavProps) {
  return (
    <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.065] p-1 backdrop-blur-md lg:flex">
      {items.map((item) => {
        const active = isActiveRoute(pathname, item.href);

        return (
          <Link
            className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${
              active
                ? isLightText
                  ? "text-navy"
                  : "text-navy"
                : isLightText
                  ? "text-white/76 hover:text-white"
                  : "text-navy/70 hover:text-navy"
            }`}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            {active ? (
              <motion.span
                className="absolute inset-0 rounded-full bg-gold shadow-[0_8px_24px_rgba(255,182,6,0.28)]"
                layoutId="vinmoc-nav-pill"
                transition={{ type: "spring", stiffness: 360, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
