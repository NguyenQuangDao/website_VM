import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiHandbagLine, RiPhoneLine } from "react-icons/ri";
import BorderGlow from "@/components/react-bits/BorderGlow";

export default function GlobalCTA() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="section-shell">
        <BorderGlow className="border border-white/10 bg-gradient-to-br from-navy to-navy-deep shadow-card-lg">
          <div className="relative overflow-hidden rounded-[24px] p-7 text-white sm:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,182,6,0.16),transparent_32%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="max-w-4xl font-heading text-[32px] font-black leading-tight text-white sm:text-[44px]">
                  Kết nối với VINMOC để khám phá giải pháp đầu tư, đào tạo và công nghệ tài chính phù hợp.
                </h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Book a Meeting", icon: RiPhoneLine },
                    { label: "Become a Partner", icon: RiHandbagLine },
                    { label: "Join VINMOC", icon: RiBriefcaseLine }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div className="rounded-[18px] border border-white/10 bg-white/[0.055] p-4" key={item.label}>
                        <Icon aria-hidden className="text-gold" size={22} />
                        <p className="mt-3 text-sm font-bold text-white/78">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 lg:flex-col">
                <Link className="btn-gold inline-flex h-13 items-center justify-center gap-2 px-7 text-sm font-black" href="/contact">
                  Book a Meeting
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
                <Link className="btn-ghost inline-flex h-13 items-center justify-center px-7 text-sm font-black" href="/career">
                  Join VINMOC
                </Link>
              </div>
            </div>
          </div>
        </BorderGlow>
      </div>
    </section>
  );
}
