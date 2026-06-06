"use client";

import { useMemo } from "react";
import { CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type Category = "Design" | "Frontend" | "Backend" | "QA" | "Education" | "Community" | "Research" | "Investment";
export type Status = "todo" | "in-progress" | "done" | "blocked";

export type TimelineTask = {
  id: string;
  title: string;
  category: Category;
  status: Status;
  startDate: string;
  endDate: string;
  progress: number;
  description?: string;
  location?: string;
  assignees: {
    id: string;
    name: string;
    avatar?: string;
  }[];
};

const categoryClass: Record<Category, string> = {
  Design: "border-l-purple-500",
  Frontend: "border-l-blue-500",
  Backend: "border-l-orange-500",
  QA: "border-l-emerald-500",
  Education: "border-l-gold",
  Community: "border-l-pink-500",
  Research: "border-l-cyan-500",
  Investment: "border-l-yellow-500",
};

const statusClass: Record<Status, string> = {
  todo: "bg-zinc-800 text-zinc-300 border-zinc-700",
  "in-progress": "bg-blue-500/15 text-blue-300 border-blue-500/30",
  done: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  blocked: "bg-red-500/15 text-red-300 border-red-500/30",
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getGridPosition(startDate: string, endDate: string, year: number, month: number) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);

  if (end < monthStart || start > monthEnd) {
    return { display: "none" };
  }

  const actualStart = start < monthStart ? monthStart : start;
  const actualEnd = end > monthEnd ? monthEnd : end;

  const startColumn = actualStart.getDate();
  const spanDays = Math.max(1, actualEnd.getDate() - actualStart.getDate() + 1);

  return {
    gridColumn: `${startColumn} / span ${spanDays}`,
  };
}

interface ProjectTimelineProps {
  tasks: TimelineTask[];
  currentDate: Date;
  onSelectTask?: (task: TimelineTask) => void;
}

export default function ProjectTimeline({ tasks, currentDate, onSelectTask }: ProjectTimelineProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);

  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(year, month, index + 1);
    return {
      day: index + 1,
      label: date.toLocaleDateString(currentLang.startsWith("vi") ? "vi-VN" : "en-US", { weekday: "short" }),
    };
  });

  const monthLabel = currentDate.toLocaleDateString(currentLang.startsWith("vi") ? "vi-VN" : "en-US", {
    month: "long",
    year: "numeric",
  });

  const formatDateRange = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const options: Intl.DateTimeFormatOptions = {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    };
    return `${start.toLocaleDateString(currentLang.startsWith("vi") ? "vi-VN" : "en-US", options)} - ${end.toLocaleDateString(currentLang.startsWith("vi") ? "vi-VN" : "en-US", options)}`;
  };

  const formatDateRangeShort = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const format = (date: Date) => {
      const d = String(date.getDate()).padStart(2, "0");
      const m = String(date.getMonth() + 1).padStart(2, "0");
      return `${d}/${m}`;
    };
    return `${format(start)} - ${format(end)}`;
  };

  // Check if today matches the active year and month
  const today = new Date();
  const isCurrentMonthActive = today.getFullYear() === year && today.getMonth() === month;

  return (
    <div className="w-full overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-950/60 p-5 shadow-2xl backdrop-blur-sm">
      <div className="min-w-[1750px] lg:min-w-0 w-full">
        {/* Calendar Month and Year Column Header */}
        <div className="mb-4 border-b border-zinc-850 pb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-gold tracking-widest uppercase">
            {monthLabel}
          </span>
          <span className="text-[10px] text-zinc-500 font-light tracking-wide">
            {currentLang.startsWith("vi") ? "Kế hoạch thời gian thực" : "Real-time timeline view"}
          </span>
        </div>

        {/* Header row with days */}
        <div
          className="grid border-b border-zinc-800 pb-3 text-center text-xs text-zinc-500 [--col-width:minmax(56px,1fr)] lg:[--col-width:minmax(38px,1fr)]"
          style={{
            gridTemplateColumns: `repeat(${daysInMonth}, var(--col-width))`,
          }}
        >
          {days.map((date) => {
            const isToday = isCurrentMonthActive && today.getDate() === date.day;
            return (
              <div key={date.day} className="space-y-1">
                <p className="text-[10px] text-zinc-600 font-light uppercase">{date.label}</p>
                <p
                  className={
                    isToday
                      ? "mx-auto flex size-7 items-center justify-center rounded-full bg-gold font-semibold text-black shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                      : "text-zinc-400"
                  }
                >
                  {date.day}
                </p>
              </div>
            );
          })}
        </div>

        {/* Timeline tasks/bars */}
        <div className="relative mt-4 min-h-[200px] space-y-4">
          {/* Background grid lines */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 right-0 grid h-full [--col-width:minmax(56px,1fr)] lg:[--col-width:minmax(38px,1fr)]"
            style={{
              gridTemplateColumns: `repeat(${daysInMonth}, var(--col-width))`,
            }}
          >
            {days.map((date) => (
              <div
                key={date.day}
                className="h-full border-r border-dashed border-zinc-800/40"
              />
            ))}
          </div>

          {tasks.length === 0 ? (
            <div className="relative z-10 flex h-40 items-center justify-center rounded-2xl border border-dashed border-zinc-850 bg-zinc-950/20 text-zinc-500 font-light text-sm">
              {t("events.no_matching_tasks", "Không có sự kiện phù hợp")}
            </div>
          ) : (
            tasks.map((task) => {
              const start = new Date(task.startDate);
              const end = new Date(task.endDate);
              const monthStart = new Date(year, month, 1);
              const monthEnd = new Date(year, month + 1, 0);

              const actualStart = start < monthStart ? monthStart : start;
              const actualEnd = end > monthEnd ? monthEnd : end;

              const spanDays = Math.max(1, actualEnd.getDate() - actualStart.getDate() + 1);
              const isShort = spanDays <= 2;

              const statusColors: Record<Status, string> = {
                todo: "bg-zinc-500",
                "in-progress": "bg-blue-400",
                done: "bg-emerald-400",
                blocked: "bg-red-400",
              };

              return (
                <div
                  key={task.id}
                  className="relative z-10 grid min-h-20 items-center [--col-width:minmax(56px,1fr)] lg:[--col-width:minmax(38px,1fr)]"
                  style={{
                    gridTemplateColumns: `repeat(${daysInMonth}, var(--col-width))`,
                  }}
                >
                  <div
                    style={getGridPosition(task.startDate, task.endDate, year, month)}
                    onClick={() => onSelectTask?.(task)}
                    className={`group rounded-md border border-zinc-800/85 border-l-4 bg-zinc-900/95 p-3 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700 hover:shadow-gold/5 cursor-pointer overflow-hidden flex flex-col justify-center ${categoryClass[task.category] || "border-l-zinc-500"}`}
                  >
                    {isShort ? (
                      <div className="flex items-center justify-between gap-1.5 h-full w-full">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-light text-xs text-zinc-100 transition-colors group-hover:text-gold truncate" title={task.title}>
                            {task.title}
                          </h3>
                        </div>
                        <div
                          className={`size-2 rounded-full shrink-0 ${statusColors[task.status] || "bg-zinc-500"}`}
                          title={t(`events.status_${task.status.replace("-", "_")}`, task.status)}
                        />
                      </div>
                    ) : (
                      <>
                        {/* Top row: Status Tag & Category */}
                        <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-1 shrink-0">
                          <Badge className={`border text-[9px] px-2 py-0.5 rounded-full font-light capitalize shrink-0 ${statusClass[task.status] || "bg-zinc-800"}`}>
                            {t(`events.status_${task.status.replace("-", "_")}`, task.status)}
                          </Badge>
                          <span className="text-[10px] text-zinc-500 font-light truncate">
                            {task.category}
                          </span>
                        </div>

                        {/* Title block */}
                        <div className="w-full shrink-0 min-w-0">
                          <h3 className="font-light text-sm text-zinc-100 transition-colors group-hover:text-gold truncate" title={task.title}>
                            {task.title}
                          </h3>
                        </div>

                        {/* Date range row */}
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 font-light truncate w-full shrink-0">
                          <CalendarDays className="size-3.5 text-gold shrink-0" />
                          <span className="truncate">{formatDateRangeShort(task.startDate, task.endDate)}</span>
                        </div>

                        {/* Bottom row: Progress Bar & Assignees */}
                        <div className="mt-2.5 flex items-center justify-between gap-3 w-full shrink-0">
                          <div className="flex-1 flex items-center gap-2 min-w-0">
                            <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-gold transition-all duration-500"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-light text-zinc-400 shrink-0">
                              {task.progress}%
                            </span>
                          </div>

                          <div className="flex -space-x-2 shrink-0">
                            {task.assignees.map((user) => (
                              <Avatar
                                key={user.id}
                                className="size-6 border border-zinc-900 shadow-sm"
                              >
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback className="bg-zinc-850 border border-zinc-800 text-[10px] text-zinc-300">
                                  {user.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
