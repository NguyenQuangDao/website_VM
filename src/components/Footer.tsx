"use client";

import Link from "next/link";
import {
  RiArrowRightSLine,
  RiFacebookCircleLine,
  RiGlobalLine,
  RiLinkedinBoxLine,
  RiSendPlaneLine,
  RiYoutubeLine
} from "react-icons/ri";
import { partners } from "@/lib/site-data";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinBoxLine, href: "#" },
  { label: "Facebook", icon: RiFacebookCircleLine, href: "#" },
  { label: "YouTube", icon: RiYoutubeLine, href: "#" },
  { label: "Website", icon: RiGlobalLine, href: "https://vinmoc.com" }
];

export default function Footer() {
  const { t } = useTranslation();

  const linkGroups = [
    {
      title: t("nav.company", "Company"),
      links: [
        { label: t("nav.about"), href: "/about" },
        { label: t("nav.team", "Đội ngũ"), href: "/about#team" },
        { label: t("nav.career"), href: "/career" },
        { label: t("nav.contact"), href: "/contact" }
      ]
    },
    {
      title: t("nav.services"),
      links: [
        { label: t("data.services.investment-consulting.title"), href: "/services" },
        { label: t("data.services.investment-coaching.title"), href: "/services" },
        { label: t("data.services.financial-technology.title"), href: "/services" },
        { label: t("nav.book_meeting"), href: "/contact" }
      ]
    },
    {
      title: t("nav.ecosystem"),
      links: [
        { label: t("data.products.0.name", "ebila.net"), href: "/services#ecosystem" },
        { label: t("data.products.1.name", "ebila.ai"), href: "/services#ecosystem" },
        { label: t("data.products.2.name", "Cashching"), href: "/services#ecosystem" },
        { label: t("data.products.3.name", "Tối đa hoá lợi nhuận"), href: "/services#ecosystem" }
      ]
    },
    {
      title: t("blog.hero_stat", "Resources"),
      links: [
        { label: t("nav.blog"), href: "/blog" },
        { label: t("blog.listing_label", "Events"), href: "/blog" },
        { label: "FAQ", href: "/services" },
        { label: "Security", href: "/about" }
      ]
    }
  ];

  return (
    <footer className="bg-black text-white border-t border-white/5">
      <div className="border-b border-white/5 py-6">
        <div className="section-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {partners.map((partner) => (
            <span className="font-heading text-caption font-light uppercase tracking-[0.15em] text-white/30" key={partner}>
              {partner}
            </span>
          ))}
        </div>
      </div>

      <div className="section-shell py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr_1fr]">
          <div>
            <Link className="flex items-center gap-3" href="/">
              <Image
                src="/images/logo/Logo_tren_nen_den.png"
                alt="VINMOC Logo"
                width={200}
                height={100}
                className="w-[200px] object-contain"
                style={{ height: "auto" }}
              />
            </Link>
            <p className="mt-5 max-w-sm text-body-md font-light leading-7 text-white/50">
              {t("hero.description")}
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors hover:border-gold hover:text-gold"
                    href={social.href}
                    key={social.label}
                    rel="noopener noreferrer"
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <Icon aria-hidden size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h4 className="font-heading text-body-lg font-normal text-white">{group.title}</h4>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link className="group inline-flex items-center gap-1 text-body-md font-light text-white/40 transition-colors hover:text-gold" href={link.href}>
                        <RiArrowRightSLine aria-hidden className="text-white/20 transition-colors group-hover:text-gold" size={14} />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-heading text-body-lg font-normal text-white">{t("footer.stay_updated")}</h4>
            <p className="mt-5 text-body-md font-light leading-7 text-white/50">{t("footer.stay_updated_desc")}</p>
            <div className="mt-4 flex gap-2">
              <input
                aria-label="Email subscription"
                className="h-11 w-full rounded-full border border-white/10 bg-white/[0.03] px-4 text-body-md text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold"
                placeholder={t("footer.email_placeholder")}
                type="email"
              />
              <button aria-label="Subscribe to newsletter" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-black transition-transform hover:scale-105" type="button">
                <RiSendPlaneLine aria-hidden size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-caption font-light text-white/30">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}


