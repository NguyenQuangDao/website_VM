"use client";

import { Button, Card, CardBody, Chip } from "@heroui/react";
import { RiArrowRightLine, RiBriefcaseLine, RiHandshakeLine, RiPhoneLine } from "react-icons/ri";

export default function GlobalCTA() {
  return (
    <section className="section-shell py-16 lg:py-20" id="partnership">
      <Card className="neu-raised reveal relative overflow-hidden rounded-[32px] border-none p-0">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <CardBody className="relative grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center lg:p-10">
          <div>
            <Chip className="neu-badge text-primary" size="sm">
              Ready to grow with VINMOC Group?
            </Chip>
            <h2 className="mt-6 max-w-3xl text-[32px] font-bold leading-tight text-[#2D3748] sm:text-[42px]">
              Kết nối với chúng tôi để khám phá giải pháp đầu tư, đào tạo và công nghệ tài chính phù hợp với bạn.
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3" id="career">
              <div className="neu-flat rounded-2xl p-4">
                <RiPhoneLine aria-hidden className="text-primary" size={22} />
                <p className="mt-3 text-sm font-semibold text-[#4A5568]">Book a Meeting</p>
              </div>
              <div className="neu-flat rounded-2xl p-4">
                <RiHandshakeLine aria-hidden className="text-secondary" size={22} />
                <p className="mt-3 text-sm font-semibold text-[#4A5568]">Become a Partner</p>
              </div>
              <div className="neu-flat rounded-2xl p-4">
                <RiBriefcaseLine aria-hidden className="text-[#FFB800]" size={22} />
                <p className="mt-3 text-sm font-semibold text-[#4A5568]">Join VINMOC</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 md:flex-col">
            <Button as="a" className="neu-btn-primary h-12 px-6 font-semibold" endContent={<RiArrowRightLine aria-hidden />} href="#contact" radius="full">
              Book a Meeting
            </Button>
            <Button as="a" className="neu-btn h-12 px-6 font-semibold text-[#4A5568]" href="#contact" radius="full">
              Become a Partner
            </Button>
          </div>
        </CardBody>
      </Card>
    </section>
  );
}
