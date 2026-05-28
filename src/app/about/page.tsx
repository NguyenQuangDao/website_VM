"use client";

import Image from "next/image";
import {
  RiShieldLine,
  RiTrophyLine,
  RiLightbulbLine,
  RiGlobalLine,
  RiLinkedinBoxFill
} from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { teamMembers, timelineItems, values } from "@/lib/site-data";
import SectionHeading from "@/components/shared/SectionHeading";
import AboutGalleryHub from "@/components/AboutGalleryHub";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t("nav.about")} | VINMOC Group</title>
      <meta name="description" content="Lịch sử, tầm nhìn, sứ mệnh và giá trị cốt lõi của VINMOC Group." />

      <div className="min-h-screen bg-black pt-28 pb-12 text-white relative z-10">
        <main className="section-shell">

          {/* Main 3-Column Layout matching Mockup #3 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-4 items-start">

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
                    <span className="absolute -left-[30px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-black shadow-[0_0_8px_rgba(212,175,55,0.5)]">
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
                  let Icon = RiShieldLine;
                  if (val.title === "Excellence") Icon = RiTrophyLine;
                  if (val.title === "Innovation") Icon = RiLightbulbLine;
                  if (val.title === "Impact") Icon = RiGlobalLine;

                  return (
                    <BorderGlow key={val.title} className="border border-white/5 bg-white/[0.01] rounded-xl p-4 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all flex gap-4 items-start">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-heading-sm font-normal text-white">{t(`data.values.${idx}.title`, val.title)}</h3>
                        <p className="text-body-md font-light text-white/50 mt-1.5 leading-relaxed">
                          {t(`data.values.${idx}.description`, val.description)}
                        </p>
                      </div>
                    </BorderGlow>
                  );
                })}
              </div>
            </div>

            {/* Column 3: Leadership Team */}
            <div className="flex flex-col">
              <div>
                <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{t("about.team_label")}</p>
                <h2 className="mt-2 text-display-lg font-light text-white leading-tight">{t("about.team_title1")}</h2>
                <h2 className="text-display-lg font-light text-white leading-tight">{t("about.team_title2")}</h2>
              </div>

              {/* Leadership Profiles Grid */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {teamMembers.map((member) => (
                  <BorderGlow key={member.id} className="border border-white/5 bg-white/[0.01] rounded-xl p-3 shadow-card flex flex-col justify-between h-full hover:border-gold/20 transition-all">
                    <div className="flex flex-col gap-3">
                      <div className="relative aspect-square overflow-hidden rounded-lg bg-white/5">
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          sizes="150px"
                          className="object-cover hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <h3 className="text-body-md font-normal text-white leading-tight">{member.name}</h3>
                        <p className="text-micro font-light text-white/40 mt-1">
                          {t(`data.teamMembers.${member.id}.role`, member.role)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2">
                      <a href={member.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-gold transition-colors">
                        <RiLinkedinBoxFill size={18} color="#0C5EA2" />
                      </a>
                    </div>
                  </BorderGlow>
                ))}
              </div>

              {/* Corporate Stats strip */}
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/5 pt-6">
                {[
                  { label: t("about.stats.trusted_by"), value: t("about.stats.investors_val") },
                  { label: t("about.stats.operating_in"), value: t("about.stats.countries_val") },
                  { label: t("about.stats.delivered"), value: t("about.stats.events_val") },
                  { label: t("about.stats.industry"), value: t("about.stats.industry_val") }
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="text-micro font-light uppercase tracking-wider text-white/40">{stat.label}</span>
                    <span className="text-heading-sm font-normal text-gold mt-1 leading-none">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>

      <GlobalCTA />
    </>
  );
}

