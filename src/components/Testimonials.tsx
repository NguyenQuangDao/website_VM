"use client";

import { useEffect, useMemo, useState } from "react";
import { Avatar, Button, Card, CardBody, Chip, Divider } from "@heroui/react";
import { RiArrowLeftLine, RiArrowRightLine, RiDoubleQuotesL, RiStarFill } from "react-icons/ri";

const testimonials = [
  {
    quote: "NEXUS translated our scattered product ideas into a focused launch plan, then shipped the platform ahead of schedule.",
    name: "Maya Thompson",
    company: "COO, Orbit Finance"
  },
  {
    quote: "The team balanced beautiful design with technical discipline. Our new customer portal is faster, clearer, and easier to scale.",
    name: "Daniel Park",
    company: "VP Product, Harbor Cloud"
  },
  {
    quote: "They felt like an embedded growth team from day one. Strategy, UX, engineering, and analytics all moved together.",
    name: "Linh Nguyen",
    company: "Founder, Bloom Retail"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const visibleTestimonials = useMemo(() => {
    return testimonials.map((_, offset) => testimonials[(activeIndex + offset) % testimonials.length]);
  }, [activeIndex]);

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-24" aria-label="Client testimonials">
      <div className="bg-[radial-gradient(circle_at_center,rgba(108,99,255,0.08),transparent_62%)]">
        <div className="section-shell">
          <div className="section-heading reveal">
            <Chip className="neu-badge text-primary" size="sm">
              Testimonials
            </Chip>
            <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
              Trusted by teams that <span className="gradient-text">move fast</span>
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-[#718096]">
              Leaders choose NEXUS when quality, clarity, and launch speed all matter.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {visibleTestimonials.map((testimonial, index) => (
              <Card
                className={`neu-raised reveal relative overflow-hidden rounded-[24px] border-none p-0 ${
                  index === 0 ? "lg:-translate-y-3" : ""
                }`}
                key={testimonial.name}
              >
                <CardBody className="relative p-7">
                  <RiDoubleQuotesL aria-hidden className="absolute right-6 top-6 text-primary/15" size={48} />
                  <div className="flex gap-1 text-[#FFB800]">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <RiStarFill aria-hidden key={starIndex} size={18} />
                    ))}
                  </div>
                  <p className="mt-6 text-[17px] italic leading-7 text-[#4A5568]">&ldquo;{testimonial.quote}&rdquo;</p>
                  <Divider className="neu-divider my-6" />
                  <div className="flex items-center gap-3">
                    <Avatar color="primary" isBordered name={testimonial.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-bold text-[#2D3748]">{testimonial.name}</p>
                      <p className="truncate text-[13px] text-[#718096]">{testimonial.company}</p>
                    </div>
                    <Chip className="neu-badge text-primary" size="sm">
                      5.0 ★
                    </Chip>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-center gap-4">
            <Button
              aria-label="Previous testimonial"
              className="neu-raised h-12 w-12 min-w-12 text-[#4A5568]"
              isIconOnly
              radius="full"
              onPress={goToPrevious}
            >
              <RiArrowLeftLine aria-hidden size={20} />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <Button
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  className={`h-3 !min-w-0 rounded-full p-0 ${
                    activeIndex === index ? "neu-pressed w-8 bg-primary" : "neu-raised w-3 bg-transparent"
                  }`}
                  isIconOnly
                  key={testimonial.name}
                  size="sm"
                  onPress={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <Button
              aria-label="Next testimonial"
              className="neu-raised h-12 w-12 min-w-12 text-[#4A5568]"
              isIconOnly
              radius="full"
              onPress={goToNext}
            >
              <RiArrowRightLine aria-hidden size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
