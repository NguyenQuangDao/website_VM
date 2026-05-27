"use client";

import { Accordion, AccordionItem, Chip } from "@heroui/react";

const faqs = [
  {
    question: "VINMOC Group cung cấp những dịch vụ nào?",
    answer: "VINMOC tập trung vào tư vấn đầu tư, huấn luyện đầu tư và công nghệ tài chính thông qua các sản phẩm như ebila.net, ebila.ai và chương trình offline."
  },
  {
    question: "Tôi có thể đăng ký tư vấn đầu tư như thế nào?",
    answer: "Bạn có thể dùng form liên hệ trên website, chọn nhu cầu tư vấn đầu tư và đội ngũ VINMOC sẽ phản hồi để sắp xếp buổi trao đổi phù hợp."
  },
  {
    question: "Các khóa huấn luyện phù hợp với ai?",
    answer: "Chương trình phù hợp với nhà đầu tư cá nhân, học viên mới, người muốn hệ thống hóa kiến thức và đội nhóm cần nâng cao năng lực phân tích thị trường."
  },
  {
    question: "Ebila AI là gì?",
    answer: "Ebila AI là một phần trong hệ sinh thái công nghệ tài chính của VINMOC, hướng tới bản tin tín hiệu và công cụ hỗ trợ phân tích thị trường."
  },
  {
    question: "VINMOC có chương trình hợp tác/affiliate không?",
    answer: "Có. Các đối tác, affiliate, đơn vị tài chính, truyền thông hoặc đào tạo có thể gửi thông tin qua form liên hệ để đội ngũ VINMOC đánh giá cơ hội hợp tác."
  },
  {
    question: "Làm thế nào để ứng tuyển vào VINMOC?",
    answer: "Ứng viên có thể chọn vai trò ứng viên trong form liên hệ, gửi thông tin cơ bản và đội ngũ nhân sự sẽ phản hồi khi có vị trí phù hợp."
  }
];

export default function FAQ() {
  return (
    <section className="section-shell py-20 lg:py-24" id="faq">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          FAQ
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Câu hỏi thường gặp về <span className="gradient-text">VINMOC Group</span>
        </h2>
      </div>

      <Accordion
        className="mt-10 grid gap-4 px-0"
        itemClasses={{
          base: "neu-raised reveal rounded-[24px] px-5",
          title: "font-heading text-base font-bold text-[#2D3748]",
          content: "text-[15px] leading-7 text-[#718096] pb-5"
        }}
        selectionMode="multiple"
        variant="light"
      >
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} aria-label={faq.question} title={faq.question}>
            {faq.answer}
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
