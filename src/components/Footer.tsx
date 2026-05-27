import Link from "next/link";
import {
  RiArrowRightSLine,
  RiFacebookCircleLine,
  RiGlobalLine,
  RiLinkedinBoxLine,
  RiSendPlaneLine,
  RiYoutubeLine
} from "react-icons/ri";
import { partners } from "@/lib/site-data";

const linkGroups = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our team", href: "/team" },
      { label: "Career", href: "/career" },
      { label: "Contact", href: "/contact" }
    ]
  },
  {
    title: "Services",
    links: [
      { label: "Investment Consulting", href: "/services" },
      { label: "Investment Coaching", href: "/services" },
      { label: "Financial Technology", href: "/services" },
      { label: "Booking", href: "/contact" }
    ]
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Ebila E-learning", href: "/ecosystem" },
      { label: "Ebila AI", href: "/ecosystem" },
      { label: "Offline Courses", href: "/ecosystem" },
      { label: "Signal Newsletter", href: "/ecosystem" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Events", href: "/blog" },
      { label: "FAQ", href: "/services" },
      { label: "Security", href: "/about" }
    ]
  }
];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinBoxLine, href: "#" },
  { label: "Facebook", icon: RiFacebookCircleLine, href: "#" },
  { label: "YouTube", icon: RiYoutubeLine, href: "#" },
  { label: "Website", icon: RiGlobalLine, href: "https://vinmoc.com" }
];

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/5">
      <div className="border-b border-white/5 py-6">
        <div className="section-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {partners.map((partner) => (
            <span className="font-heading text-caption font-light uppercase tracking-[0.15em] text-white/30" key={partner}>
              {partner}
            </span>
          ))}
        </div>
      </div>

      <div className="section-shell py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_2fr_1fr]">
          <div>
            <Link className="flex items-center gap-3" href="/">
              <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_12px_rgba(212,175,55,0.4)]" />
              <span className="font-heading text-heading-lg font-light text-white tracking-wide">VINMOC</span>
            </Link>
            <p className="mt-5 max-w-sm text-body-md font-light leading-7 text-white/50">
              Trao quyền cho nhà đầu tư toàn cầu thông qua tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors hover:border-gold hover:text-gold"
                    href={social.href}
                    key={social.label}
                    rel="noopener noreferrer"
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <Icon aria-hidden size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h4 className="font-heading text-body-lg font-normal text-white">{group.title}</h4>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link className="group inline-flex items-center gap-1 text-body-md font-light text-white/40 transition-colors hover:text-gold" href={link.href}>
                        <RiArrowRightSLine aria-hidden className="text-white/20 transition-colors group-hover:text-gold" size={14} />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-heading text-body-lg font-normal text-white">Stay Updated</h4>
            <p className="mt-5 text-body-md font-light leading-7 text-white/50">Đăng ký nhận thông tin mới nhất về đầu tư và sự kiện.</p>
            <div className="mt-4 flex gap-2">
              <input
                aria-label="Email subscription"
                className="h-11 w-full rounded-full border border-white/10 bg-white/[0.03] px-4 text-body-md text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold"
                placeholder="Email address"
                type="email"
              />
              <button aria-label="Subscribe to newsletter" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-black transition-transform hover:scale-105" type="button">
                <RiSendPlaneLine aria-hidden size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-caption font-light text-white/30">© 2026 VINMOC Group. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Next.js", "HeroUI", "ReactBits", "Tailwind"].map((tech) => (
              <span className="rounded-full border border-white/10 px-3 py-1 text-micro font-light text-white/35" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

