"use client";

import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiAwardLine, RiCalendarEventLine, RiGlobalLine, RiLinkedinBoxLine, RiStarLine, RiCheckDoubleLine, RiTimerLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import MagicBento from "@/components/react-bits/MagicBento";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/shared/SectionHeading";
import TiltedCard from "@/components/shared/TiltedCard";
import BorderGlow from "@/components/react-bits/BorderGlow";
import WorldConnectionGlobe from "@/components/WorldConnectionGlobe";
import { blogPosts, products, services, teamMembers, values, galleryImages, bentoProducts } from "@/lib/site-data";
// import HomeGalleryHub from "@/components/HomeGalleryHub";
import BlogMasonryInfinite from "@/components/react-bits/BlogMasonryInfinite";
import Stack from "@/components/react-bits/Stack";
import { partners } from "@/lib/site-data";
import InfiniteMarquee from "@/components/shared/InfiniteMarquee";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};


export default function HomePage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  const trustStats = [
    { value: currentLang.startsWith("vi") ? "50.000+" : "50K+", label: t("home.stats.participants"), icon: RiAwardLine },
    { value: "4.95", label: t("home.stats.reviews"), icon: RiStarLine },
    { value: "98%", label: t("home.stats.repeated"), icon: RiCheckDoubleLine },
    { value: "10+", label: t("home.stats.experience"), icon: RiTimerLine }
  ];

  // Map image formats for various components
  const circularItems = galleryImages.map((img, idx) => ({ image: img.image, text: t(`data.galleryImages.${idx}`, img.text) }));
  const galleryPosts = galleryImages.map((img, idx) => ({
    id: img.id,
    title: t(`data.galleryImages.${idx}`, img.text),
    slug: "",
    excerpt: "",
    coverImage: img.image,
    category: "News" as const,
    tags: [],
    author: "",
    publishedAt: "",
    status: "published" as const
  }));

  const stackCards = galleryImages.slice(0, 6).map((img, idx) => (
    <div key={img.id} className="relative w-full h-full select-none rounded-2xl overflow-hidden border border-white/10 bg-black">
      <Image src={`/images/media/image${117 + idx}.png`} alt={t(`data.galleryImages.${idx}`, img.text)} fill sizes="(min-width: 768px) 350px, 300px" className="object-cover" />
      {/* <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-5">
        <p className="text-body-md font-light text-white leading-snug">{t(`data.galleryImages.${idx}`, img.text)}</p>
      </div> */}
    </div>
  ));

  const featuredServices = services.slice(0, 4); // Show 4 main services
  const featuredPosts = blogPosts.slice(0, 3);


  return (
    <>
      <Hero />
      <section>
        {/* Partner Logos loop strip at the bottom of the section */}
        <div className="relative z-10 w-full border-t border-white/5 bg-black py-6 backdrop-blur-sm">


          <div className="section-shell">
            <p className="text-center text-micro-cap font-light uppercase tracking-[0.16em] text-white/30 mb-4">
              {t("home.partners_label")}
            </p>
            <InfiniteMarquee speed={25} className="py-2">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="mx-12 font-heading text-body-lg font-light text-white/40 tracking-wider hover:text-gold transition-colors select-none whitespace-nowrap"
                >
                  {partner}
                </span>
              ))}
            </InfiniteMarquee>
          </div>

          {/* Stat Badges arranged horizontally at the bottom of the main block */}
          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            variants={itemVariants}
          >
            {trustStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="glass-dark flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:border-gold/20 hover:bg-white/[0.04] transition-all duration-300 shadow-card"
                  key={stat.label}
                >
                  <Icon aria-hidden className="text-gold" size={34} />
                  <div className="text-left">
                    <p className="font-mono text-heading-md font-light leading-none text-white">{stat.value}</p>
                    <p className="text-micro font-light text-white/40 mt-0.5">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </section>
      {/* About Section */}
      <section className="bg-black py-20 lg:py-28 relative z-10 border-t border-white/5">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.92fr_1fr] lg:items-center">
          <div className="max-w-xl">
            <SectionHeading
              align="left"
              label={t("home.about.label")}
              title={
                <>
                  {t("home.about.title")}
                  <br />
                  <span className="gradient-text">{t("home.about.title_span")}</span>
                </>
              }
              description={t("home.about.description")}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value, idx) => (
                <BorderGlow className="border border-white/5 bg-white/[0.01] p-4 shadow-card hover:border-gold/20 transition-all flex flex-col justify-between" key={value.title}>
                  <div>
                    <h3 className="text-heading-sm font-normal text-white">{t(`data.values.${idx}.title`, value.title)}</h3>
                    <p className="text-body-md font-light text-white/50 mt-1 leading-relaxed">{t(`data.values.${idx}.description`, value.description)}</p>
                  </div>
                  <span className="text-[10px] font-light text-white/20 mt-3 block select-none">Ảnh: Hiếu design</span>
                </BorderGlow>
              ))}
            </div>
            <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/about">
              {t("home.about.learn_more")}
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>

          <div className="relative flex flex-col items-center">
            <div className="flex justify-center items-center rounded-[16px] relative overflow-hidden">
              <div className="w-[300px] h-[350px] md:w-[400px] md:h-[520px] relative">
                <Stack cards={stackCards} randomRotation sensitivity={50} autoplay={true} />
              </div>
            </div>
            <p className="text-micro font-light text-white/25 mt-4 select-none text-center">Ảnh: ảnh thầy, ảnh logo VINMOC</p>
          </div>
        </div>
      </section>

      {/* Corporate Culture Section */}
      <section className="bg-black py-20 lg:py-28 relative z-10 border-t border-white/5">
        <div className="section-shell">
          <SectionHeading
            label={t("home.culture.label")}
            title={
              <>
                {t("home.culture.title")}<span className="gradient-text">{t("home.culture.title_span")}</span>
              </>
            }
            description={t("home.culture.description")}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <BorderGlow
                className="border border-white/5 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 transition-all flex flex-col justify-between rounded-xl"
                key={num}
              >
                <div>
                  <span className="font-mono text-micro font-light text-gold">0{num}</span>
                  <h4 className="mt-3 text-heading-sm font-normal text-white">
                    {t(`home.culture.c${num}_title`)}
                  </h4>
                  <p className="mt-2 text-body-md font-light text-white/50 leading-relaxed">
                    {t(`home.culture.c${num}_desc`)}
                  </p>
                </div>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* World Connection Globe */}
      <section>
        <WorldConnectionGlobe />
      </section>
      {/* Corporate Gallery Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/15 relative z-10">
        <div className="section-shell">
          <SectionHeading
            align="center"
            label={t("home.gallery.label")}
            title={
              <>
                {t("home.gallery.title")} <span className="gradient-text">{t("home.gallery.title_span")}</span>
              </>
            }
            description={t("home.gallery.description")}
          />
          <div className="mt-12">
            <BlogMasonryInfinite posts={galleryPosts} speed={35} />
          </div>
        </div>
      </section>

      {/* Combined Services & Ecosystem Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10 overflow-hidden">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-pulse duration-10000" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <div className="section-shell">
          <SectionHeading
            inverse
            label={t("home.services_eco.label")}
            title={
              <>
                {t("home.services_eco.title")} <span className="gradient-text">{t("home.services_eco.title_span")}</span>
              </>
            }
            description={t("home.services_eco.description")}
          />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Scientific connection model (sticky on desktop) */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-[24px] border border-white/15 bg-white/[0.01] p-6 backdrop-blur-md shadow-card">
                <h3 className="text-heading-sm font-normal text-white mb-4">{t("home.services_eco.motto_title")}</h3>
                <p className="text-body-md font-light text-white/50 leading-relaxed mb-6">
                  {t("home.services_eco.motto_desc")}
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">01</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">{t("home.services_eco.motto_step1_title")}</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">{t("home.services_eco.motto_step1_desc")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">02</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">{t("home.services_eco.motto_step2_title")}</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">{t("home.services_eco.motto_step2_desc")}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">03</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">{t("home.services_eco.motto_step3_title")}</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">{t("home.services_eco.motto_step3_desc")}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="rounded-[24px] border border-gold/30 bg-gradient-to-br from-gold/[0.03] to-transparent p-6 relative overflow-hidden group shadow-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl group-hover:bg-gold/10 transition-colors duration-500" />
                <h4 className="text-body-md font-normal text-white">{t("home.services_eco.cta_title")}</h4>
                <p className="text-body-sm font-light text-white/40 mt-2">
                  {t("home.services_eco.cta_desc")}
                </p>
                <Link
                  className="mt-5 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3"
                  href="/contact"
                >
                  {t("home.services_eco.cta_btn")}
                  <RiArrowRightLine aria-hidden size={16} />
                </Link>
              </div>

            </div>

            {/* Right Column: Services & Ecosystem Products Grids */}
            <div className="lg:col-span-8 space-y-12">
              {/* Part 1: Strategic Services */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-micro font-light uppercase tracking-[0.14em] text-gold">
                    {t("home.services_eco.strategic_title")}
                  </h3>
                  <div className="h-[1px] flex-grow bg-white/5 ml-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {featuredServices.map((service, index) => (
                    <Link href="/services" key={service.id} className="block">
                      <BorderGlow className="h-full border border-white/15 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                        <div className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[20px] p-5 justify-between">
                          {service.image ? (
                            <div className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                              <Image src={service.image} alt="" fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover" />
                              <div className="absolute inset-0 bg-black/95" />
                            </div>
                          ) : null}
                          <div className="relative z-10">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-micro font-light text-white/30">
                                0{index + 1}
                              </span>
                              <span className="text-gold font-mono text-micro uppercase tracking-wider">
                                {t(`data.services.${service.id}.shortDescription`, service.shortDescription)}
                              </span>
                            </div>
                            <h4 className="mt-3 text-heading-md font-normal text-white">
                              {t(`data.services.${service.id}.title`, service.title)}
                            </h4>
                            <p className="mt-2 text-body-md font-light leading-relaxed text-white/50 line-clamp-3">
                              {t(`data.services.${service.id}.description`, service.description)}
                            </p>
                          </div>
                          <div className="relative z-10 mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-button-sm text-gold/80 group-hover:text-gold transition-colors duration-300">
                            <span>{t("home.services_eco.service_detail")}</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </BorderGlow>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Part 2: Product Ecosystem */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-micro font-light uppercase tracking-[0.14em] text-gold">
                    {t("home.services_eco.eco_title")}
                  </h3>
                  <div className="h-[1px] flex-grow bg-white/5 ml-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {products.map((item, index) => (
                    <Link aria-label={t(`data.products.${index}.name`, item.name)} href={item.ctaHref} key={item.id} className="block">
                      <BorderGlow className="h-full border border-white/15 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                        <div className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[20px] p-5 justify-between">
                          {item.image ? (
                            <div className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                              <Image src={item.image} alt="" fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover" />
                              <div className="absolute inset-0 bg-black/95" />
                            </div>
                          ) : null}
                          <div className="relative z-10">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-micro font-light text-white/30">
                                0{index + 1}
                              </span>
                              <span className="text-gold font-mono text-micro uppercase tracking-wider">
                                {t(`data.products.${index}.tag`, item.tag)}
                              </span>
                            </div>
                            <h4 className="mt-3 text-heading-md font-normal text-white">
                              {t(`data.products.${index}.name`, item.name)}
                            </h4>
                            <p className="mt-2 text-body-md font-light leading-relaxed text-white/50 line-clamp-3 whitespace-pre-line">
                              {t(`data.products.${index}.description`, item.description)}
                            </p>
                          </div>
                          {item.id === "ebila-net" || item.id === "ebila-ai" ? (
                            <span className="text-[10px] font-light text-white/20 select-none relative z-10 mt-2 block">Ảnh: Để hình logo</span>
                          ) : item.id === "maximize-profits" ? (
                            <span className="text-[10px] font-light text-white/20 select-none relative z-10 mt-2 block">Ảnh: _DSC7830 hoặc _DSC8283</span>
                          ) : null}
                          <div className="relative z-10 mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-button-sm text-gold/80 group-hover:text-gold transition-colors duration-300">
                            <span>{t("home.services_eco.product_explore")}</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </BorderGlow>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Hub Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/15 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("home.trust_hub.label")}
            title={
              <>
                {t("home.trust_hub.title")}<span className="gradient-text">{t("home.trust_hub.title_span")}</span>
              </>
            }
            description={t("home.trust_hub.description")}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-5 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <article className="group overflow-hidden rounded-[22px] border border-white/5 bg-white/[0.01] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/20" key={post.id}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={post.coverImage} alt={t(`data.blogPosts.${post.id}.title`, post.title)} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-heading-sm font-normal leading-snug text-white group-hover:text-gold transition-colors">
                      {t(`data.blogPosts.${post.id}.title`, post.title)}
                    </h3>
                    <p className="mt-3 line-clamp-2 text-body-md font-light leading-relaxed text-white/50">
                      {t(`data.blogPosts.${post.id}.excerpt`, post.excerpt)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <BorderGlow className="rounded-[24px] border border-white/5 bg-white/[0.01] p-6 text-white shadow-card-lg flex flex-col justify-between">
              <div>
                <p className="text-micro font-light uppercase tracking-[0.14em] text-gold">{t("home.trust_hub.team_label")}</p>
                <h3 className="mt-4 text-display-md font-light leading-tight">{t("home.trust_hub.team_title")}</h3>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {teamMembers.map((member) => (
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between" key={member.id}>
                      <div>
                        <p className="text-body-md font-normal text-white">{member.name}</p>
                        <p className="mt-1 text-micro font-light text-white/40">
                          {t(`data.teamMembers.${member.id}.role`, member.role)}
                        </p>
                      </div>
                      <a href={member.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-white/30 hover:text-gold transition-colors">
                        <RiLinkedinBoxLine size={18} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <Link className="mt-7 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/about#team">
                {t("home.trust_hub.team_btn")}
                <RiArrowRightLine aria-hidden size={18} />
              </Link>
            </BorderGlow>
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}

