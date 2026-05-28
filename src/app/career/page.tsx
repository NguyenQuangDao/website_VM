import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiCheckLine, RiMapPinLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { culturePoints, jobs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Career",
  description: "Cơ hội nghề nghiệp và talent pool tại VINMOC Group."
};

const benefits = ["Tinh thần học tập liên tục", "Tư duy hệ thống", "Đổi mới bằng công nghệ", "Đồng hành cùng cộng đồng"];

export default function CareerPage() {
  return (
    <>
      <PageHero
        title="Build with VINMOC: Knowledge, Community & Fintech"
        description="Trang Career giới thiệu văn hóa làm việc, quyền lợi và các talent pool cho chuyên gia đầu tư, đào tạo và công nghệ."
        primaryLabel="Join VINMOC"
        primaryHref="/contact"
        secondaryLabel="Explore Team"
        secondaryHref="/team"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
        stat={{ value: "3", label: "Talent pool đang nhận thông tin ứng viên" }}
        vantaBackground="clouds"
      />

      {/* Working Culture Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            label="Working culture"
            title={
              <>
                Môi trường dành cho người thích học, xây hệ thống và <span className="gradient-text">tạo giá trị dài hạn</span>
              </>
            }
            description="Các điểm văn hóa được lấy từ định hướng nội bộ trong kế hoạch phát triển của VINMOC."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {culturePoints.slice(0, 4).map((point) => (
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 transition-all" key={point}>
                <RiCheckLine aria-hidden className="text-gold" size={22} />
                <p className="mt-4 text-heading-sm font-normal text-white">{point}</p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label="Benefits"
            title={
              <>
                Quyền lợi xoay quanh phát triển chuyên môn và <span className="gradient-text">hệ sinh thái</span>
              </>
            }
            description="Tạm giữ ở mức nội dung khái quát để tránh công bố thông tin tuyển dụng chưa được xác nhận."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {benefits.map((benefit) => (
              <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-6 shadow-card hover:border-gold/20 transition-all" key={benefit}>
                <p className="text-heading-sm font-normal text-white">{benefit}</p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            inverse
            label="Open positions"
            title={
              <>
                Talent pool cho đầu tư, đào tạo và <span className="gradient-text">fintech product</span>
              </>
            }
            description="Mỗi vị trí đưa người dùng về trang Contact, nơi chọn nhu cầu Ứng tuyển để gửi thông tin."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {jobs.map((job) => (
              <BorderGlow className="border border-white/5 bg-white/[0.01] p-6 rounded-xl hover:border-gold/20 transition-all flex flex-col justify-between" key={job.id}>
                <div>
                  <RiBriefcaseLine aria-hidden className="text-gold" size={28} />
                  <h3 className="mt-5 text-heading-lg font-normal text-white leading-tight">{job.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-micro font-light text-white/60">
                    <span className="rounded-full bg-white/5 px-3 py-1">{job.department}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                      <RiMapPinLine aria-hidden size={13} />
                      {job.location}
                    </span>
                  </div>
                  <p className="mt-5 text-body-md font-light leading-relaxed text-white/50">{job.description}</p>
                  <ul className="mt-5 space-y-3 border-t border-white/5 pt-4">
                    {job.requirements.map((item) => (
                      <li className="flex gap-3 text-body-md font-light text-white/50" key={item}>
                        <RiCheckLine aria-hidden className="mt-0.5 shrink-0 text-gold" size={17} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/contact">
                  Join VINMOC
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
