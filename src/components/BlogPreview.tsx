"use client";

import { Button, Card, CardBody, CardFooter, Chip } from "@heroui/react";
import { RiArrowRightLine, RiCalendarEventLine, RiGlobalLine, RiHeartPulseLine, RiRunLine } from "react-icons/ri";

const posts = [
  {
    title: "Ebila AI tại Thái Lan và Dubai",
    category: "Ebila AI Global",
    desc: "Cập nhật hoạt động quốc tế của hệ sinh thái AI hỗ trợ phân tích thị trường.",
    icon: RiGlobalLine,
    color: "#6C63FF"
  },
  {
    title: "Sự kiện Tối đa hóa lợi nhuận",
    category: "Events",
    desc: "Các chương trình huấn luyện giúp nhà đầu tư nâng cao tư duy và kỷ luật giao dịch.",
    icon: RiCalendarEventLine,
    color: "#00C9A7"
  },
  {
    title: "Ironman, Tiền Phong, Long Biên",
    category: "Sports & Lifestyle",
    desc: "Tinh thần bền bỉ, kỷ luật và phát triển bản thân trong cộng đồng VINMOC.",
    icon: RiRunLine,
    color: "#FFB800"
  },
  {
    title: "Cashching Kids và hoạt động cộng đồng",
    category: "Community",
    desc: "Những chương trình giáo dục tài chính, thiện nguyện và kết nối cộng đồng.",
    icon: RiHeartPulseLine,
    color: "#FF6B6B"
  }
];

export default function BlogPreview() {
  return (
    <section className="section-shell py-20 lg:py-24" id="blog">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Blog & Events
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Tin tức, sự kiện và <span className="gradient-text">hoạt động cộng đồng</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Khu vực preview cho các bài viết thương hiệu, sự kiện đầu tư, hoạt động thể thao và thiện nguyện.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {posts.map((post) => {
          const Icon = post.icon;

          return (
            <Card className="neu-raised reveal border-none p-0" key={post.title}>
              <CardBody className="p-6">
                <div className="neu-icon-circle !h-12 !w-12" style={{ color: post.color }}>
                  <Icon aria-hidden size={23} />
                </div>
                <Chip className="neu-badge mt-5" size="sm" style={{ color: post.color }}>
                  {post.category}
                </Chip>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#2D3748]">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#718096]">{post.desc}</p>
              </CardBody>
              <CardFooter className="px-6 pb-6 pt-0">
                <Button as="a" className="px-0 text-sm font-semibold text-primary" endContent={<RiArrowRightLine aria-hidden />} href="#contact" variant="light">
                  Xem chi tiết
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
