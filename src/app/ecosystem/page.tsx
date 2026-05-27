import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { partners } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Ecosystem",
  description: "Ebila, Ebila AI, khóa học offline và tư vấn/huấn luyện trong hệ sinh thái VINMOC."
};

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

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        title="The VINMOC Product & Learning Ecosystem"
        description="Giới thiệu toàn bộ hệ sinh thái sản phẩm và thương hiệu của VINMOC: ebila.net, ebila.ai, khóa học offline và tư vấn/huấn luyện."
        primaryLabel="Explore"
        primaryHref="/contact"
        secondaryLabel="Book a Meeting"
        secondaryHref="/contact"
        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80"
        stat={{ value: "4", label: "Mảnh ghép chính trong hệ sinh thái" }}
      />

      {/* Bento Product Grid Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell">
          <SectionHeading
            label="Product ecosystem"
            title={
              <>
                Mỗi sản phẩm giữ một vai trò trong hành trình <span className="gradient-text">tri thức, công nghệ và cộng đồng</span>
              </>
            }
            description="Các module dưới đây dùng cùng một hệ thống và phong cách để người dùng hiểu mối quan hệ giữa sản phẩm và dịch vụ."
          />
          
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bentoProducts.map((item, index) => (
              <Link aria-label={item.title} className={`${item.colSpan} block`} href={item.href} key={item.title}>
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
                        <p className="text-micro font-light uppercase tracking-[0.12em] text-gold">{item.tag}</p>
                        <h3 className="mt-2 text-heading-md font-normal text-white leading-snug">{item.title}</h3>
                        <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">{item.subtitle}</p>
                      </div>

                      <div className="mt-auto pt-6">
                        <span className="inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3">
                          Explore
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
            label="Ecosystem flow"
            title={
              <>
                Từ học tập đến công cụ AI và <span className="gradient-text">đồng hành cá nhân hóa</span>
              </>
            }
            description="Flow giữ cấu trúc đơn giản để người dùng hiểu điểm bắt đầu phù hợp: học kiến thức, cập nhật thị trường, tham gia workshop hoặc đặt lịch tư vấn."
          />
          <div className="relative rounded-[28px] border border-white/5 bg-white/[0.01] p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {bentoProducts.map((product, index) => (
                <BorderGlow className="rounded-[22px] border border-white/5 bg-black/60 p-5" key={product.title}>
                  <p className="font-mono text-micro font-light text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-heading-md font-normal text-white">{product.title}</h3>
                  <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">{product.subtitle}</p>
                </BorderGlow>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Case / CTA Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.76fr] lg:items-center">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] border border-white/5 shadow-card-lg">
            <Image src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[20px] border border-white/5 bg-black/80 p-5 text-white backdrop-blur-md">
              <p className="text-micro font-light uppercase tracking-[0.14em] text-gold">Use case</p>
              <h3 className="mt-2 text-heading-md font-normal">Learning, signals, workshop, advisory</h3>
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              label="Product CTA"
              title={
                <>
                  Kết nối đúng sản phẩm với đúng <span className="gradient-text">nhu cầu đầu tư</span>
                </>
              }
              description="Trang Ecosystem đóng vai trò định tuyến người dùng về sản phẩm hoặc hành động liên hệ."
            />
            <Link className="btn-gold mt-8 inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href="/contact">
              Contact Us
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>
        </div>
        
        {/* Partner Logos Strip at bottom */}
        <div className="section-shell mt-16 border-t border-white/5 pt-12">
          <p className="text-center text-micro-cap font-light uppercase tracking-[0.16em] text-white/30 mb-6">
            Trusted by partners worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {partners.map((partner) => (
              <span
                key={partner}
                className="font-heading text-body-lg font-light text-white/40 tracking-wider hover:text-white/80 transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
