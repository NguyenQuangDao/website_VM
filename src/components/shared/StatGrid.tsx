import { RiAwardLine, RiCalendarEventLine, RiGlobalLine, RiUserStarLine } from "react-icons/ri";
import CountUp from "@/components/react-bits/CountUp";
import type { Stat } from "@/lib/site-data";

const icons = [RiCalendarEventLine, RiGlobalLine, RiUserStarLine, RiAwardLine];

type StatGridProps = {
  stats: Stat[];
  inverse?: boolean;
};

export default function StatGrid({ stats, inverse = false }: StatGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = icons[index % icons.length];

        return (
          <div
            className={`rounded-[20px] border p-5 ${
              inverse
                ? "border-white/10 bg-white/[0.055] text-white"
                : "border-black/[0.06] bg-white text-ink-heading shadow-card"
            }`}
            key={stat.label}
          >
            <Icon aria-hidden className="text-gold" size={24} />
            <p className="mt-5 font-mono text-[30px] font-black leading-none text-gold sm:text-[38px]">
              <CountUp suffix={stat.suffix} value={stat.value} />
            </p>
            <p className={`mt-3 text-sm font-bold uppercase tracking-[0.08em] ${inverse ? "text-white/52" : "text-ink-muted"}`}>
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
