"use client";

import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Divider } from "@heroui/react";
import {
  RiArrowRightLine,
  RiBarChartLine,
  RiCloudLine,
  RiCodeSSlashLine,
  RiPaletteLine,
  RiShieldCheckLine,
  RiSmartphoneLine
} from "react-icons/ri";

const services = [
  {
    icon: RiCodeSSlashLine,
    title: "Web Development",
    desc: "High-performing web platforms built with modern frontend, backend, and cloud architecture.",
    color: "#6C63FF",
    tags: ["React", "Node", "TypeScript"],
    status: "Popular"
  },
  {
    icon: RiSmartphoneLine,
    title: "Mobile Apps",
    desc: "Native-feeling mobile experiences with smooth interaction design and reliable delivery flows.",
    color: "#00C9A7",
    tags: ["iOS", "Android", "Flutter"],
    status: "New"
  },
  {
    icon: RiPaletteLine,
    title: "UI/UX Design",
    desc: "Research-led product design systems, prototypes, and interfaces that users understand quickly.",
    color: "#FF6B6B",
    tags: ["Figma", "Prototyping", "Research"],
    status: "Featured"
  },
  {
    icon: RiCloudLine,
    title: "Cloud Solutions",
    desc: "Scalable infrastructure, automated deployment, observability, and secure operating models.",
    color: "#FFB800",
    tags: ["AWS", "DevOps", "Docker"],
    status: "Scale"
  },
  {
    icon: RiBarChartLine,
    title: "Digital Marketing",
    desc: "Growth programs that connect search, content, analytics, and conversion optimization.",
    color: "#8B5CF6",
    tags: ["SEO", "Social", "Analytics"],
    status: "Growth"
  },
  {
    icon: RiShieldCheckLine,
    title: "Cybersecurity",
    desc: "Risk reviews, product hardening, compliance readiness, and secure development practices.",
    color: "#EC4899",
    tags: ["Audit", "Pentest", "Compliance"],
    status: "Secure"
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
          Full-stack capability for <span className="gradient-text">digital growth</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Strategy, design, engineering, and growth teams working together from first sprint to launch.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="px-0 text-[14px] font-semibold"
                  endContent={<RiArrowRightLine aria-hidden size={18} />}
                  radius="full"
                  size="sm"
                  style={{ color: service.color }}
                  variant="light"
                >
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
