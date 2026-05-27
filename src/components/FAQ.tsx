"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";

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
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggleIndex = (index: number) => {
    const newOpenIndexes = new Set(openIndexes);
    if (newOpenIndexes.has(index)) {
      newOpenIndexes.delete(index);
    } else {
      newOpenIndexes.add(index);
    }
    setOpenIndexes(newOpenIndexes);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#fcfcfc]" id="faq">
      <div className="section-shell">
        <motion.div
          className="section-heading max-w-2xl text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="section-label">FAQ</span>
          <h2 className="mt-4 text-[34px] font-bold leading-tight text-ink-heading sm:text-[40px]">
            Câu hỏi thường gặp về <span className="gradient-text">VINMOC Group</span>
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndexes.has(idx);
            return (
              <motion.div
                key={faq.question}
                className={`overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-card transition-all duration-300 ${
                  isOpen ? "shadow-card-hover border-gold/20" : "hover:shadow-card-hover"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                {/* Trigger Header */}
                <button
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-5 text-left font-heading text-base sm:text-[17px] font-bold text-ink-heading transition-colors hover:text-gold"
                  onClick={() => toggleIndex(idx)}
                >
                  <span>{faq.question}</span>
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen ? "bg-gold text-navy" : "bg-light-gray text-ink-muted"
                  }`}>
                    {isOpen ? <RiSubtractLine size={18} /> : <RiAddLine size={18} />}
                  </div>
                </button>

                {/* Collapsible Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="border-t border-black/5 px-6 pb-6 pt-4 text-[15px] leading-7 text-ink-body bg-light-gray/20">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
