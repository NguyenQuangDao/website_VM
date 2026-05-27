import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import MagicBento from "@/components/react-bits/MagicBento";
import LogoLoop from "@/components/react-bits/LogoLoop";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import { partners, products } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Ecosystem",
  description: "Ebila, Ebila AI, khóa học offline và tư vấn/huấn luyện trong hệ sinh thái VINMOC."
};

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

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell">
          <SectionHeading
            label="Product ecosystem"
            title={
              <>
                Mỗi sản phẩm giữ một vai trò trong hành trình <span className="gradient-text">tri thức, công nghệ và cộng đồng</span>
              </>
            }
            description="Các module dưới đây dùng cùng một hệ thống visual để người dùng hiểu quan hệ giữa sản phẩm và dịch vụ."
          />
          <MagicBento
            className="mt-12"
            items={products.map((product) => ({
              title: product.name,
              subtitle: product.tag,
              description: product.description,
              href: product.ctaHref,
              image: product.image,
              meta: "Ecosystem"
            }))}
          />
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white lg:py-28">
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
          <div className="relative rounded-[28px] border border-white/10 bg-white/[0.055] p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {products.map((product, index) => (
                <div className="rounded-[22px] border border-white/10 bg-navy-deep/60 p-5" key={product.id}>
                  <p className="font-mono text-sm font-black text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-heading text-2xl font-black text-white">{product.name}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-white/62">{product.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.76fr] lg:items-center">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] shadow-card-lg">
            <Image src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[20px] border border-white/12 bg-navy-deep/72 p-5 text-white backdrop-blur-md">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-gold">Use case</p>
              <h3 className="mt-3 font-heading text-2xl font-black">Learning, signals, workshop, advisory</h3>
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
            <Link className="btn-gold mt-8 inline-flex h-13 items-center justify-center gap-2 px-7 text-sm font-black" href="/contact">
              Contact Us
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>
        </div>
        <div className="section-shell mt-14">
          <LogoLoop logos={partners} />
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
