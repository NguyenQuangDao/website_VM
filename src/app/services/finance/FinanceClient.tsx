"use client";

import Link from "next/link";
import Image from "next/image";
import { RiArrowRightLine, RiCheckLine, RiCoinsLine, RiBookOpenLine, RiCpuLine, RiTeamLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { useTranslation } from "react-i18next";

export default function FinanceClient() {
  const { t } = useTranslation();

  const services = [
    {
      key: "consulting",
      title: t("finance_page.consulting_title"),
      description: t("finance_page.consulting_desc"),
      icon: RiCoinsLine,
      points: [
        t("finance_page.consulting_p1"),
        t("finance_page.consulting_p2"),
        t("finance_page.consulting_p3"),
      ],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    },
    {
      key: "training",
      title: t("finance_page.training_title"),
      description: t("finance_page.training_desc"),
      icon: RiBookOpenLine,
      points: [
        t("finance_page.training_p1"),
        t("finance_page.training_p2"),
        t("finance_page.training_p3"),
      ],
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    },
    {
      key: "fintech",
      title: t("finance_page.fintech_title"),
      description: t("finance_page.fintech_desc"),
      icon: RiCpuLine,
      points: [
        t("finance_page.fintech_p1"),
        t("finance_page.fintech_p2"),
        t("finance_page.fintech_p3"),
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    },
    {
      key: "human",
      title: t("finance_page.human_title"),
      description: t("finance_page.human_desc"),
      icon: RiTeamLine,
      points: [
        t("finance_page.human_p1"),
        t("finance_page.human_p2"),
        t("finance_page.human_p3"),
      ],
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    },
  ];

  const benefits = [
    {
      title: t("finance_page.benefit_1_title"),
      desc: t("finance_page.benefit_1_desc"),
    },
    {
      title: t("finance_page.benefit_2_title"),
      desc: t("finance_page.benefit_2_desc"),
    },
    {
      title: t("finance_page.benefit_3_title"),
      desc: t("finance_page.benefit_3_desc"),
    },
  ];

  return (
    <>
      <PageHero
        title={t("finance_page.hero_title")}
        description={t("finance_page.hero_desc")}
        primaryLabel={t("services.hero_btn_consult")}
        primaryHref="/contact"
        secondaryLabel={t("home.about.learn_more")}
        secondaryHref="#pillars"
        image="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&q=80"
        stat={{ value: "4", label: t("services.hero_stat") }}
        vantaBackground="net"
      />

      {/* Pillars Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10" id="pillars">
        <div className="section-shell">
          <SectionHeading
            label={t("finance_page.section_title")}
            title={
              <>
                Dịch vụ tài chính <span className="gradient-text">toàn diện</span>
              </>
            }
            description={t("finance_page.section_desc")}
          />

          <div className="mt-16 space-y-20">
            {services.map((item, idx) => {
              const Icon = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.key}
                  className={`grid lg:grid-cols-12 gap-10 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Text side */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-gold/5 text-gold mb-6">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-display-md text-white font-normal leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-body-md font-light leading-relaxed text-white/60">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3 text-body-md font-light text-white/50">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold text-caption mt-0.5">
                            <RiCheckLine size={12} />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        className="btn-gold inline-flex h-11 items-center justify-center gap-2 px-6 text-button-sm font-normal"
                        href="/contact"
                      >
                        {t("services.btn_book")}
                        <RiArrowRightLine size={16} />
                      </Link>
                    </div>
                  </div>

                  {/* Image side */}
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("finance_page.benefits_title")}
            title={
              <>
                Tại sao chọn <span className="gradient-text">VINMOC Group</span>
              </>
            }
            description={t("services.process_desc")}
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {benefits.map((item, idx) => (
              <BorderGlow
                key={idx}
                className="border border-white/5 bg-white/[0.01] p-6 rounded-2xl flex flex-col gap-4 hover:border-gold/20 transition-all"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 font-mono text-micro font-light text-gold">
                  0{idx + 1}
                </div>
                <h4 className="text-heading-md font-normal text-white">
                  {item.title}
                </h4>
                <p className="text-body-md font-light leading-relaxed text-white/50">
                  {item.desc}
                </p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
