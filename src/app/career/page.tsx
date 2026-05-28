"use client";

import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiCheckLine, RiMapPinLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { culturePoints, jobs } from "@/lib/site-data";
import { useTranslation } from "react-i18next";

const benefits = ["Tinh thần học tập liên tục", "Tư duy hệ thống", "Đổi mới bằng công nghệ", "Đồng hành cùng cộng đồng"];

export default function CareerPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t("nav.career")} | VINMOC Group</title>
      <meta name="description" content="Cơ hội nghề nghiệp và talent pool tại VINMOC Group." />

      <PageHero
        title={t("career.hero_title")}
        description={t("career.hero_desc")}
        primaryLabel={t("career.hero_btn_open")}
        primaryHref="/contact"
        secondaryLabel={t("career.hero_btn_contact")}
        secondaryHref="/contact"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
        stat={{ value: "3", label: t("career.hero_stat") }}
        vantaBackground="rings"
      />

      {/* Working Culture Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            label={t("career.culture_label")}
            title={
              <>
                {t("career.culture_title")}<span className="gradient-text">{t("career.culture_title_span")}</span>
              </>
            }
            description={t("career.culture_desc")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {culturePoints.slice(0, 4).map((point, idx) => (
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 transition-all" key={point}>
                <RiCheckLine aria-hidden className="text-gold" size={22} />
                <p className="mt-4 text-heading-sm font-normal text-white">
                  {t(`data.culturePoints.${idx}`, point)}
                </p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("career.culture_label")}
            title={
              <>
                {t("career.culture_title")}<span className="gradient-text">{t("career.culture_title_span")}</span>
              </>
            }
            description={t("career.culture_desc")}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {benefits.map((benefit, idx) => (
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-6 shadow-card hover:border-gold/20 transition-all" key={benefit}>
                <p className="text-heading-sm font-normal text-white">
                  {t(`data.culturePoints.${idx}`, benefit)}
                </p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            inverse
            label={t("career.list_label")}
            title={
              <>
                {t("career.list_title")}<span className="gradient-text">{t("career.list_title_span")}</span>
              </>
            }
            description={t("career.list_desc")}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {jobs.map((job) => (
              <BorderGlow className="border border-white/5 bg-white/[0.01] p-6 rounded-xl hover:border-gold/20 transition-all flex flex-col justify-between" key={job.id}>
                <div>
                  <RiBriefcaseLine aria-hidden className="text-gold" size={28} />
                  <h3 className="mt-5 text-heading-lg font-normal text-white leading-tight">
                    {t(`data.jobs.${job.id}.title`, job.title)}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-micro font-light text-white/60">
                    <span className="rounded-full bg-white/5 px-3 py-1">
                      {t(`career.departments.${job.department.toLowerCase()}`, job.department)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                      <RiMapPinLine aria-hidden size={13} />
                      {t(`data.jobs.${job.id}.location`, job.location)}
                    </span>
                  </div>
                  <p className="mt-5 text-body-md font-light leading-relaxed text-white/50">
                    {t(`data.jobs.${job.id}.description`, job.description)}
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-white/5 pt-4">
                    {job.requirements.map((item, idx) => (
                      <li className="flex gap-3 text-body-md font-light text-white/50" key={item}>
                        <RiCheckLine aria-hidden className="mt-0.5 shrink-0 text-gold" size={17} />
                        {t(`data.jobs.${job.id}.requirements.${idx}`, item)}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/contact">
                  {t("career.btn_apply")}
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}

