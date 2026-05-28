import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Services",
  description: "Investment knowledge, coaching and financial technology solutions by VINMOC Group."
};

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
    href: "/ecosystem",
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
        vantaBackground="waves"
      />

      {/* Services Grid Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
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
          <div className="mt-12">
            <ScrollStack useWindowScroll={true} itemDistance={100} baseScale={0.88} rotationAmount={2} blurAmount={1}>
              {mockupServices.map((service, index) => (
                <ScrollStackItem key={service.title} itemClassName="h-auto min-h-[420px] md:min-h-0 md:h-[450px] border border-white/10 bg-[#0c0c0c] rounded-[32px] p-8 md:p-12 shadow-2xl">
                  <div className="grid md:grid-cols-2 gap-8 h-full items-center">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-white/5 h-[200px] md:h-full">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left justify-center">
                      <span className="font-mono text-heading-md font-light text-gold">0{index + 1}</span>
                      <h3 className="mt-2 text-display-md text-white font-normal leading-tight">{service.title}</h3>
                      <p className="mt-2 text-micro font-light uppercase tracking-[0.1em] text-gold">{service.subtitle}</p>
                      <p className="mt-4 text-body-md font-light leading-relaxed text-white/60">{service.description}</p>
                      
                      <div className="mt-6">
                        <Link
                          className="btn-gold inline-flex h-11 items-center justify-center gap-2 px-6 text-button-sm font-normal"
                          href={service.href}
                        >
                          Book Consultation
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
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-6 hover:border-gold/20 transition-all" key={step.title}>
                <div className="flex gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 font-mono text-micro font-light text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-heading-md font-normal text-white">{step.title}</h3>
                    <p className="mt-3 text-body-md font-light leading-relaxed text-white/50">{step.description}</p>
                  </div>
                </div>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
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
              <BorderGlow className="border border-white/5 bg-white/[0.01] p-6 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all flex flex-col justify-between" key={item.name}>
                <div>
                  <h3 className="text-heading-lg font-normal text-white">{item.name}</h3>
                  <p className="mt-4 text-body-md font-light leading-relaxed text-white/50">{item.note}</p>
                  <ul className="mt-6 space-y-3 border-t border-white/5 pt-4">
                    {["Book a Meeting", "Contact Us", "Learn more"].map((feature) => (
                      <li className="flex items-center gap-3 text-body-md font-light text-white/60" key={feature}>
                        <RiCheckLine aria-hidden className="text-gold" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/contact">
                  Book a Meeting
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
