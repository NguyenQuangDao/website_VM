import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine, RiCheckLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import MagicBento from "@/components/react-bits/MagicBento";
import FAQAccordion from "@/components/shared/FAQAccordion";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import { faqs, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: "Investment knowledge, coaching and financial technology solutions by VINMOC Group."
};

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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Investment Knowledge, Coaching & Financial Technology Solutions"
        description="Các dịch vụ của VINMOC kết nối tri thức, huấn luyện và công nghệ để giúp nhà đầu tư phát triển bền vững."
        primaryLabel="Book Consultation"
        primaryHref="/contact"
        secondaryLabel="Explore Products"
        secondaryHref="/ecosystem"
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80"
        stat={{ value: "3", label: "Trụ cột: Mindset, Skill, Tools" }}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell">
          <SectionHeading
            label="Service categories"
            title={
              <>
                Dịch vụ được thiết kế theo hành trình <span className="gradient-text">nhà đầu tư bền vững</span>
              </>
            }
            description="Mỗi nhóm dịch vụ có CTA rõ ràng, lợi ích cụ thể và liên kết về trang liên hệ để đặt lịch."
          />
          <MagicBento
            className="mt-12"
            items={services.map((service) => ({
              title: service.title,
              subtitle: service.shortDescription,
              description: service.description,
              href: service.ctaHref,
              image: service.image,
              meta: service.ctaLabel
            }))}
          />
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1fr] lg:items-start">
          <SectionHeading
            align="left"
            inverse
            label="Service process"
            title={
              <>
                The road to <span className="gradient-text">enduring success</span>
              </>
            }
            description="VINMOC gom dịch vụ quanh ba lớp trọng tâm để tránh trải nghiệm rời rạc: tư duy, kỹ năng và công cụ."
          />
          <div className="space-y-5">
            {focusSteps.map((step, index) => (
              <article className="rounded-[22px] border border-white/10 bg-white/[0.055] p-6" key={step.title}>
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 font-mono text-sm font-black text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-black text-white">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-white/62">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
        <div className="section-shell">
          <SectionHeading
            label="Pricing preview"
            title={
              <>
                Gói dịch vụ có thể tinh chỉnh theo nhu cầu <span className="gradient-text">cá nhân hoặc đối tác</span>
              </>
            }
            description="Khi chưa công bố mức giá cố định, website giữ cấu trúc gói để đội ngũ VINMOC dễ cập nhật sau."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((item) => (
              <article className="rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-card" key={item.name}>
                <h3 className="font-heading text-2xl font-black text-ink-heading">{item.name}</h3>
                <p className="mt-4 text-[15px] leading-7 text-ink-body">{item.note}</p>
                <ul className="mt-6 space-y-3">
                  {["Book a Meeting", "Contact Us", "Learn more"].map((feature) => (
                    <li className="flex items-center gap-3 text-sm font-semibold text-ink-body" key={feature}>
                      <RiCheckLine aria-hidden className="text-gold-dark" size={18} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link className="mt-7 inline-flex items-center gap-2 text-sm font-black text-gold-dark transition-all hover:gap-3" href="/contact">
                  Book a Meeting
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.72fr_1fr]">
          <SectionHeading
            align="left"
            label="FAQ"
            title={
              <>
                Câu hỏi thường gặp về <span className="gradient-text">dịch vụ VINMOC</span>
              </>
            }
            description="Các câu trả lời giữ ngắn, rõ và đưa người dùng về hành động liên hệ phù hợp."
          />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
