"use client";

import { useMemo, useState } from "react";
import { Button, ButtonGroup, Card, CardBody, CardFooter, Chip, Image } from "@heroui/react";
import { motion } from "framer-motion";
import { RiArrowRightLine, RiEyeLine, RiGithubLine } from "react-icons/ri";

const filters = ["All", "Web", "Mobile", "Design", "Marketing"];

const projects = [
  {
    title: "Fintech Command Center",
    category: "Web",
    desc: "A secure analytics workspace for financial operations and client reporting.",
    tags: ["Next.js", "Charts"],
    gradientClass: "project-gradient-1"
  },
  {
    title: "Retail Mobile Suite",
    category: "Mobile",
    desc: "Customer loyalty, mobile checkout, and inventory flows in one app.",
    tags: ["React Native", "UX"],
    gradientClass: "project-gradient-2"
  },
  {
    title: "Healthcare Design System",
    category: "Design",
    desc: "Accessible UI foundations and clinical workflow prototypes.",
    tags: ["Figma", "A11y"],
    gradientClass: "project-gradient-3"
  },
  {
    title: "Cloud Migration Portal",
    category: "Web",
    desc: "Self-service migration dashboards for enterprise cloud teams.",
    tags: ["AWS", "DevOps"],
    gradientClass: "project-gradient-4"
  },
  {
    title: "Growth Campaign Lab",
    category: "Marketing",
    desc: "Experiment planning, SEO tracking, and lifecycle campaign reporting.",
    tags: ["SEO", "Analytics"],
    gradientClass: "project-gradient-5"
  },
  {
    title: "Product Discovery Sprint",
    category: "Design",
    desc: "Research synthesis, journey maps, and prototype validation.",
    tags: ["Research", "Prototype"],
    gradientClass: "project-gradient-6"
  }
];

const overlayVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1 }
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section-shell py-20 lg:py-24" id="portfolio">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Portfolio
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Selected work with <span className="gradient-text">measurable outcomes</span>
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-[#718096]">
          A cross-section of launch-ready platforms, product systems, and growth programs.
        </p>
      </div>

      <div className="mt-9 flex justify-center">
        <ButtonGroup className="neu-raised flex flex-wrap gap-1 rounded-full p-1.5" radius="full">
          {filters.map((filter) => (
            <Button
              className={`min-w-20 px-5 text-[14px] font-semibold ${
                activeFilter === filter ? "neu-btn-primary text-white" : "neu-btn text-[#4A5568]"
              }`}
              key={filter}
              radius="full"
              size="sm"
              onPress={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <Card className="neu-raised reveal group overflow-hidden rounded-[24px] border-none p-0" key={project.title}>
            <motion.div
              animate="rest"
              className={`relative h-48 overflow-hidden ${project.gradientClass}`}
              initial="rest"
              whileHover="hover"
            >
              <div className="absolute inset-5 rounded-[24px] border border-white/50" />
              <div className="neu-flat absolute bottom-5 left-5 right-5 rounded-2xl p-4">
                <div className="h-2 w-20 rounded-full bg-primary/40" />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="h-10 rounded-xl bg-white/40" />
                  <div className="h-10 rounded-xl bg-white/35" />
                  <div className="h-10 rounded-xl bg-white/30" />
                </div>
              </div>
              <Image
                removeWrapper
                alt={`${project.title} preview`}
                className="absolute inset-0 h-full w-full object-cover opacity-0"
                src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
              />
              <motion.div
                className="absolute inset-0 flex items-center justify-center gap-3 bg-gradient-to-b from-transparent to-black/70"
                transition={{ duration: 0.2 }}
                variants={overlayVariants}
              >
                <Button aria-label={`Preview ${project.title}`} className="neu-btn-primary h-11 w-11" isIconOnly radius="full">
                  <RiEyeLine aria-hidden size={20} />
                </Button>
                <Button aria-label={`${project.title} repository`} className="neu-btn h-11 w-11 text-primary" isIconOnly radius="full">
                  <RiGithubLine aria-hidden size={20} />
                </Button>
              </motion.div>
            </motion.div>
            <CardBody className="px-6 pb-3 pt-5">
              <Chip className="neu-badge w-fit text-primary" size="sm">
                {project.category}
              </Chip>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[#2D3748]">{project.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#718096]">{project.desc}</p>
            </CardBody>
            <CardFooter className="flex items-center justify-between gap-3 px-6 pb-6 pt-1">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Chip className="neu-pressed text-[#4A5568]" key={tag} size="sm" variant="flat">
                    {tag}
                  </Chip>
                ))}
              </div>
              <Button className="px-0 text-[13px] font-semibold text-primary" endContent={<RiArrowRightLine aria-hidden size={16} />} size="sm" variant="light">
                View Case Study
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
