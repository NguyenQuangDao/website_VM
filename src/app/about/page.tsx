import type { Metadata } from "next";
import GlobalCTA from "@/components/GlobalCTA";
import ScrollStack from "@/components/react-bits/ScrollStack";
import LogoLoop from "@/components/react-bits/LogoLoop";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import StatGrid from "@/components/shared/StatGrid";
import { culturePoints, partners, stats, timelineItems, values } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: "Lịch sử, tầm nhìn, sứ mệnh và giá trị cốt lõi của VINMOC Group."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Building Sustainable Prosperity for Global Investors"
        description="Từ năm 2015, VINMOC Group phát triển hệ sinh thái tri thức, đào tạo và công nghệ để đồng hành cùng nhà đầu tư trên hành trình tăng trưởng bền vững."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80"
        stat={{ value: "2015", label: "Năm khởi đầu hành trình VINMOC" }}
      />

      <section className="-mt-14 bg-white pb-20">
        <div className="section-shell relative z-20">
          <StatGrid stats={stats} />
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.7fr_1fr]">
          <SectionHeading
            align="left"
            inverse
            label="Company timeline"
            title={
              <>
                Một hành trình phát triển có <span className="gradient-text">hệ thống</span>
              </>
            }
            description="Các mốc lịch sử chính giúp người dùng hiểu chiều sâu thương hiệu, từ nền tảng đào tạo đến sản phẩm AI và định hướng toàn cầu."
          />
          <ScrollStack items={timelineItems} />
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell">
          <SectionHeading
            label="Vision / Mission / Values"
            title={
              <>
                Tri thức, công nghệ và cộng đồng cùng hướng tới <span className="gradient-text">thịnh vượng bền vững</span>
              </>
            }
            description="VINMOC đặt trọng tâm vào giá trị dài hạn, tư duy hệ thống và khả năng đồng hành cùng nhà đầu tư toàn cầu."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-card">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-gold-dark">Tầm nhìn</p>
              <h3 className="mt-4 font-heading text-2xl font-black text-ink-heading">Hệ sinh thái tri thức và công nghệ tài chính hàng đầu</h3>
              <p className="mt-4 text-[15px] leading-7 text-ink-body">Đồng hành cùng nhà đầu tư toàn cầu bằng sản phẩm, đào tạo và cộng đồng.</p>
            </article>
            <article className="rounded-[24px] border border-black/[0.06] bg-navy p-7 text-white shadow-card-lg">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-gold">Sứ mệnh</p>
              <h3 className="mt-4 font-heading text-2xl font-black text-white">Trang bị kiến thức, hệ thống và công cụ phù hợp</h3>
              <p className="mt-4 text-[15px] leading-7 text-white/62">Giúp nhà đầu tư đạt được tăng trưởng bền vững trên thị trường tài chính.</p>
            </article>
            <article className="rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-card">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-gold-dark">Giá trị</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {values.map((value) => (
                  <span className="rounded-full bg-gold/10 px-3 py-1.5 text-xs font-black text-gold-dark" key={value}>
                    {value}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            label="Corporate culture"
            title={
              <>
                Văn hóa vận hành rõ ràng, dài hạn và <span className="gradient-text">liên tục học hỏi</span>
              </>
            }
            description="Các điểm văn hóa này là nền để VINMOC triển khai đào tạo, công nghệ và cộng đồng một cách nhất quán."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {culturePoints.map((point) => (
              <div className="rounded-[20px] border border-black/[0.06] bg-white p-5 shadow-card" key={point}>
                <p className="font-heading text-base font-bold text-ink-heading">{point}</p>
              </div>
            ))}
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
