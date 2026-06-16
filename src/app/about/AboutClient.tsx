"use client";

import Image from "next/image";
import Link from "next/link";
import {
  RiShieldLine,
  RiLinkedinBoxFill,
  RiTeamLine,
  RiShieldCheckLine,
  RiCommunityLine,
  RiSeedlingLine,
  RiCoinsLine,
  RiArrowRightLine,
  RiHeartLine,
  RiLightbulbLine
} from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { teamMembers, timelineItems, values } from "@/lib/site-data";
import SectionHeading from "@/components/shared/SectionHeading";
import PageHero from "@/components/shared/PageHero";
import TeamGrid from "@/components/shared/TeamGrid";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  const valueIcons = [
    RiTeamLine,        // Human Convergence
    RiCoinsLine,       // Prosperity
    RiSeedlingLine,    // Stability
    RiShieldCheckLine, // Accompany
    RiHeartLine,       // Sincerity
    RiLightbulbLine    // Inspiration
  ];

  return (
    <>
      <PageHero
        title={t("about.journey_title1") + " " + t("about.journey_title2")}
        description={t("hero.description")}
        primaryLabel={t("team.hero_btn_contact")}
        primaryHref="/contact"
        secondaryLabel={t("team.hero_btn_join")}
        secondaryHref="/career"
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
        stat={{ value: "2015", label: t("about.stats.industry_val") }}
        vantaBackground="clouds"
      />
      {/* <div className="section-shell -mt-8 mb-4 relative z-20 text-right">
        <span className="text-[10px] font-light text-white/20 select-none">Ảnh: ảnh thầy, ảnh logo VINMOC</span>
      </div> */}

      {/* Corporate Stats strip */}
      <section className="bg-black py-12 border-b border-white/5 relative z-10">
        <div className="section-shell">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: t("about.stats.trusted_by"), value: t("about.stats.investors_val") },
              { label: t("about.stats.operating_in"), value: t("about.stats.countries_val") },
              { label: t("about.stats.delivered"), value: t("about.stats.events_val") },
              { label: t("about.stats.industry"), value: t("about.stats.industry_val") }
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-micro font-light uppercase tracking-wider text-white/40">{stat.label}</span>
                <span className="text-heading-lg font-normal text-gold mt-2 leading-none">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-black py-20 lg:py-28 text-white relative z-10">
        <main className="section-shell">
          {/* Mission & Vision Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 lg:mb-24">
            <BorderGlow className="border border-white/5 bg-white/[0.01] rounded-2xl p-8 hover:border-gold/20 transition-all flex flex-col justify-between">
              <div>
                <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{t("about.mission_label")}</p>
                <h3 className="mt-3 text-heading-md font-light text-white leading-snug">{t("about.mission_title")}</h3>
                <p className="text-body-md font-light text-white/50 mt-4 leading-relaxed whitespace-pre-line">
                  {t("about.mission_desc")}
                </p>
              </div>
              <span className="text-[10px] font-light text-white/20 mt-4 block select-none">Ảnh: Hiếu design</span>
            </BorderGlow>
            <BorderGlow className="border border-white/5 bg-white/[0.01] rounded-2xl p-8 hover:border-gold/20 transition-all flex flex-col justify-between">
              <div>
                <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{t("about.vision_label")}</p>
                <h3 className="mt-3 text-heading-md font-light text-white leading-snug">{t("about.vision_title")}</h3>
                <p className="text-body-md font-light text-white/50 mt-4 leading-relaxed whitespace-pre-line">
                  {t("about.vision_desc")}
                </p>
              </div>
              <span className="text-[10px] font-light text-white/20 mt-4 block select-none">Ảnh: Hiếu design</span>
            </BorderGlow>
          </div>

          {/* Main 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Column 1: Our Journey */}
            <div className="flex flex-col">
              <div>
                <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{t("about.journey_label")}</p>
                <h2 className="mt-2 text-display-lg font-light text-white leading-tight">{t("about.journey_title1")}</h2>
                <h2 className="text-display-lg font-light text-white leading-tight">{t("about.journey_title2")}</h2>
              </div>

              {/* Timeline tree */}
              <div className="relative border-l border-white/10 pl-6 ml-4 space-y-6 mt-8">
                {timelineItems.map((item, idx) => (
                  <div key={item.year} className="relative">
                    {/* Node Circle */}
                    <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-black shadow-[0_0_8px_rgba(212,175,55,0.5)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    </span>
                    {/* Year Badge */}
                    <span className="text-heading-sm font-normal text-gold">{item.year}</span>
                    {/* Description */}
                    <p className="text-body-md font-light text-white/50 mt-1.5 leading-relaxed">
                      {t(`data.timelineItems.${idx}.description`, item.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Our Values */}
            <div className="flex flex-col">
              <div>
                <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{t("about.values_label")}</p>
                <h2 className="mt-2 text-display-lg font-light text-white leading-tight">{t("about.values_title1")}</h2>
                <h2 className="text-display-lg font-light text-white leading-tight">{t("about.values_title2")}</h2>
              </div>

              {/* Values Card Stack */}
              <div className="space-y-4 mt-8">
                {values.map((val, idx) => {
                  const Icon = valueIcons[idx] || RiShieldLine;

                  return (
                    <BorderGlow key={val.title} className="border border-white/5 bg-white/[0.01] rounded-xl p-5 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all flex gap-4 items-start justify-between">
                      <div className="flex gap-4 items-start">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-gold">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="text-heading-sm font-normal text-white">{t(`data.values.${idx}.title`, val.title)}</h3>
                          <p className="text-body-md font-light text-white/50 mt-1.5 leading-relaxed">
                            {t(`data.values.${idx}.description`, val.description)}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-light text-white/20 select-none shrink-0 align-self-end mt-auto pl-2">Ảnh: Hiếu design</span>
                    </BorderGlow>
                  );
                })}
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Leadership Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10" id="team">
        <div className="section-shell">
          <SectionHeading
            label={t("team.members_label")}
            title={
              <>
                {t("team.members_title")}<span className="gradient-text">{t("team.members_title_span")}</span>
              </>
            }
            description={t("team.members_desc")}
          />
          <div className="mt-12">
            <TeamGrid members={teamMembers} />
          </div>
        </div>
      </section>

      {/* Join Team Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeading
            align="left"
            inverse
            label={t("team.culture_label")}
            title={
              <>
                {t("team.culture_title")}<span className="gradient-text">{t("team.culture_title_span")}</span>
              </>
            }
            description={t("team.culture_desc")}
          />
          <Link className="btn-gold inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href="/career">
            {t("team.hero_btn_join")}
            <RiArrowRightLine aria-hidden size={18} />
          </Link>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
