import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiHandbagLine, RiPhoneLine } from "react-icons/ri";
import BorderGlow from "@/components/react-bits/BorderGlow";

export default function GlobalCTA() {
  return (
    <section className="bg-black py-16 lg:py-24 border-t border-white/5">
      <div className="section-shell">
        <BorderGlow className="border border-white/5 bg-black shadow-card-lg">
          <div className="relative overflow-hidden rounded-[24px] p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(212,175,55,0.12),transparent_32%)] pointer-events-none" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="max-w-4xl text-display-lg font-light leading-tight text-white">
                  Kết nối với VINMOC để khám phá giải pháp đầu tư, đào tạo và công nghệ tài chính phù hợp.
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Book a Meeting", icon: RiPhoneLine },
                    { label: "Become a Partner", icon: RiHandbagLine },
                    { label: "Join VINMOC", icon: RiBriefcaseLine }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col items-start" key={item.label}>
                        <Icon aria-hidden className="text-gold" size={20} />
                        <p className="mt-3 text-body-md font-light text-white/60">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 lg:flex-col shrink-0">
                <Link className="btn-gold inline-flex h-12 items-center justify-center gap-2 px-7 text-button-sm font-normal" href="/contact">
                  Book a Meeting
                  <RiArrowRightLine aria-hidden size={18} />
                </Link>
                <Link className="btn-ghost inline-flex h-12 items-center justify-center px-7 text-button-sm font-normal" href="/career">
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
