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
        <p className="text-micro-cap font-normal uppercase tracking-[0.16em] text-gold">{label}</p>
      ) : null}
      <h2 className="mt-3 text-display-lg md:text-display-xl font-light text-white leading-tight">
        {title}
      </h2>
      {description ? (
        <p 
          className="mt-5 text-body-lg font-light leading-7 text-white/50 whitespace-pre-line [&_strong]:text-gold [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      ) : null}
    </div>
  );
}
