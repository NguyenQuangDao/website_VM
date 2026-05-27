"use client";

import { Button, Card, CardBody, CardFooter, Chip, Divider } from "@heroui/react";
import { RiArrowRightLine, RiBookOpenLine, RiGraduationCapLine, RiLineChartLine, RiRobot2Line } from "react-icons/ri";

const products = [
  {
    name: "ebila.net",
    tag: "E-learning",
    desc: "Nền tảng học đầu tư với khóa học, video, bài học và lộ trình phát triển kỹ năng.",
    icon: RiBookOpenLine,
    color: "#6C63FF"
  },
  {
    name: "ebila.ai",
    tag: "AI Signals",
    desc: "Bản tin tín hiệu và công nghệ AI hỗ trợ phân tích, cập nhật bối cảnh thị trường.",
    icon: RiRobot2Line,
    color: "#00C9A7"
  },
  {
    name: "Khóa học offline",
    tag: "Workshop",
    desc: "Các chương trình huấn luyện, coaching, sự kiện đào tạo và kết nối cộng đồng.",
    icon: RiGraduationCapLine,
    color: "#FFB800"
  },
  {
    name: "Tư vấn & huấn luyện",
    tag: "Advisory",
    desc: "Đồng hành cá nhân hóa, tối ưu hiệu suất đầu tư và quản trị rủi ro dài hạn.",
    icon: RiLineChartLine,
    color: "#FF6B6B"
  }
];

export default function Ecosystem() {
  return (
    <section className="section-shell py-20 lg:py-24" id="ecosystem">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Ecosystem
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Hệ sinh thái sản phẩm <span className="gradient-text">VINMOC Group</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Mỗi sản phẩm giữ một vai trò trong hành trình tri thức, công nghệ và cộng đồng đầu tư.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {products.map((product) => {
          const Icon = product.icon;

          return (
            <Card className="neu-raised reveal border-none p-0" key={product.name}>
              <CardBody className="p-6">
                <div className="flex items-start gap-4">
                  <div className="neu-icon-circle" style={{ color: product.color }}>
                    <Icon aria-hidden size={28} />
                  </div>
                  <div>
                    <Chip className="neu-badge mb-3" size="sm" style={{ color: product.color }}>
                      {product.tag}
                    </Chip>
                    <h3 className="font-heading text-2xl font-bold text-[#2D3748]">{product.name}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-[#718096]">{product.desc}</p>
                  </div>
                </div>
              </CardBody>
              <CardFooter className="block px-6 pb-6 pt-0">
                <Divider className="neu-divider mb-3" />
                <Button as="a" className="px-0 font-semibold text-primary" endContent={<RiArrowRightLine aria-hidden />} href="#contact" variant="light">
                  Tìm hiểu thêm
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
