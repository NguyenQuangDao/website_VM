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

export default function PillNav({ items, pathname, onNavigate }: PillNavProps) {
  return (
    <nav className="hidden items-center gap-1 rounded-3xl border border-white/5 bg-white/[0.03] p-2 backdrop-blur-md lg:flex" style={{
      boxShadow: "0 0 20px rgba(212, 175, 55, 0.05),0 0 60px rgba(212, 175, 55, 0.03),0 0 120px rgba(212, 175, 55, 0.12)"
    }}>
      {items.map((item) => {
        const active = isActiveRoute(pathname, item.href);

        return (
          <Link
            className={`relative rounded-2xl px-4 py-2 text-button-sm font-normal tracking-wide transition-colors ${active
              ? "text-black"
              : "text-white/60 hover:text-white"
              }`}
            href={item.href}
            key={item.href}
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
        );
      })}
    </nav>
  );
}
