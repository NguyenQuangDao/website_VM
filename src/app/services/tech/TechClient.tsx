"use client";

import Link from "next/link";
import Image from "next/image";
import { RiArrowRightLine, RiCpuLine, RiMessage3Line, RiLineChartLine, RiShieldFlashLine, RiTimerFlashLine, RiEmotionHappyLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import FAQAccordion from "@/components/shared/FAQAccordion";
import { useTranslation } from "react-i18next";

export default function TechClient() {
  const { t } = useTranslation();

  const techFeatures = [
    {
      title: t("tech_page.signals_title"),
      desc: t("tech_page.signals_desc"),
      icon: RiCpuLine,
      colSpan: "lg:col-span-2 lg:row-span-2",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    },
    {
      title: t("tech_page.assistant_title"),
      desc: t("tech_page.assistant_desc"),
      icon: RiMessage3Line,
      colSpan: "lg:col-span-1",
    },
    {
      title: t("tech_page.performance_title"),
      desc: t("tech_page.performance_desc"),
      icon: RiLineChartLine,
      colSpan: "lg:col-span-1",
    },
    {
      title: t("tech_page.analysis_title"),
      desc: t("tech_page.analysis_desc"),
      icon: RiShieldFlashLine,
      colSpan: "lg:col-span-1",
    },
    {
      title: t("tech_page.save_time_title"),
      desc: t("tech_page.save_time_desc"),
      icon: RiTimerFlashLine,
      colSpan: "lg:col-span-1",
    },
    {
      title: t("tech_page.emotion_title"),
      desc: t("tech_page.emotion_desc"),
      icon: RiEmotionHappyLine,
      colSpan: "lg:col-span-1",
    },
  ];

  const faqs = [
    {
      question: t("faqs.0.question", "Tín hiệu giao dịch AI hoạt động như thế nào?"),
      answer: t("faqs.0.answer", "Tín hiệu giao dịch AI của Ebila được tạo ra thông qua bộ máy phân tích nhiều lớp. Nó kết hợp các mô hình hội tụ kỹ thuật, mô hình giá lịch sử, các chỉ báo tiên tiến và hành vi thị trường theo thời gian thực để lọc ra các tín hiệu chất lượng cao nhất.")
    },
    {
      question: t("faqs.1.question", "Tôi có cần kinh nghiệm giao dịch để sử dụng công cụ AI này không?"),
      answer: t("faqs.1.answer", "Không. Ebila được thiết kế cho tất cả mọi người - từ người mới bắt đầu đến nhà đầu tư chuyên nghiệp. Mỗi tín hiệu đều được phân tích và xác thực rõ ràng điểm vào lệnh, cắt lỗ và chốt lời cụ thể.")
    },
    {
      question: t("faqs.2.question", "Dữ liệu nào được AI sử dụng để phân tích xu hướng?"),
      answer: t("faqs.2.answer", "AI của Ebila xử lý dữ liệu thị trường theo thời gian thực, bao gồm biến động giá, xu hướng khối lượng, các chỉ báo kỹ thuật cốt lõi và các chỉ báo hành vi để đưa ra đề xuất mua/bán tối ưu.")
    }
  ];

  return (
    <>
      <PageHero
        title={t("tech_page.hero_title")}
        description={t("tech_page.hero_desc")}
        primaryLabel={t("ecosystem.hero_btn_explore")}
        primaryHref="#features"
        secondaryLabel={t("home.about.learn_more")}
        secondaryHref="/about"
        image="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80"
        stat={{ value: "24/7", label: t("services.hero_stat") }}
        vantaBackground="topology"
      />

      {/* Bento Grid Features Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10" id="features">
        <div className="section-shell">
          <SectionHeading
            label={t("tech_page.features_title")}
            title={
              <>
                Công nghệ đột phá <span className="gradient-text">Ebila AI</span>
              </>
            }
            description={t("tech_page.features_desc")}
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {techFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <BorderGlow
                  key={index}
                  className={`${item.colSpan} border border-white/15 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/50 transition-all p-1`}
                >
                  <div className="group relative flex min-h-[260px] h-full flex-col overflow-hidden rounded-[22px] p-6 justify-between">
                    {item.image && (
                      <div className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/85" />
                      </div>
                    )}

                    <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                      <div className="flex items-start justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold">
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-micro font-light text-white/30">
                          0{index + 1}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-heading-md font-normal text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trial Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              inverse
              label={t("tech_page.pricing_title")}
              title={
                <>
                  Tối ưu hóa lợi nhuận <span className="gradient-text">ngay hôm nay</span>
                </>
              }
              description={t("tech_page.pricing_desc")}
            />
          </div>
          <Link
            className="btn-gold inline-flex h-12 items-center justify-center gap-2 px-8 text-button-sm font-normal"
            href="/contact"
          >
            {t("tech_page.pricing_btn")}
            <RiArrowRightLine aria-hidden size={18} />
          </Link>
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
                Câu hỏi thường gặp <span className="gradient-text">về Ebila AI</span>
              </>
            }
            description={t("services.faq_desc")}
          />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
