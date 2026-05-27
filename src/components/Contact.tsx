"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Button, Card, CardBody, Checkbox, Chip, Input, Radio, RadioGroup, Select, SelectItem, Textarea } from "@heroui/react";
import {
  RiArrowRightLine,
  RiBehanceLine,
  RiDribbbleLine,
  RiLinkedinLine,
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiSendPlaneLine,
  RiTimeLine,
  RiTwitterLine,
  RiUserLine
} from "react-icons/ri";

const contactItems = [
  { label: "Location", value: "San Francisco, CA", icon: RiMapPinLine },
  { label: "Phone", value: "+1 (555) 019-2847", icon: RiPhoneLine },
  { label: "Email", value: "hello@nexus.studio", icon: RiMailLine },
  { label: "Hours", value: "Mon-Fri, 9AM-6PM", icon: RiTimeLine }
];

const serviceOptions = ["Web Development", "Mobile Apps", "UI/UX Design", "Cloud Solutions", "Digital Marketing", "Cybersecurity"];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinLine },
  { label: "Twitter", icon: RiTwitterLine },
  { label: "Dribbble", icon: RiDribbbleLine },
  { label: "Behance", icon: RiBehanceLine }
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
          Let us shape your <span className="gradient-text">next launch</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Share the challenge, timeline, and ambition. We will respond with a focused next step.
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
              <Button
                aria-label={social.label}
                className="neu-raised h-12 w-12 min-w-12 text-[#4A5568]"
                isIconOnly
                key={social.label}
                radius="full"
                variant="light"
              >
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
              <Input
                classNames={inputClassNames}
                isRequired
                label="Name"
                labelPlacement="outside"
                placeholder="Your name"
                startContent={<RiUserLine aria-hidden className="text-primary" size={20} />}
              />
              <Input
                classNames={inputClassNames}
                isRequired
                label="Email"
                labelPlacement="outside"
                placeholder="you@company.com"
                startContent={<RiMailLine aria-hidden className="text-primary" size={20} />}
                type="email"
              />
            </div>

            <Select
              classNames={{
                base: "mb-4",
                label: "text-[#718096] font-medium text-sm",
                trigger: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-14 px-4",
                value: "text-[#2D3748]"
              }}
              isRequired
              label="Service"
              labelPlacement="outside"
              placeholder="Select a service"
            >
              {serviceOptions.map((service) => (
                <SelectItem key={service}>
                  {service}
                </SelectItem>
              ))}
            </Select>

            <RadioGroup
              className="mb-4"
              classNames={{
                label: "text-[#718096] font-medium text-sm mb-2",
                wrapper: "grid grid-cols-1 gap-3 sm:grid-cols-3"
              }}
              color="primary"
              defaultValue="launch"
              label="Project priority"
              orientation="horizontal"
            >
              {[
                ["launch", "Launch"],
                ["redesign", "Redesign"],
                ["scale", "Scale"]
              ].map(([value, label]) => (
                <Radio
                  classNames={{
                    base: "neu-flat m-0 max-w-none rounded-xl px-4 py-3 data-[selected=true]:neu-pressed",
                    label: "text-sm font-semibold text-[#4A5568]"
                  }}
                  key={value}
                  value={value}
                >
                  {label}
                </Radio>
              ))}
            </RadioGroup>

            <Textarea
              classNames={{
                base: "mb-4",
                label: "text-[#718096] font-medium text-sm",
                input: "text-[#2D3748]",
                inputWrapper: "neu-pressed border-none bg-[#E8EDF2] rounded-2xl min-h-32 px-4 py-3"
              }}
              isRequired
              label="Message"
              labelPlacement="outside"
              minRows={4}
              placeholder="Tell us about your goals, timeline, and current blockers."
            />

            <Checkbox className="neu-flat mb-5 rounded-xl p-3" color="primary" isRequired>
              <span className="text-sm text-[#4A5568]">I agree to the Privacy Policy</span>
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
              Send Message
            </Button>

            {isSubmitted ? (
              <Chip className="neu-badge mt-5 text-secondary" color="success" variant="flat">
                Message queued
              </Chip>
            ) : null}
          </form>
        </CardBody>
      </Card>
    </section>
  );
}
