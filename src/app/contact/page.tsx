import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightLine, RiGlobalLine, RiMailLine, RiMapPinLine, RiPhoneLine } from "react-icons/ri";
import ContactForm from "@/components/shared/ContactForm";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";

export const metadata: Metadata = {
  title: "Contact",
  description: "Liên hệ VINMOC Group để đặt lịch, hợp tác hoặc ứng tuyển."
};

const channels = [
  { label: "Kênh Việt Nam", desc: "Tiếp nhận nhu cầu tư vấn, đào tạo và hợp tác trong nước.", icon: RiMapPinLine },
  { label: "Kênh quốc tế", desc: "Đồng hành cùng nhà đầu tư và đối tác ở các thị trường ngoài Việt Nam.", icon: RiGlobalLine },
  { label: "Email", desc: "Gửi thông tin chi tiết để đội ngũ VINMOC phản hồi đúng nhu cầu.", icon: RiMailLine },
  { label: "Booking", desc: "Đặt lịch trao đổi cho dịch vụ, sản phẩm hoặc cơ hội hợp tác.", icon: RiPhoneLine }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact VINMOC for Advisory, Partnership or Career"
        description="Chọn đúng nhu cầu, gửi thông tin cơ bản và đội ngũ VINMOC sẽ có cơ sở để phản hồi phù hợp."
        primaryLabel="Contact Us"
        primaryHref="https://vinmoc.com/corporate/contact/"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80"
        stat={{ value: "5", label: "Nhu cầu form: tư vấn, huấn luyện, công nghệ, hợp tác, ứng tuyển" }}
        vantaBackground="waves"
      />

      {/* Contact Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.74fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              label="Contact channels"
              title={
                <>
                  Gửi thông tin theo đúng <span className="gradient-text">nhu cầu của bạn</span>
                </>
              }
              description="Form này chạy frontend-only trong phạm vi hiện tại, có validate và success state để sẵn sàng nối backend/CMS sau."
            />
            
            {/* Contact Channels Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <BorderGlow className="rounded-xl border border-white/5 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 hover:bg-white/[0.02] transition-all" key={channel.label}>
                    <Icon aria-hidden className="text-gold" size={24} />
                    <h3 className="mt-4 text-heading-sm font-normal text-white">{channel.label}</h3>
                    <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">{channel.desc}</p>
                  </BorderGlow>
                );
              })}
            </div>
            
            <Link
              className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3"
              href="https://vinmoc.com/corporate/contact/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Open corporate contact page
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>
          
          <ContactForm />
        </div>
      </section>
    </>
  );
}
