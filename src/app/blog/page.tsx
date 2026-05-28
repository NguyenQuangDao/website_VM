"use client";

import Image from "next/image";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BlogExplorer from "@/components/shared/BlogExplorer";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { blogPosts } from "@/lib/site-data";
import { useTranslation } from "react-i18next";

export default function BlogPage() {
  const { t } = useTranslation();
  const featured = blogPosts[0];

  const translatedPosts = blogPosts.map((post) => ({
    ...post,
    title: t(`data.blogPosts.${post.id}.title`, post.title),
    excerpt: t(`data.blogPosts.${post.id}.excerpt`, post.excerpt)
  }));

  const translatedFeatured = translatedPosts[0];

  return (
    <>
      <title>{t("nav.blog")} | VINMOC Group</title>
      <meta name="description" content="Tin tức, sự kiện, hoạt động cộng đồng và nội dung giáo dục từ VINMOC Group." />

      <PageHero
        title={t("blog.hero_title")}
        description={t("blog.hero_desc")}
        primaryLabel={t("blog.hero_btn_contact")}
        primaryHref="/contact"
        secondaryLabel={t("blog.hero_btn_services")}
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
        stat={{ value: "4", label: t("blog.hero_stat") }}
        vantaBackground="clouds2"
      />

      {/* Featured Article Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1fr] lg:items-center">
            <SectionHeading
              align="left"
              label={t("blog.featured_label")}
              title={
                <>
                  {t("blog.featured_title")}<span className="gradient-text">{t("blog.featured_title_span")}</span>
                </>
              }
              description={t("blog.featured_desc")}
            />
            <BorderGlow className="overflow-hidden rounded-[28px] border border-white/5 bg-white/[0.01] shadow-card-lg hover:border-gold/20 transition-all p-1">
              <div className="group overflow-hidden rounded-[28px] flex flex-col w-full h-full justify-between">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image src={translatedFeatured.coverImage} alt={translatedFeatured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                    {t(`blog.${translatedFeatured.category.toLowerCase()}`, translatedFeatured.category)}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-heading-lg font-normal text-white transition-colors group-hover:text-gold">{translatedFeatured.title}</h3>
                  <p className="mt-3 text-body-md font-light leading-relaxed text-white/50">{translatedFeatured.excerpt}</p>
                </div>
              </div>
            </BorderGlow>
          </div>
        </div>
      </section>

      {/* Post Listing Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("blog.listing_label")}
            title={
              <>
                {t("blog.listing_title")}<span className="gradient-text">{t("blog.listing_title_span")}</span>
              </>
            }
            description={t("blog.listing_desc")}
          />
          <div className="mt-12">
            <BlogExplorer posts={translatedPosts} />
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}

