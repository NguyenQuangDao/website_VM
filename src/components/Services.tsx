"use client";

import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Divider } from "@heroui/react";
import { RiArrowRightLine, RiBarChartLine, RiBookOpenLine, RiRobot2Line } from "react-icons/ri";

const services = [
  {
    icon: RiBarChartLine,
    title: "Tư vấn đầu tư",
    desc: "Cá nhân hóa chiến lược, tối ưu hiệu suất đầu tư và quản trị rủi ro theo từng mục tiêu tài chính.",
    color: "#6C63FF",
    tags: ["Chiến lược", "Rủi ro", "Đồng hành"],
    status: "Consulting",
    cta: "Đặt lịch tư vấn"
  },
  {
    icon: RiBookOpenLine,
    title: "Huấn luyện đầu tư",
    desc: "Chương trình huấn luyện, workshop và cộng đồng học viên giúp nâng cao kỹ năng phân tích thị trường.",
    color: "#00C9A7",
    tags: ["Coaching", "Workshop", "Community"],
    status: "Education",
    cta: "Khám phá chương trình"
  },
  {
    icon: RiRobot2Line,
    title: "Công nghệ tài chính",
    desc: "Công cụ dữ liệu, bản tin tín hiệu và AI hỗ trợ nhà đầu tư cá nhân lẫn doanh nghiệp bắt nhịp thị trường.",
    color: "#FF6B6B",
    tags: ["Ebila AI", "Signals", "Dashboard"],
    status: "Fintech",
    cta: "Xem giải pháp"
  }
];

export default function Services() {
  return (
    <section className="section-shell py-20 lg:py-24" id="services">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Services
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Ba trụ cột giúp nhà đầu tư <span className="gradient-text">phát triển bền vững</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          VINMOC kết nối tư vấn, đào tạo và công nghệ để tạo một hành trình đầu tư rõ ràng, có hệ thống và có thể đo lường.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Card
              className="neu-raised reveal group cursor-pointer rounded-[24px] border-none p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-[16px_16px_32px_#C8D0D8,-8px_-8px_16px_#FFFFFF]"
              isHoverable
              key={service.title}
            >
              <CardHeader className="relative flex items-center gap-4 p-6 pb-2">
                <div className="neu-icon-circle" style={{ background: `${service.color}15`, color: service.color }}>
                  <Icon aria-hidden size={28} />
                </div>
                <Chip className="neu-badge absolute right-4 top-4" size="sm" style={{ color: service.color }} variant="flat">
                  {service.status}
                </Chip>
              </CardHeader>
              <CardBody className="px-6 py-3">
                <h3 className="font-heading text-xl font-semibold text-[#2D3748]">{service.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-[#718096]">{service.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Chip className="neu-pressed" key={tag} size="sm" style={{ color: service.color }} variant="flat">
                      {tag}
                    </Chip>
                  ))}
                </div>
              </CardBody>
              <CardFooter className="block px-6 pb-6 pt-2">
                <Divider className="neu-divider mb-3" />
                <Button
                  as="a"
                  className="px-0 text-[14px] font-semibold"
                  endContent={<RiArrowRightLine aria-hidden size={18} />}
                  href="#contact"
                  radius="full"
                  size="sm"
                  style={{ color: service.color }}
                  variant="light"
                >
                  {service.cta}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
