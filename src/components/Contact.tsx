"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Button, Card, CardBody, Checkbox, Chip, Input, Select, SelectItem, Textarea } from "@heroui/react";
import {
  RiArrowRightLine,
  RiFacebookLine,
  RiGlobalLine,
  RiLinkedinLine,
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiSendPlaneLine,
  RiTimeLine,
  RiUserLine,
  RiYoutubeLine
} from "react-icons/ri";

const contactItems = [
  { label: "Kênh Việt Nam", value: "VINMOC Group Vietnam", icon: RiMapPinLine },
  { label: "Kênh quốc tế", value: "Global investor support", icon: RiGlobalLine },
  { label: "Email", value: "contact@vinmoc.com", icon: RiMailLine },
  { label: "Thời gian", value: "Mon-Fri, 9AM-6PM", icon: RiTimeLine }
];

const needOptions = ["Tư vấn đầu tư", "Huấn luyện đầu tư", "Ebila AI / Công nghệ", "Hợp tác / Affiliate", "Ứng tuyển", "Khác"];
const roleOptions = ["Nhà đầu tư", "Đối tác", "Ứng viên", "Học viên", "Khác"];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinLine },
  { label: "Facebook", icon: RiFacebookLine },
  { label: "YouTube", icon: RiYoutubeLine },
  { label: "Website", icon: RiGlobalLine }
];

const inputClassNames = {
  base: "mb-4",
  label: "text-[#718096] font-medium text-sm",
  input: "text-[#2D3748]",
  inputWrapper: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-14 px-4"
};

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);

    timeoutRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <section className="section-shell grid grid-cols-1 gap-10 py-20 md:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:py-24" id="contact">
      <div className="reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Contact
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Kết nối với <span className="gradient-text">VINMOC Group</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Chọn đúng nhu cầu để đội ngũ VINMOC phản hồi về tư vấn, đào tạo, công nghệ, hợp tác hoặc tuyển dụng.
        </p>

        <div className="mt-8 space-y-4">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div className="neu-flat flex items-center gap-4 rounded-2xl p-4" key={item.label}>
                <span className="neu-icon-circle !h-12 !w-12 text-primary">
                  <Icon aria-hidden size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#718096]">{item.label}</p>
                  <p className="mt-1 text-base font-semibold text-[#2D3748]">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <Button aria-label={social.label} className="neu-raised h-12 w-12 min-w-12 text-[#4A5568]" isIconOnly key={social.label} radius="full" variant="light">
                <Icon aria-hidden size={20} />
              </Button>
            );
          })}
        </div>
      </div>

      <Card className="neu-raised reveal rounded-[28px] border-none p-0">
        <CardBody className="p-6 sm:p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-0 md:grid-cols-2 md:gap-4">
              <Input classNames={inputClassNames} isRequired label="Họ và tên" labelPlacement="outside" placeholder="Tên của bạn" startContent={<RiUserLine aria-hidden className="text-primary" size={20} />} />
              <Input classNames={inputClassNames} isRequired label="Email" labelPlacement="outside" placeholder="you@example.com" startContent={<RiMailLine aria-hidden className="text-primary" size={20} />} type="email" />
            </div>
            <Input classNames={inputClassNames} isRequired label="Số điện thoại" labelPlacement="outside" placeholder="+84..." startContent={<RiPhoneLine aria-hidden className="text-primary" size={20} />} />

            <div className="grid gap-0 md:grid-cols-2 md:gap-4">
              <Select
                classNames={{
                  base: "mb-4",
                  label: "text-[#718096] font-medium text-sm",
                  trigger: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-14 px-4",
                  value: "text-[#2D3748]"
                }}
                isRequired
                label="Vai trò"
                labelPlacement="outside"
                placeholder="Chọn vai trò"
              >
                {roleOptions.map((role) => (
                  <SelectItem key={role}>{role}</SelectItem>
                ))}
              </Select>
              <Select
                classNames={{
                  base: "mb-4",
                  label: "text-[#718096] font-medium text-sm",
                  trigger: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-14 px-4",
                  value: "text-[#2D3748]"
                }}
                isRequired
                label="Nhu cầu"
                labelPlacement="outside"
                placeholder="Chọn nhu cầu"
              >
                {needOptions.map((need) => (
                  <SelectItem key={need}>{need}</SelectItem>
                ))}
              </Select>
            </div>

            <Textarea
              classNames={{
                base: "mb-4",
                label: "text-[#718096] font-medium text-sm",
                input: "text-[#2D3748]",
                inputWrapper: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-32 px-4 py-3"
              }}
              isRequired
              label="Nội dung chi tiết"
              labelPlacement="outside"
              minRows={4}
              placeholder="Chia sẻ mục tiêu đầu tư, nhu cầu hợp tác, tuyển dụng hoặc nội dung bạn muốn VINMOC hỗ trợ."
            />

            <Checkbox className="neu-flat mb-5 rounded-xl p-3" color="primary" isRequired>
              <span className="text-sm text-[#4A5568]">Tôi đồng ý với Chính sách bảo mật và cho phép VINMOC liên hệ lại.</span>
            </Checkbox>

            <Button
              className="neu-btn-primary h-14 w-full text-[15px] font-semibold"
              endContent={!isSubmitting ? <RiArrowRightLine aria-hidden size={20} /> : null}
              isLoading={isSubmitting}
              radius="full"
              size="lg"
              startContent={!isSubmitting ? <RiSendPlaneLine aria-hidden size={19} /> : null}
              type="submit"
            >
              Gửi thông tin
            </Button>

            {isSubmitted ? (
              <Chip className="neu-badge mt-5 text-secondary" color="success" variant="flat">
                Thông tin đã được ghi nhận
              </Chip>
            ) : null}
          </form>
        </CardBody>
      </Card>
    </section>
  );
}
