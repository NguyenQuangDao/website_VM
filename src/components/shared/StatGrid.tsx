import { RiAwardLine, RiCalendarEventLine, RiGlobalLine, RiUserStarLine } from "react-icons/ri";
import CountUp from "@/components/react-bits/CountUp";
import type { Stat } from "@/lib/site-data";
import BorderGlow from "@/components/react-bits/BorderGlow";

const icons = [RiCalendarEventLine, RiGlobalLine, RiUserStarLine, RiAwardLine];

type StatGridProps = {
  stats: Stat[];
  inverse?: boolean;
};

export default function StatGrid({ stats }: StatGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = icons[index % icons.length];

        return (
          <BorderGlow
            className="rounded-[20px] border border-white/5 bg-white/[0.01] hover:border-gold/20 hover:bg-white/[0.02] p-5 transition-all shadow-card"
            key={stat.label}
          >
            <Icon aria-hidden className="text-gold" size={22} />
            <p className="mt-5 font-mono text-[30px] font-light leading-none text-gold sm:text-[36px]">
              <CountUp suffix={stat.suffix} value={stat.value} />
            </p>
            <p className="mt-3 text-micro-cap font-light uppercase tracking-[0.1em] text-white/40">
              {stat.label}
            </p>
          </BorderGlow>
        );
      })}
    </div>
  );
}
