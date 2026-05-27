"use client";

import { Avatar, AvatarGroup, Card, CardBody, CardHeader, Chip, Image, Progress, Tab, Tabs } from "@heroui/react";
import {
  RiCommunityLine,
  RiEyeLine,
  RiGlobalLine,
  RiHeartPulseLine,
  RiLightbulbLine,
  RiMedalLine,
  RiPlantLine,
  RiRocketLine,
  RiShieldCheckLine,
  RiTeamLine
} from "react-icons/ri";

const featureItems = [
  { label: "Tri thức", icon: RiLightbulbLine },
  { label: "Công nghệ", icon: RiRocketLine },
  { label: "Cộng đồng", icon: RiCommunityLine }
];

const values = [
  { label: "Together to Success", icon: RiTeamLine },
  { label: "Partnership", icon: RiShieldCheckLine },
  { label: "Community", icon: RiCommunityLine },
  { label: "Sustainability", icon: RiPlantLine },
  { label: "Prosperity", icon: RiHeartPulseLine }
];

export default function About() {
  return (
    <section className="section-shell grid grid-cols-1 items-center gap-14 py-20 md:grid-cols-[1fr_0.92fr] lg:gap-16 lg:py-24" id="about">
      <div className="reveal relative mx-auto w-full max-w-[520px] lg:mx-0">
        <div className="neu-raised relative aspect-[4/5] overflow-hidden rounded-[28px]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-white/20 to-secondary/20" />
          <div className="absolute left-10 top-12 h-40 w-40 rounded-full bg-white/45 blur-2xl" />
          <div className="absolute bottom-12 right-8 h-56 w-56 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute left-8 right-8 top-10 grid grid-cols-2 gap-4">
            {["Knowledge", "Technology", "Investors", "Prosperity"].map((label) => (
              <div className="neu-flat rounded-2xl p-4" key={label}>
                <p className="font-mono text-lg font-bold text-primary">+</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#718096]">{label}</p>
              </div>
            ))}
          </div>
          <div className="absolute inset-x-10 bottom-12 rounded-[28px] p-5">
            <div className="neu-flat rounded-3xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="neu-icon-circle !h-12 !w-12 text-primary">
                  <RiGlobalLine aria-hidden size={23} />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#2D3748]">Global Investor Journey</p>
                  <p className="text-xs text-[#718096]">Knowledge, coaching, fintech tools</p>
                </div>
              </div>
              <Progress
                aria-label="VINMOC ecosystem maturity"
                classNames={{
                  base: "max-w-full",
                  track: "neu-progress-track h-2.5 bg-transparent",
                  indicator: "neu-progress-fill"
                }}
                value={92}
              />
            </div>
          </div>
          <Image
            removeWrapper
            alt="VINMOC financial technology abstract visual"
            className="h-full w-full object-cover opacity-0"
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
          />
        </div>

        <Card className="neu-raised absolute -right-3 top-6 w-40 border-none p-0 sm:-right-6">
          <CardHeader className="block px-4 pb-1 pt-4">
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-primary">🏆 Trust Hub</p>
            <p className="mt-1 text-base font-bold text-[#2D3748]">Nút Bạc YouTube</p>
          </CardHeader>
          <CardBody className="px-4 pb-4 pt-1">
            <Chip className="neu-badge w-fit text-[#4A5568]" size="sm">
              2023
            </Chip>
          </CardBody>
        </Card>

        <Card className="neu-raised absolute -left-3 bottom-6 w-44 border-none p-0 sm:-left-6">
          <CardBody className="p-4">
            <AvatarGroup isBordered max={3} size="sm">
              <Avatar color="primary" name="VI" />
              <Avatar color="secondary" name="AI" />
              <Avatar color="warning" name="FX" />
            </AvatarGroup>
            <p className="mt-3 text-[13px] font-semibold text-[#4A5568]">5+ quốc gia hiện diện</p>
          </CardBody>
        </Card>
      </div>

      <div className="reveal">
        <Chip className="neu-badge text-primary" size="sm">
          About VINMOC
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight text-[#2D3748] sm:text-[40px]">
          Kiến tạo thịnh vượng
          <span className="block gradient-text">bằng tri thức và công nghệ</span>
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-8 text-[#718096] sm:text-lg">
          VINMOC Group trang bị cho nhà đầu tư kiến thức, công cụ và hệ thống đúng để đạt được tăng trưởng bền vững trên thị trường tài chính.
        </p>

        <Tabs
          aria-label="About VINMOC"
          className="mt-8"
          classNames={{
            tabList: "gap-2 p-1.5 neu-pressed rounded-2xl",
            cursor: "neu-flat rounded-xl",
            tab: "font-medium text-[#4A5568]",
            panel: "pt-5"
          }}
          color="primary"
          variant="light"
        >
          <Tab key="mission" title="Sứ mệnh">
            <div className="neu-flat flex gap-4 rounded-2xl p-5">
              <span className="neu-icon-circle !h-12 !w-12 text-primary">
                <RiRocketLine aria-hidden size={23} />
              </span>
              <p className="text-[15px] leading-7 text-[#718096]">
                Trang bị cho nhà đầu tư kiến thức, hệ thống và công cụ phù hợp để đạt được tăng trưởng bền vững.
              </p>
            </div>
          </Tab>
          <Tab key="vision" title="Tầm nhìn">
            <div className="neu-flat flex gap-4 rounded-2xl p-5">
              <span className="neu-icon-circle !h-12 !w-12 text-secondary">
                <RiEyeLine aria-hidden size={23} />
              </span>
              <p className="text-[15px] leading-7 text-[#718096]">
                Trở thành hệ sinh thái tri thức và công nghệ tài chính hàng đầu, đồng hành cùng nhà đầu tư toàn cầu.
              </p>
            </div>
          </Tab>
          <Tab key="values" title="Giá trị">
            <div className="grid gap-3 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div className="neu-flat flex items-center gap-3 rounded-2xl p-4" key={value.label}>
                    <Icon aria-hidden className="text-primary" size={20} />
                    <span className="text-sm font-medium text-[#4A5568]">{value.label}</span>
                  </div>
                );
              })}
            </div>
          </Tab>
        </Tabs>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {featureItems.map((feature) => {
            const Icon = feature.icon;

            return (
              <div className="neu-flat rounded-2xl p-4 text-center" key={feature.label}>
                <span className="neu-icon-circle mx-auto !h-10 !w-10 text-primary">
                  <Icon aria-hidden size={19} />
                </span>
                <p className="mt-3 text-[13px] font-semibold text-[#4A5568]">{feature.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
