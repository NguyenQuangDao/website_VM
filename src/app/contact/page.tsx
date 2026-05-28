"use client";

import Link from "next/link";
import { RiArrowRightLine, RiGlobalLine, RiMailLine, RiMapPinLine, RiPhoneLine } from "react-icons/ri";
import ContactForm from "@/components/shared/ContactForm";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { useTranslation } from "react-i18next";

const channels = [
  { key: "vietnam", icon: RiMapPinLine },
  { key: "international", icon: RiGlobalLine },
  { key: "email", icon: RiMailLine },
  { key: "booking", icon: RiPhoneLine }
] as const;

export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t("nav.contact")} | VINMOC Group</title>
      <meta name="description" content={t("contact.hero_desc")} />

      <PageHero
        title={t("contact.hero_title")}
        description={t("contact.hero_desc")}
        primaryLabel={t("contact.hero_btn_form")}
        primaryHref="https://vinmoc.com/corporate/contact/"
        secondaryLabel={t("blog.hero_btn_services")}
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80"
        stat={{ value: "24", label: t("contact.hero_stat") }}
        vantaBackground="net"
      />

      {/* Contact Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.74fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              label={t("contact.info_label")}
              title={
                <>
                  {t("contact.info_title")}
                  <span className="gradient-text">{t("contact.info_title_span")}</span>
                </>
              }
              description={t("contact.info_desc")}
            />
            
            {/* Contact Channels Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all" key={channel.key}>
                    <Icon aria-hidden className="text-gold" size={24} />
                    <h3 className="mt-4 text-heading-sm font-normal text-white">
                      {t(`contact.channels.${channel.key}.label`)}
                    </h3>
                    <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">
                      {t(`contact.channels.${channel.key}.desc`)}
                    </p>
                  </BorderGlow>
                );
              })}
            </div>
            
            <Link
              className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3"
              href="https://vinmoc.com/corporate/contact/"
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("contact.corporate_btn")}
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>
          
          <ContactForm />
        </div>
      </section>
    </>
  );
}
