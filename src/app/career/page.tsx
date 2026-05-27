import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiCheckLine, RiMapPinLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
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
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            label="Working culture"
            title={
              <>
                Môi trường dành cho người thích học, xây hệ thống và <span className="gradient-text">tạo giá trị dài hạn</span>
              </>
            }
            description="Các điểm văn hóa được lấy từ định hướng nội bộ trong plan website VINMOC."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {culturePoints.slice(0, 4).map((point) => (
              <div className="rounded-[20px] border border-black/[0.06] bg-white p-5 shadow-card" key={point}>
                <RiCheckLine aria-hidden className="text-gold-dark" size={22} />
                <p className="mt-4 font-heading text-base font-bold text-ink-heading">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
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
              <div className="rounded-[22px] border border-black/[0.06] bg-white p-6 shadow-card" key={benefit}>
                <p className="font-heading text-base font-bold text-ink-heading">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white lg:py-28">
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
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {jobs.map((job) => (
              <article className="rounded-[24px] border border-white/10 bg-white/[0.055] p-6" key={job.id}>
                <RiBriefcaseLine aria-hidden className="text-gold" size={28} />
                <h3 className="mt-5 font-heading text-2xl font-black text-white">{job.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-white/56">
                  <span className="rounded-full bg-white/10 px-3 py-1">{job.department}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
                    <RiMapPinLine aria-hidden size={13} />
                    {job.location}
                  </span>
                </div>
                <p className="mt-5 text-[15px] leading-7 text-white/62">{job.description}</p>
                <ul className="mt-5 space-y-3">
                  {job.requirements.map((item) => (
                    <li className="flex gap-3 text-sm text-white/62" key={item}>
                      <RiCheckLine aria-hidden className="mt-0.5 shrink-0 text-gold" size={17} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link className="mt-7 inline-flex items-center gap-2 text-sm font-black text-gold transition-all hover:gap-3" href="/contact">
                  Join VINMOC
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
