"use client";

import { Card, CardBody, Chip } from "@heroui/react";

const partners = ["FxPro", "Keap", "Amazon", "Ebila", "Cashching"];

export default function Partners() {
  return (
    <section className="section-shell py-16 lg:py-20" id="partners">
      <div className="section-heading reveal">
        <Chip className="neu-badge text-primary" size="sm">
          Partners
        </Chip>
        <h2 className="mt-6 text-[34px] font-bold leading-tight sm:text-[40px]">
          Đối tác và thương hiệu <span className="gradient-text">tiêu biểu</span>
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
        {partners.map((partner) => (
          <Card className="neu-raised reveal border-none p-0" key={partner}>
            <CardBody className="flex h-28 items-center justify-center p-4 text-center">
              <span className="gradient-text font-heading text-xl font-bold">{partner}</span>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
}
