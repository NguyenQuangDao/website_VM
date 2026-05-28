"use client";

import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import TeamGrid from "@/components/shared/TeamGrid";
import { teamMembers } from "@/lib/site-data";
import { useTranslation } from "react-i18next";

export default function TeamPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{t("nav.team")} | VINMOC Group</title>
      <meta name="description" content="Đội ngũ lãnh đạo, chuyên gia đầu tư, đào tạo và công nghệ của VINMOC Group." />

      <PageHero
        title={t("team.hero_title")}
        description={t("team.hero_desc")}
        primaryLabel={t("team.hero_btn_join")}
        primaryHref="/career"
        secondaryLabel={t("team.hero_btn_contact")}
        secondaryHref="/contact"
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
        stat={{ value: "4", label: t("team.hero_stat") }}
        vantaBackground="clouds"
      />

      {/* Leadership Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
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

