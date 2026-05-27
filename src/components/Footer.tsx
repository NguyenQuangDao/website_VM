"use client";

import { Button, Chip, Divider, Input, Link } from "@heroui/react";
import { RiArrowRightSLine, RiBehanceLine, RiDribbbleLine, RiLinkedinLine, RiMailLine, RiTwitterLine } from "react-icons/ri";

const companyLinks = ["About", "Services", "Portfolio", "Team", "Contact"];
const serviceLinks = ["Web Development", "Mobile Apps", "UI/UX Design", "Cloud Solutions", "Digital Marketing"];
const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinLine },
  { label: "Twitter", icon: RiTwitterLine },
  { label: "Dribbble", icon: RiDribbbleLine },
  { label: "Behance", icon: RiBehanceLine }
];

function BrandLogo() {
  return (
    <Link aria-label="NEXUS home" className="gap-3" color="foreground" href="#home">
      <span className="neu-icon-circle flex !h-8 !w-8 items-center justify-center rounded-full">
        <span className="block h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="gradient-text font-heading text-[28px] font-bold leading-none">NEXUS</span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="neu-bg relative overflow-hidden pt-10">
      <Divider className="neu-divider absolute left-0 right-0 top-0" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -right-16 bottom-8 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />

      <div className="section-shell relative">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <BrandLogo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#718096]">
              Strategy, design, and engineering for companies ready to ship digital products with confidence.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Button
                    aria-label={social.label}
                    className="neu-flat h-10 w-10 min-w-10 text-[#4A5568]"
                    isIconOnly
                    key={social.label}
                    radius="full"
                    size="sm"
                    variant="light"
                  >
                    <Icon aria-hidden size={18} />
                  </Button>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-[#2D3748]">Company</h4>
            <div className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <Link
                  className="flex items-center gap-2 text-sm text-[#718096] transition-colors hover:text-primary"
                  color="foreground"
                  href={`#${link.toLowerCase()}`}
                  key={link}
                >
                  <RiArrowRightSLine aria-hidden size={16} />
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-[#2D3748]">Services</h4>
            <div className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <Link className="flex items-center gap-2 text-sm text-[#718096] transition-colors hover:text-primary" color="foreground" href="#services" key={link}>
                  <RiArrowRightSLine aria-hidden size={16} />
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-[#2D3748]">Stay Updated</h4>
            <p className="mt-5 text-sm leading-7 text-[#718096]">Get launch notes, design systems insight, and product strategy ideas.</p>
            <div className="neu-pressed mt-5 flex items-center gap-2 rounded-2xl p-2">
              <Input
                aria-label="Newsletter email"
                classNames={{
                  inputWrapper: "bg-transparent shadow-none",
                  input: "text-sm text-[#2D3748]"
                }}
                placeholder="Your email"
                radius="full"
                startContent={<RiMailLine aria-hidden className="text-primary" size={18} />}
                type="email"
                variant="flat"
              />
              <Button className="neu-btn-primary shrink-0 px-5 text-sm font-semibold" radius="full" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Divider className="neu-divider" />
        <div className="flex flex-col gap-4 py-6 text-[13px] text-[#718096] md:flex-row md:items-center md:justify-between">
          <p>© 2026 NEXUS. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span>Made with &hearts; using HeroUI</span>
            {["Next.js", "HeroUI", "Tailwind"].map((tech) => (
              <Chip className="neu-badge text-[#4A5568]" key={tech} size="sm">
                {tech}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
