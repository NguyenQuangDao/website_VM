"use client";

import {
  RiArrowRightSLine,
  RiFacebookCircleLine,
  RiGlobalLine,
  RiLinkedinBoxLine,
  RiSendPlaneLine,
  RiYoutubeLine
} from "react-icons/ri";

const companyLinks = [
  { label: "About us", href: "#about" },
  { label: "Our team", href: "#team" },
  { label: "Career", href: "#" },
  { label: "Contact", href: "#contact" }
];

const serviceLinks = [
  { label: "Investment Consulting", href: "#services" },
  { label: "Investment Coaching", href: "#services" },
  { label: "Financial Technology", href: "#services" },
  { label: "Booking", href: "#contact" }
];

const ecosystemLinks = [
  { label: "Ebila E-learning", href: "#ecosystem" },
  { label: "Ebila AI", href: "#ecosystem" },
  { label: "Offline Courses", href: "#ecosystem" },
  { label: "Signal Newsletter", href: "#ecosystem" }
];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinBoxLine, href: "#" },
  { label: "Facebook", icon: RiFacebookCircleLine, href: "#" },
  { label: "YouTube", icon: RiYoutubeLine, href: "#" },
  { label: "Website", icon: RiGlobalLine, href: "https://vinmoc.com" }
];

function FooterLinkGroup({ links, title }: { links: { href: string; label: string }[]; title: string }) {
  return (
    <div>
      <h4 className="mb-5 text-base font-semibold text-white">{title}</h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              className="group inline-flex items-center gap-1 text-sm text-white/50 transition-colors hover:text-gold"
              href={link.href}
            >
              <RiArrowRightSLine aria-hidden className="text-white/30 transition-colors group-hover:text-gold" size={14} />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1a1f35] pt-12">
      {/* Divider */}
      <div className="h-[1px] w-full bg-white/10" />

      <div className="section-shell max-w-7xl pb-0 pt-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a className="flex items-center gap-2" href="#home">
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="font-heading text-[26px] font-bold text-white">VINMOC</span>
            </a>
            <p className="mt-5 text-sm leading-7 text-white/50">
              Trao quyền cho nhà đầu tư toàn cầu thông qua tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    aria-label={social.label}
                    className="flex h-10 w-10 min-w-10 items-center justify-center border border-white/10 rounded-full bg-transparent text-white/50 hover:border-gold hover:text-gold transition-colors"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon aria-hidden size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          <FooterLinkGroup links={companyLinks} title="Company" />
          <FooterLinkGroup links={serviceLinks} title="Services" />
          <FooterLinkGroup links={ecosystemLinks} title="Ecosystem" />

          {/* Newsletter */}
          <div>
            <h4 className="mb-5 text-base font-semibold text-white">Stay Updated</h4>
            <p className="text-sm text-white/50">Đăng ký nhận thông tin mới nhất về đầu tư và sự kiện.</p>
            <div className="mt-4 flex gap-2">
              <input
                aria-label="Email subscription"
                className="bg-white/5 border border-white/10 rounded-xl h-11 px-4 text-white placeholder:text-white/30 text-sm w-full outline-none focus:border-gold hover:border-gold/30 transition-colors"
                placeholder="Email address"
                type="email"
              />
              <button
                aria-label="Subscribe to newsletter"
                className="btn-gold h-11 w-11 min-w-11 flex items-center justify-center rounded-xl"
              >
                <RiSendPlaneLine aria-hidden size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar Divider */}
        <div className="h-[1px] w-full bg-white/10 mt-12" />
        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-[13px] text-white/40">© 2026 VINMOC Group. All rights reserved.</p>
          <div className="flex gap-3">
            {["Next.js", "HeroUI", "Tailwind"].map((tech) => (
              <span
                className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/40"
                key={tech}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
