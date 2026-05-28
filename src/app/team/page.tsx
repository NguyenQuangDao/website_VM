import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import TeamGrid from "@/components/shared/TeamGrid";
import { teamMembers } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Team",
  description: "Đội ngũ lãnh đạo, chuyên gia đầu tư, đào tạo và công nghệ của VINMOC Group."
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Core Team Behind the VINMOC Ecosystem"
        description="Đội ngũ lãnh đạo, chuyên gia đầu tư, đào tạo và công nghệ cùng vận hành một hệ sinh thái hướng tới nhà đầu tư toàn cầu."
        primaryLabel="Join VINMOC"
        primaryHref="/career"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
        stat={{ value: "4", label: "Nhóm năng lực chính trong đội ngũ" }}
        vantaBackground="clouds"
      />

      {/* Leadership Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell">
          <SectionHeading
            label="Leadership grid"
            title={
              <>
                Core team dẫn dắt <span className="gradient-text">hệ sinh thái VINMOC</span>
              </>
            }
            description="Các card có trạng thái hover và modal-ready detail để mở rộng thành hồ sơ nhân sự thật khi có dữ liệu chi tiết."
          />
          <div className="mt-12">
            <TeamGrid members={teamMembers} />
          </div>
        </div>
      </section>

      {/* Join Team Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeading
            align="left"
            inverse
            label="Join team"
            title={
              <>
                Cùng VINMOC xây dựng tri thức, công nghệ và <span className="gradient-text">cộng đồng đầu tư</span>
              </>
            }
            description="Career page là điểm tiếp theo cho ứng viên muốn tham gia các nhóm chuyên môn của VINMOC."
          />
          <Link className="btn-gold inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href="/career">
            Join VINMOC
            <RiArrowRightLine aria-hidden size={18} />
          </Link>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}
