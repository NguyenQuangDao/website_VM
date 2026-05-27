import type { Metadata } from "next";
import Image from "next/image";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BlogExplorer from "@/components/shared/BlogExplorer";
import { blogPosts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tin tức, sự kiện, hoạt động cộng đồng và nội dung giáo dục từ VINMOC Group."
};

export default function BlogPage() {
  const featured = blogPosts[0];

  return (
    <>
      <PageHero
        title="News, Events & Education from VINMOC"
        description="Không gian nội dung cho tin tức, sự kiện, hoạt động cộng đồng và bài viết thương hiệu của VINMOC Group."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
        stat={{ value: "4", label: "Nhóm nội dung: News, Events, Community, Education" }}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1fr] lg:items-center">
            <SectionHeading
              align="left"
              label="Featured article"
              title={
                <>
                  Bài viết nổi bật về <span className="gradient-text">Ebila AI</span>
                </>
              }
              description="Blog giữ cấu trúc filter/search để sẵn sàng mở rộng thành content hub khi có CMS."
            />
            <article className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-card-lg">
              <div className="relative aspect-[16/9]">
                <Image src={featured.coverImage} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[11px] font-black uppercase tracking-[0.08em] text-navy">
                  {featured.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl font-black text-ink-heading">{featured.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-body">{featured.excerpt}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
        <div className="section-shell">
          <SectionHeading
            label="Post listing"
            title={
              <>
                Tìm nội dung theo category và <span className="gradient-text">từ khóa</span>
              </>
            }
            description="Các điều khiển filter/search hoạt động bằng local state để mô phỏng trải nghiệm content hub."
          />
          <div className="mt-12">
            <BlogExplorer posts={blogPosts} />
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
