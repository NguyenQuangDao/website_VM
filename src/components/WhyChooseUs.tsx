"use client";

import { Card, CardBody, Chip } from "@heroui/react";
import { RiFlowChart, RiPlantLine, RiRobot2Line } from "react-icons/ri";

const reasons = [
  {
    title: "Hệ thống",
    desc: "Hệ thống hóa kiến thức thành lộ trình bài bản, giúp nhà đầu tư định hình con đường phát triển rõ ràng.",
    icon: RiFlowChart,
    color: "#6C63FF"
  },
  {
    title: "Bền vững",
    desc: "Tập trung vào tư duy nền tảng cốt lõi, ưu tiên giá trị dài hạn hơn lợi ích ngắn hạn.",
    icon: RiPlantLine,
    color: "#00C9A7"
  },
  {
    title: "Công nghệ",
    desc: "Hỗ trợ nhà đầu tư bằng công nghệ hiện đại, dữ liệu cập nhật và công cụ theo xu hướng thị trường.",
    icon: RiRobot2Line,
    color: "#FF6B6B"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-shell grid grid-cols-1 gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-24" id="why">
      <div className="reveal lg:sticky lg:top-28 lg:self-start">
        <Chip className="neu-badge text-primary" size="sm">
          Why VINMOC
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight text-[#2D3748] sm:text-[40px]">
          Vì sao nhà đầu tư chọn <span className="gradient-text">VINMOC Group?</span>
        </h2>
        <p className="mt-5 text-[17px] leading-8 text-[#718096]">
          Chúng tôi không chỉ cung cấp thông tin, mà xây dựng một hệ thống học tập, công cụ và cộng đồng giúp nhà đầu tư ra quyết định kỷ luật hơn.
        </p>
      </div>

      <div className="space-y-6">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;

          return (
            <Card className="neu-raised reveal border-none p-0" key={reason.title}>
              <CardBody className="grid gap-5 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                <div className="neu-icon-circle" style={{ color: reason.color }}>
                  <Icon aria-hidden size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[#718096]">0{index + 1}</span>
                    <h3 className="font-heading text-2xl font-bold text-[#2D3748]">{reason.title}</h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-7 text-[#718096]">{reason.desc}</p>
                </div>
                <div className="hidden h-20 w-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 sm:block" />
              </CardBody>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
