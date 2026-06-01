"use client";

import Link from "next/link";
import Image from "next/image";
import { RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import FAQAccordion from "@/components/shared/FAQAccordion";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { faqs } from "@/lib/site-data";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";
import { useTranslation } from "react-i18next";

const mockupServices = [
  {
    title: "Investor Education",
    subtitle: "Professional programs & certifications",
    description: "Professional programs, workshops and certifications to build knowledge and long-term investing mindset.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80",
    meta: "Investor Education"
  },
  {
    title: "Investment Solutions",
    subtitle: "Research-driven advisory",
    description: "Research-driven strategies, portfolio solutions and advisory for global markets.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=1200&q=80",
    meta: "Investment Solutions"
  },
  {
    title: "Fintech Products",
    subtitle: "AI analysis and tools",
    description: "Technology platforms and tools designed for smarter analysis and better decisions.",
    href: "#ecosystem",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    meta: "Fintech Products"
  },
  {
    title: "Corporate Services",
    subtitle: "Capital & relations support",
    description: "Capital introduction, investor relations and strategic partnership support.",
    href: "/contact",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80",
    meta: "Corporate Services"
  }
];

const focusSteps = [
  {
    title: "Mindset",
    description: "Xây dựng tư duy đầu tư đúng đắn để đưa ra quyết định sáng suốt và quản lý rủi ro hiệu quả."
  },
  {
    title: "Skill",
    description: "Nâng cao kỹ năng phân tích thị trường, đọc bối cảnh và xây dựng chiến lược đầu tư bài bản."
  },
  {
    title: "Tools",
    description: "Trang bị công cụ công nghệ tài chính hiện đại, từ AI đến bản tin tín hiệu và dashboard dữ liệu."
  }
];

const packages = [
  { name: "Basic", note: "Nền tảng học tập và định hướng ban đầu" },
  { name: "Pro", note: "Huấn luyện, tư vấn và công cụ hỗ trợ sâu hơn" },
  { name: "Enterprise / Partner", note: "Giải pháp đồng hành cho đội nhóm hoặc đối tác" }
];

const bentoProducts = [
  {
    title: "VINMOC Academy",
    subtitle: "Structured learning paths from beginner to advanced.",
    tag: "Academy",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    href: "/contact",
    colSpan: "lg:row-span-2"
  },
  {
    title: "VINMOC Research",
    subtitle: "Market insights and actionable reports.",
    tag: "Research",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    href: "/contact",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Connect",
    subtitle: "Events, communities and networking opportunities.",
    tag: "Connect",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    href: "/contact",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Invest",
    subtitle: "Smart investment solutions for long-term growth.",
    tag: "Invest",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&q=80",
    href: "/contact",
    colSpan: "lg:row-span-2"
  }
];

export default function ServicesPage() {
  const { t } = useTranslation();

  const translatedFaqs = faqs.map((faq, index) => ({
    question: t(`data.faqs.${index}.question`, faq.question),
    answer: t(`data.faqs.${index}.answer`, faq.answer)
  }));

  return (
    <>
      <PageHero
        title={t("services.hero_title") + " & " + t("ecosystem.product_label")}
        description={t("services.hero_desc") + " " + t("ecosystem.hero_desc")}
        primaryLabel={t("services.hero_btn_consult")}
        primaryHref="/contact"
        secondaryLabel={t("services.hero_btn_explore")}
        secondaryHref="#ecosystem"
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80"
        stat={{ value: "3", label: t("services.hero_stat") }}
        vantaBackground="waves"
      />

      {/* Services Grid Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("services.categories_label")}
            title={
              <>
                {t("services.categories_title")}<span className="gradient-text">{t("services.categories_title_span")}</span>
              </>
            }
            description={t("services.categories_desc")}
          />
          <div className="mt-12">
            <ScrollStack useWindowScroll={true} itemDistance={100} baseScale={0.88} rotationAmount={2} blurAmount={1}>
              {mockupServices.map((service, index) => (
                <ScrollStackItem key={service.title} itemClassName="h-auto min-h-[420px] md:min-h-0 md:h-[450px] border border-white/10 bg-[#0c0c0c] rounded-[32px] p-8 md:p-12 shadow-2xl">
                  <div className="grid md:grid-cols-2 gap-8 h-full items-center">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-white/5 h-[200px] md:h-full">
                      <Image
                        src={service.image}
                        alt={t(`data.mockupServices.${index}.title`, service.title)}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left justify-center">
                      <span className="font-mono text-heading-md font-light text-gold">0{index + 1}</span>
                      <h3 className="mt-2 text-display-md text-white font-normal leading-tight">
                        {t(`data.mockupServices.${index}.title`, service.title)}
                      </h3>
                      <p className="mt-2 text-micro font-light uppercase tracking-[0.1em] text-gold">
                        {t(`data.mockupServices.${index}.subtitle`, service.subtitle)}
                      </p>
                      <p className="mt-4 text-body-md font-light leading-relaxed text-white/60">
                        {t(`data.mockupServices.${index}.description`, service.description)}
                      </p>
                      
                      <div className="mt-6">
                        <Link
                          className="btn-gold inline-flex h-11 items-center justify-center gap-2 px-6 text-button-sm font-normal"
                          href={service.href}
                        >
                          {t("services.btn_book")}
                          <RiArrowRightLine size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </div>
      </section>

      {/* Service Process Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1fr] lg:items-start">
          <SectionHeading
            align="left"
            inverse
            label={t("services.process_label")}
            title={
              <>
                {t("services.process_title")}<span className="gradient-text">{t("services.process_title_span")}</span>
              </>
            }
            description={t("services.process_desc")}
          />
          <div className="space-y-5">
            {focusSteps.map((step, index) => (
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-6 hover:border-gold/20 transition-all" key={step.title}>
                <div className="flex gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 font-mono text-micro font-light text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-heading-md font-normal text-white">
                      {t(`data.focusSteps.${index}.title`, step.title)}
                    </h3>
                    <p className="mt-3 text-body-md font-light leading-relaxed text-white/50">
                      {t(`data.focusSteps.${index}.description`, step.description)}
                    </p>
                  </div>
                </div>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Product Grid Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10" id="ecosystem">
        <div className="section-shell">
          <SectionHeading
            label={t("ecosystem.product_label")}
            title={
              <>
                {t("ecosystem.product_title")}<span className="gradient-text">{t("ecosystem.product_title_span")}</span>
              </>
            }
            description={t("ecosystem.product_desc")}
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bentoProducts.map((item, index) => (
              <Link aria-label={t(`data.bentoProducts.${index}.title`, item.title)} className={`${item.colSpan} block`} href={item.href} key={item.title}>
                <BorderGlow className="h-full border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                  <div className="group relative flex min-h-[300px] lg:h-full flex-col overflow-hidden rounded-[22px] p-6 justify-between">
                    {item.image ? (
                      <div className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30">
                        <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                        <div className="absolute inset-0 bg-black/80" />
                      </div>
                    ) : null}

                    <div className="relative z-10 flex h-full flex-col justify-between gap-12">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold">
                          <span className="font-heading text-body-lg font-light">{item.tag.slice(0, 1)}</span>
                        </div>
                        <span className="font-mono text-micro font-light text-white/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div>
                        <p className="text-micro font-light uppercase tracking-[0.12em] text-gold">
                          {t(`data.bentoProducts.${index}.tag`, item.tag)}
                        </p>
                        <h3 className="mt-2 text-heading-md font-normal text-white leading-snug">
                          {t(`data.bentoProducts.${index}.title`, item.title)}
                        </h3>
                        <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">
                          {t(`data.bentoProducts.${index}.subtitle`, item.subtitle)}
                        </p>
                      </div>

                      <div className="mt-auto pt-6">
                        <span className="inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3">
                          {t("ecosystem.hero_btn_explore")}
                          <span aria-hidden>→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Flow Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            inverse
            label={t("ecosystem.flow_label")}
            title={
              <>
                {t("ecosystem.flow_title")}<span className="gradient-text">{t("ecosystem.flow_title_span")}</span>
              </>
            }
            description={t("ecosystem.flow_desc")}
          />
          <div className="relative rounded-[28px] border border-white/5 bg-white/[0.01] p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {bentoProducts.map((product, index) => (
                <BorderGlow className="rounded-[22px] border border-white/5 bg-black/60 p-5" key={product.title}>
                  <p className="font-mono text-micro font-light text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-heading-md font-normal text-white">
                    {t(`data.bentoProducts.${index}.title`, product.title)}
                  </h3>
                  <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">
                    {t(`data.bentoProducts.${index}.subtitle`, product.subtitle)}
                  </p>
                </BorderGlow>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("services.pricing_label")}
            title={
              <>
                {t("services.pricing_title")}<span className="gradient-text">{t("services.pricing_title_span")}</span>
              </>
            }
            description={t("services.pricing_desc")}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((item, index) => (
              <BorderGlow className="border border-white/5 bg-white/[0.01] p-6 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all flex flex-col justify-between" key={item.name}>
                <div>
                  <h3 className="text-heading-lg font-normal text-white">
                    {t(`data.packages.${index}.name`, item.name)}
                  </h3>
                  <p className="mt-4 text-body-md font-light leading-relaxed text-white/50">
                    {t(`data.packages.${index}.note`, item.note)}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-white/5 pt-4">
                    {[t("nav.book_meeting"), t("ecosystem.cta_btn"), t("home.about.learn_more")].map((feature) => (
                      <li className="flex items-center gap-3 text-body-md font-light text-white/60" key={feature}>
                        <RiCheckLine aria-hidden className="text-gold" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/contact">
                  {t("services.btn_meeting")}
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1fr]">
          <SectionHeading
            align="left"
            label={t("services.faq_label")}
            title={
              <>
                {t("services.faq_title")}<span className="gradient-text">{t("services.faq_title_span")}</span>
              </>
            }
            description={t("services.faq_desc")}
          />
          <FAQAccordion items={translatedFaqs} />
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
