"use client";

import { Avatar, Button, Card, CardBody, CardFooter, Chip, Divider, Tooltip } from "@heroui/react";
import { RiFacebookLine, RiGlobalLine, RiLinkedinLine } from "react-icons/ri";

const teamMembers = [
  { name: "Leadership Team", role: "Chiến lược & định hướng", skills: ["Vision", "Growth"], color: "#6C63FF" },
  { name: "Investment Experts", role: "Chuyên gia đầu tư", skills: ["Research", "Risk"], color: "#00C9A7" },
  { name: "Education Team", role: "Đào tạo & coaching", skills: ["Workshop", "Mentoring"], color: "#FF6B6B" },
  { name: "Technology Team", role: "Fintech & AI", skills: ["Ebila AI", "Data"], color: "#FFB800" }
];

const socialLinks = [
  { label: "LinkedIn", icon: RiLinkedinLine },
  { label: "Facebook", icon: RiFacebookLine },
  { label: "Website", icon: RiGlobalLine }
];

export default function Team() {
  return (
    <section className="section-shell py-20 lg:py-24" id="team">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Team
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Core team dẫn dắt <span className="gradient-text">hệ sinh thái VINMOC</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          Đội ngũ lãnh đạo, chuyên gia đầu tư, đào tạo và công nghệ cùng vận hành một hệ sinh thái hướng tới nhà đầu tư toàn cầu.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member) => (
          <Card className="neu-raised reveal overflow-hidden rounded-[24px] border-none p-0 text-center" key={member.name}>
            <div className="h-20 rounded-b-[60%]" style={{ background: `linear-gradient(135deg, ${member.color}22, transparent)` }} />
            <CardBody className="-mt-12 px-5 pb-4">
              <div className="neu-icon-circle mx-auto !h-28 !w-28">
                <Avatar
                  className="neu-raised h-24 w-24 ring-4"
                  isBordered
                  name={member.name}
                  style={{ borderColor: member.color, color: member.color }}
                />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-[#2D3748]">{member.name}</h3>
              <p className="mt-1 text-sm font-semibold" style={{ color: member.color }}>
                {member.role}
              </p>
              <Divider className="neu-divider mx-auto my-5 w-16" />
              <div className="flex flex-wrap justify-center gap-2">
                {member.skills.map((skill) => (
                  <Chip className="neu-pressed" key={skill} size="sm" style={{ color: member.color }} variant="flat">
                    {skill}
                  </Chip>
                ))}
              </div>
            </CardBody>
            <CardFooter className="justify-center gap-3 pb-6 pt-0">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Tooltip content={social.label} key={social.label} placement="bottom">
                    <Button
                      aria-label={`${member.name} ${social.label}`}
                      className="neu-flat h-9 w-9 min-w-9 text-[#4A5568]"
                      isIconOnly
                      radius="full"
                      size="sm"
                      variant="light"
                    >
                      <Icon aria-hidden size={18} />
                    </Button>
                  </Tooltip>
                );
              })}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
