import type { ReactNode } from "react";

type SectionHeadingProps = {
  label?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  className?: string;
};

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
  inverse = false,
  className = ""
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {label ? (
        <p className={`text-xs font-black uppercase tracking-[0.16em] ${inverse ? "text-gold" : "text-gold-dark"}`}>{label}</p>
      ) : null}
      <h2 className={`mt-4 font-heading text-[32px] font-black leading-[1.12] sm:text-[42px] ${inverse ? "text-white" : "text-ink-heading"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-[16px] leading-8 sm:text-[17px] ${inverse ? "text-white/62" : "text-ink-body"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
