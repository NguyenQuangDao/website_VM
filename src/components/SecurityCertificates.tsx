"use client";

import { Card, CardBody, Chip } from "@heroui/react";
import { RiFileShield2Line, RiLockPasswordLine, RiShieldCheckLine, RiVerifiedBadgeLine } from "react-icons/ri";

const trustBadges = [
  {
    title: "Bảo mật website",
    desc: "Ưu tiên kết nối an toàn, bảo vệ dữ liệu form và trải nghiệm truy cập ổn định.",
    icon: RiLockPasswordLine,
    color: "#6C63FF"
  },
  {
    title: "Minh bạch dữ liệu",
    desc: "Cam kết xử lý thông tin liên hệ, ứng tuyển và hợp tác theo mục đích rõ ràng.",
    icon: RiFileShield2Line,
    color: "#00C9A7"
  },
  {
    title: "Chứng nhận đối tác",
    desc: "Khu vực dành cho logo, chứng chỉ và các xác nhận hợp tác khi có dữ liệu thật.",
    icon: RiVerifiedBadgeLine,
    color: "#FFB800"
  },
  {
    title: "Trust hub",
    desc: "Tổng hợp thành tựu, đối tác, testimonial, báo chí và giải thưởng của VINMOC.",
    icon: RiShieldCheckLine,
    color: "#FF6B6B"
  }
];

export default function SecurityCertificates() {
  return (
    <section className="section-shell py-16 lg:py-20" id="security">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Security & Certificates
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Niềm tin, bảo mật và <span className="gradient-text">minh bạch</span>
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trustBadges.map((badge) => {
          const Icon = badge.icon;

          return (
            <Card className="neu-flat reveal border-none p-0" key={badge.title}>
              <CardBody className="p-5">
                <div className="neu-icon-circle !h-12 !w-12" style={{ color: badge.color }}>
                  <Icon aria-hidden size={23} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#2D3748]">{badge.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#718096]">{badge.desc}</p>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
