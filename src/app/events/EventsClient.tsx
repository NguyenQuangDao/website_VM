"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  Activity,
  Trophy,
  Target,
  BookOpen,
  CheckCircle,
  LayoutGrid,
  KanbanSquare,
  Sparkles,
  ArrowRight,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { CountryCode, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";

import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import GlobalCTA from "@/components/GlobalCTA";
import ProjectTimeline, { TimelineTask, Category, Status } from "@/components/project-timeline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function EventsClient() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  const [activeView, setActiveView] = useState<"timeline" | "grid">("timeline");
  const [selectedEvent, setSelectedEvent] = useState<TimelineTask | null>(null);

  // Filter States
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // Default: June 2026

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Registration Form State
  const [registering, setRegistering] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // API State
  const [events, setEvents] = useState<TimelineTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [countryCode, setCountryCode] = useState<CountryCode>("VN");

  // Auto detect country from IP for phone format validation
  useEffect(() => {
    fetch("https://cloudflare.com/cdn-cgi/trace")
      .then((res) => res.text())
      .then((data) => {
        const lines = data.split("\n");
        const locLine = lines.find((line) => line.startsWith("loc="));
        if (locLine) {
          const loc = locLine.split("=")[1].trim();
          if (loc) setCountryCode(loc as CountryCode);
        }
      })
      .catch((err) => console.error("Failed to detect country from IP:", err));
  }, []);

  // Debounce search keyword query (400ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 400);
    return () => clearTimeout(handler);
  }, [keyword]);

  // Helpers to map API types
  const formatToYmd = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const formatMsToYmd = (ms?: number) => {
    if (!ms) return formatToYmd(new Date());
    return formatToYmd(new Date(ms));
  };

  const mapStatusToApi = (st: string) => {
    if (st === "all") return "";
    if (st === "in-progress") return "IN_PROGRESS";
    return st.toUpperCase();
  };

  const mapStatusToClient = (st?: string): Status => {
    if (!st) return "todo";
    const lower = st.toLowerCase();
    if (lower === "in_progress" || lower === "in-progress") return "in-progress";
    if (lower === "todo") return "todo";
    if (lower === "done") return "done";
    if (lower === "blocked") return "blocked";
    return "todo";
  };

  // Fetch events from backend API
  useEffect(() => {
    let active = true;
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      try {
        const startOfMonth = new Date(year, month, 1);
        const endOfMonth = new Date(year, month + 1, 0);
        
        const fromDateStr = formatToYmd(startOfMonth);
        const toDateStr = formatToYmd(endOfMonth);
        
        const params = new URLSearchParams();
        params.append("fromDate", fromDateStr);
        params.append("toDate", toDateStr);
        
        if (category !== "all") {
          params.append("category", category);
        }
        if (status !== "all") {
          params.append("status", mapStatusToApi(status));
        }
        if (debouncedKeyword) {
          params.append("title", debouncedKeyword);
        }
        
        const url = `https://test.ebila.ai/api/v1/news/events?${params.toString()}`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Failed to fetch events: ${res.statusText}`);
        }
        
        const json = await res.json();
        if (!json.success) {
          throw new Error(json.message || "Failed to fetch events from API");
        }
        
        const apiContent = json.data?.content || [];
        
        const mappedEvents: TimelineTask[] = apiContent.map((item: any) => {
          const title = currentLang.startsWith("vi")
            ? (item.titleVi || item.titleEn || "Sự kiện")
            : (item.titleEn || item.titleVi || "Event");
          
          const description = currentLang.startsWith("vi")
            ? (item.descriptionVi || item.descriptionEn || "")
            : (item.descriptionEn || item.descriptionVi || "");
            
          const eventStatus = mapStatusToClient(item.status);
          
          let progress = 0;
          if (eventStatus === "done") progress = 100;
          else if (eventStatus === "in-progress") progress = 50;
          else if (eventStatus === "blocked") progress = 15;
          
          const speakerName = item.speaker || "VINMOC Member";
          let avatar = undefined;
          
          const speakerLower = speakerName.toLowerCase();
          if (speakerLower.includes("biên") || speakerLower.includes("bien")) {
            avatar = "/images/committed_staff/image1.jpg";
          } else if (speakerLower.includes("lan")) {
            avatar = "/images/committed_staff/image2.jpg";
          } else if (speakerLower.includes("hoà") || speakerLower.includes("hoa")) {
            avatar = "/images/committed_staff/image4.jpg";
          } else if (speakerLower.includes("trần") || speakerLower.includes("tran")) {
            avatar = "/images/committed_staff/image3.jpg";
          }
          
          return {
            id: String(item.id),
            title,
            category: (item.category || "Research") as Category,
            status: eventStatus,
            startDate: formatMsToYmd(item.startDate),
            endDate: formatMsToYmd(item.endDate),
            progress,
            location: item.location || "Vietnam",
            description,
            imageUrl: item.imageUrl || undefined,
            assignees: [
              {
                id: `sp_${item.id}`,
                name: speakerName,
                avatar
              }
            ]
          };
        });
        
        if (active) {
          setEvents(mappedEvents);
        }
      } catch (err: any) {
        console.error("Fetch events error:", err);
        if (active) {
          setError(err.message || "An error occurred while loading events.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEvents();
    
    return () => {
      active = false;
    };
  }, [year, month, category, status, debouncedKeyword, currentLang]);

  // Statistics block
  const stats = [
    { value: "350+", label: t("about.stats.events_val", "350+ Sự kiện"), icon: Trophy },
    { value: "50K+", label: t("about.stats.investors_val", "50.000+ Nhà đầu tư"), icon: Users },
    { value: "5+", label: t("about.stats.countries_val", "5+ Quốc gia"), icon: Target },
    { value: "24/7", label: t("tech_page.assistant_title", "Trợ lý 24/7"), icon: Activity }
  ];

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    setFormStatus("loading");

    try {
      const cleanPhone = phone.replace(/\D/g, "");
      const parsed = parsePhoneNumberFromString(cleanPhone, countryCode);
      const formattedPhone = parsed ? parsed.number : `+${getCountryCallingCode(countryCode)}${cleanPhone}`;

      const langCode = i18n.language || "en";
      const requestId = `req_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      const nameParts = fullName.trim().split(/\s+/);
      const lastName = nameParts[0] || "";
      const firstName = nameParts.slice(1).join(" ") || " ";

      const eventTitle = selectedEvent?.title || "Sự kiện VINMOC";
      const messageContent = `[Đăng ký Sự kiện]
Sự kiện: ${eventTitle}
Người đăng ký: ${fullName}
Email: ${email}
SĐT: ${formattedPhone}
Ghi chú: ${notes || "Không có"}`;

      const payload = {
        data: {
          firstName,
          lastName,
          email,
          phone: formattedPhone,
          message: messageContent
        },
        langCode,
        deviceToken: null,
        requestId
      };

      const response = await fetch("https://test.ebila.ai/api/v1/notification/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": "ba6723wqbafg09a87fgmnv9d08rupyou"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus("success");
        setTimeout(() => {
          setFullName("");
          setEmail("");
          setPhone("");
          setNotes("");
          setRegistering(false);
          setFormStatus("idle");
          setSelectedEvent(null);
        }, 2000);
      } else {
        throw new Error(result.message || "Failed to submit event registration");
      }
    } catch (error) {
      console.error("Event registration failed:", error);
      setFormStatus("error");
    }
  };

  const getCategoryColor = (cat: Category) => {
    switch (cat) {
      case "Investment": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "Community": return "text-pink-400 bg-pink-500/10 border-pink-500/20";
      case "Research": return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
      case "Education": return "text-gold bg-gold/10 border-gold/20";
      default: return "text-zinc-400 bg-zinc-800/50 border-zinc-700";
    }
  };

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

  const filteredEvents = events;

  const yearsRange = useMemo(() => {
    const startY = 2015;
    const currentY = new Date().getFullYear();
    const endY = currentY + 5;
    const range = [];
    for (let y = startY; y <= endY; y++) {
      range.push(String(y));
    }
    return range;
  }, []);

  return (
    <>
      {/* Dynamic Vanta Background Hero */}
      <PageHero
        title={t("events.hero_title", "Sự Kiện & Lộ Trình Phát Triển VINMOC")}
        description={t("events.hero_desc", "Theo dõi các sự kiện chuyên sâu về tài chính, công nghệ và cộng đồng đầu tư. Khám phá lịch trình hoạt động và đăng ký tham gia.")}
        primaryLabel={t("events.add_task", "Đăng ký sự kiện")}
        primaryHref="#timeline-section"
        secondaryLabel={t("blog.hero_btn_services", "Khám phá dịch vụ")}
        secondaryHref="/services"
        vantaBackground="net"
      />

      {/* Stats Counter Section */}
      <section className="relative z-10 -mt-16 bg-black pb-12">
        <div className="section-shell">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass-dark flex items-center gap-4 rounded-2xl border border-white/5 p-6 hover:border-gold/20 transition-all"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-light text-white tracking-tight">{stat.value}</h4>
                    <p className="text-xs text-zinc-500 mt-0.5">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Timeline Section */}
      <section id="timeline-section" className="bg-black py-20 lg:py-28 relative z-10 border-t border-white/5">
        <div className="section-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-8">
            <SectionHeading
              align="left"
              label={t("events.section_breadcrumbs", "Dự án / Lịch trình")}
              title={
                <>
                  {t("events.section_title", "Lịch Trình Sự Kiện")}{" "}
                  <span className="gradient-text">{t("home.world_connection.network_status", "Hệ thống")}</span>
                </>
              }
              description={t("events.hero_desc", "Theo dõi lịch trình các sự kiện của VINMOC Group.")}
            />

            {/* View Switcher Controls */}
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 p-1.5 self-start md:self-end">
              <button
                onClick={() => setActiveView("timeline")}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-light tracking-wide transition-all ${activeView === "timeline"
                  ? "bg-gold text-black font-normal"
                  : "text-zinc-400 hover:text-white"
                  }`}
              >
                <KanbanSquare className="size-3.5" />
                {t("events.dual_view_timeline", "Dạng Lịch trình")}
              </button>
              <button
                onClick={() => setActiveView("grid")}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-light tracking-wide transition-all ${activeView === "grid"
                  ? "bg-gold text-black font-normal"
                  : "text-zinc-400 hover:text-white"
                  }`}
              >
                <LayoutGrid className="size-3.5" />
                {t("events.dual_view_grid", "Dạng Danh sách")}
              </button>
            </div>
          </div>

          {/* Global Event Filter Bar */}
          <div className="grid gap-3 border border-zinc-800/80 bg-zinc-950/80 p-5 rounded-2xl md:grid-cols-4 items-center mb-6">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={t("events.search_placeholder", "Search events...")}
                className="border-zinc-800 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500 rounded-xl"
              />
            </div>

            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="border-zinc-800 bg-zinc-900 text-zinc-100 rounded-xl">
                <SelectValue placeholder={t("events.filter_status", "Status")} />
              </SelectTrigger>
              <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-100">
                <SelectItem value="all">{t("events.all_status", "All status")}</SelectItem>
                <SelectItem value="todo">{t("events.status_todo", "Todo")}</SelectItem>
                <SelectItem value="in-progress">{t("events.status_in_progress", "In progress")}</SelectItem>
                <SelectItem value="done">{t("events.status_done", "Done")}</SelectItem>
                <SelectItem value="blocked">{t("events.status_blocked", "Blocked")}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="border-zinc-800 bg-zinc-900 text-zinc-100 rounded-xl">
                <SelectValue placeholder={t("events.filter_category", "Category")} />
              </SelectTrigger>
              <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-100">
                <SelectItem value="all">{t("events.all_category", "All category")}</SelectItem>
                <SelectItem value="Investment">Investment</SelectItem>
                <SelectItem value="Community">Community</SelectItem>
                <SelectItem value="Research">Research</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Month / Year Navigator Controls bar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8 px-1">
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-3 w-full sm:w-auto">
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white cursor-pointer shrink-0"
                onClick={prevMonth}
              >
                <ChevronLeft className="size-4" />
              </Button>

              {/* Month selector */}
              <Select value={String(month)} onValueChange={(val) => setCurrentDate(new Date(year, Number(val), 1))}>
                <SelectTrigger className="w-[120px] sm:w-[140px] border border-zinc-800 bg-zinc-950 text-zinc-300 rounded-full text-xs font-light py-1.5 px-3 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-105">
                  {Array.from({ length: 12 }, (_, i) => {
                    const date = new Date(year, i, 1);
                    const label = date.toLocaleDateString(currentLang.startsWith("vi") ? "vi-VN" : "en-US", { month: "long" });
                    return (
                      <SelectItem key={i} value={String(i)} className="text-xs capitalize cursor-pointer text-white">
                        {label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              {/* Year selector */}
              <Select value={String(year)} onValueChange={(val) => setCurrentDate(new Date(Number(val), month, 1))}>
                <SelectTrigger className="w-[80px] sm:w-[100px] border border-zinc-800 bg-zinc-950 text-zinc-300 rounded-full text-xs font-light py-1.5 px-3 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-105">
                  {yearsRange.map((y) => (
                    <SelectItem key={y} value={y} className="text-xs cursor-pointer text-white">
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white cursor-pointer shrink-0"
                onClick={nextMonth}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>

            <Button
              className="w-full sm:w-auto rounded-full bg-gold text-black hover:bg-gold-light border-0 px-6 py-4 transition-all text-xs font-normal cursor-pointer shrink-0"
              onClick={() => {
                if (events.length > 0) {
                  setSelectedEvent(events[0]);
                }
                setRegistering(true);
              }}
            >
              <Plus className="mr-2 size-4" />
              {t("events.add_task", "Đăng ký sự kiện")}
            </Button>
          </div>

          {/* Conditional Rendering of Views */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading-skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {activeView === "timeline" ? (
                  <div className="w-full overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/60 p-6 animate-pulse">
                    <div className="h-6 w-48 rounded bg-zinc-850 mb-6" />
                    <div className="grid grid-cols-6 gap-4 border-b border-zinc-800 pb-4">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="space-y-2">
                          <div className="h-3 w-8 rounded bg-zinc-850 mx-auto" />
                          <div className="h-6 w-6 rounded-full bg-zinc-800 mx-auto" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 space-y-4">
                      <div className="h-16 w-3/4 rounded-2xl bg-zinc-900/80 border border-zinc-800/50 animate-pulse" />
                      <div className="h-16 w-2/3 rounded-2xl bg-zinc-900/80 border border-zinc-800/50 animate-pulse" />
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="rounded-[24px] border border-white/5 bg-zinc-950/40 p-6 space-y-4 animate-pulse">
                        <div className="flex justify-between items-center">
                          <div className="h-5 w-20 rounded bg-zinc-850" />
                          <div className="h-4 w-16 rounded bg-zinc-850" />
                        </div>
                        <div className="h-6 w-3/4 rounded bg-zinc-800" />
                        <div className="h-12 w-full rounded bg-zinc-900" />
                        <div className="pt-4 border-t border-white/5 flex justify-between">
                          <div className="h-4 w-24 rounded bg-zinc-850" />
                          <div className="h-4 w-12 rounded bg-zinc-850" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : error ? (
              <motion.div
                key="error-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 px-4 rounded-3xl border border-dashed border-red-500/20 bg-red-500/5 text-center"
              >
                <p className="text-sm text-red-400 font-light mb-4">{error}</p>
                <Button
                  onClick={() => {
                    setCurrentDate(new Date(year, month, 1));
                  }}
                  className="rounded-full bg-zinc-900 border border-zinc-800 text-xs font-light text-zinc-300 hover:text-white hover:bg-zinc-800 px-6 py-2 transition-all cursor-pointer"
                >
                  {t("global.retry", "Thử lại")}
                </Button>
              </motion.div>
            ) : activeView === "timeline" ? (
              <motion.div
                key="timeline-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectTimeline
                  tasks={filteredEvents}
                  currentDate={currentDate}
                  onSelectTask={(task) => setSelectedEvent(task)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="grid-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredEvents.length === 0 ? (
                  <div className="col-span-full relative z-10 flex h-40 items-center justify-center rounded-2xl border border-dashed border-zinc-850 bg-zinc-950/40 text-zinc-500 font-light text-sm">
                    {t("events.no_matching_tasks", "Không có sự kiện phù hợp")}
                  </div>
                ) : (
                  filteredEvents.map((event) => (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/5 bg-zinc-950/40 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/20 hover:shadow-gold/5 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase font-light tracking-wider ${getCategoryColor(event.category)}`}>
                            {event.category}
                          </span>

                          <span className="text-xs text-white font-light flex items-center gap-1.5">
                            <MapPin className="size-3.5 text-gold" />
                            {event.location?.split(",")[0]}
                          </span>
                        </div>

                        <h3 className="text-heading-sm font-light text-white transition-colors group-hover:text-gold line-clamp-2">
                          {event.title}
                        </h3>

                        <p className="mt-3 text-body-md font-light text-zinc-500 line-clamp-3 leading-relaxed">
                          {event.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/5 pt-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-light">
                            <Calendar className="size-3.5 text-gold/60" />
                            {formatDateRange(event.startDate, event.endDate)}
                          </div>

                          <span className="text-xs text-gold flex items-center gap-1 font-light opacity-0 group-hover:opacity-100 transition-opacity">
                            {t("blog.read_more", "Xem thêm")}
                            <ArrowRight className="size-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Dynamic Detail & Registration Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => {
                setSelectedEvent(null);
                setRegistering(false);
              }}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="relative z-10 my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl md:p-8"
            >
              {!registering ? (
                // View Event Details Screen
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-5">
                    <div>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase font-light tracking-wider ${getCategoryColor(selectedEvent.category)}`}>
                        {selectedEvent.category}
                      </span>
                      <h2 className="mt-2 text-xl md:text-2xl font-light text-white">
                        {selectedEvent.title}
                      </h2>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="flex size-9 items-center justify-center rounded-full border border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-white"
                      style={{ position: "absolute", top: 20, right: 20, cursor: "pointer" }}
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xs font-light uppercase tracking-wider text-zinc-500">
                          {t("events.detail_location", "Địa điểm")}
                        </h4>
                        <p className="mt-1 text-sm text-zinc-300 flex items-center gap-1.5 font-light">
                          <MapPin className="size-4 text-gold" />
                          {selectedEvent.location || "Vietnam"}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-light uppercase tracking-wider text-zinc-500">
                          {t("events.detail_date", "Thời gian")}
                        </h4>
                        <p className="mt-1 text-sm text-zinc-300 flex items-center gap-1.5 font-light">
                          <Calendar className="size-4 text-gold" />
                          {formatDateRange(selectedEvent.startDate, selectedEvent.endDate)}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-light uppercase tracking-wider text-zinc-500">
                          {t("events.detail_progress", "Tiến độ chuẩn bị")}
                        </h4>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
                            <div
                              className="h-full rounded-full bg-gold"
                              style={{ width: `${selectedEvent.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-zinc-400">{selectedEvent.progress}%</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-light uppercase tracking-wider text-zinc-500">
                        {t("events.detail_assignees", "Đơn vị/Người phụ trách")}
                      </h4>
                      <div className="mt-2 flex flex-col gap-2">
                        {selectedEvent.assignees.map((user) => (
                          <div key={user.id} className="flex items-center gap-2">
                            <div className="relative size-7 overflow-hidden rounded-full border border-zinc-800">
                              <Image
                                src={user.avatar || "/images/committed_staff/image1.jpg"}
                                alt={user.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <span className="text-sm font-light text-zinc-300">{user.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-light uppercase tracking-wider text-zinc-500">
                      {t("events.detail_description", "Mô tả sự kiện")}
                    </h4>
                    <p className="mt-2 text-sm font-light text-zinc-400 leading-relaxed">
                      {selectedEvent.description}
                    </p>
                  </div>

                  <div className="mt-8 flex justify-end gap-3 border-t border-zinc-800 pt-5">
                    <Button
                      variant="ghost"
                      onClick={() => setSelectedEvent(null)}
                      className="rounded-full border-zinc-800 text-zinc-400 hover:text-black hover:border-white hover:bg-white cursor-pointer"
                    >
                      {t("events.btn_close", "Đóng")}
                    </Button>
                    <Button
                      onClick={() => setRegistering(true)}
                      className="rounded-full bg-gold text-black hover:bg-gold-light border-0 px-6 transition-all cursor-pointer"
                    >
                      {t("events.detail_btn_register", "Đăng ký tham gia ngay")}
                    </Button>
                  </div>
                </div>
              ) : (
                // Register Event Form Screen
                <div className="relative">
                  <div className="border-b border-zinc-800 pb-5">
                    <h2 className="text-xl font-light text-white">
                      {t("events.register_modal_title", "Đăng ký tham gia sự kiện")}
                    </h2>
                    <p className="text-xs text-zinc-500 mt-1 font-light leading-relaxed">
                      {selectedEvent?.title || t("events.general_registration", "Sự kiện VINMOC Group")}
                    </p>
                  </div>

                  {formStatus === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-10 px-4 text-center rounded-2xl bg-zinc-900/30 border border-zinc-800/50 shadow-[0_0_50px_-12px_rgba(212,175,55,0.15)]"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          boxShadow: ["0 0 20px rgba(212, 175, 55, 0.1)", "0 0 35px rgba(212, 175, 55, 0.25)", "0 0 20px rgba(212, 175, 55, 0.1)"]
                        }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                        className="relative flex size-20 items-center justify-center rounded-full bg-gradient-to-b from-gold/25 to-gold/5 text-gold border border-gold/30 mb-6"
                      >
                        <motion.div
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.15 }}
                        >
                          <CheckCircle className="size-10 text-gold" />
                        </motion.div>
                      </motion.div>

                      <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-2xl font-light tracking-tight text-white"
                      >
                        <span className="bg-gradient-to-r from-gold-light via-gold to-gold bg-clip-text text-transparent font-medium">
                          {t("events.register_success", "Đăng ký thành công!")}
                        </span>
                      </motion.h3>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                        className="mt-3 max-w-sm text-sm font-light text-zinc-400 leading-relaxed"
                      >
                        {t("contact.success_msg", "Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm nhất.")}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 }}
                        className="mt-8"
                      >
                        <Button
                          onClick={() => {
                            setSelectedEvent(null);
                            setRegistering(false);
                            setFormStatus("idle");
                          }}
                          className="rounded-full bg-zinc-900 border border-zinc-800 text-xs font-light text-zinc-300 hover:text-white hover:bg-zinc-800 px-6 py-2 transition-all cursor-pointer"
                        >
                          {t("events.btn_close", "Đóng")}
                        </Button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
                      <div>
                        <label className="text-xs text-zinc-400 font-light">{t("contact.name", "Họ và tên")} *</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Nguyễn Văn A"
                          className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm font-light text-white placeholder-zinc-600 outline-none focus:border-gold/50 transition-colors"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-xs text-zinc-400 font-light">{t("contact.email", "Địa chỉ Email")} *</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="email@example.com"
                            className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm font-light text-white placeholder-zinc-600 outline-none focus:border-gold/50 transition-colors"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-zinc-400 font-light">{t("contact.phone", "Số điện thoại")} *</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0901234567"
                            className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm font-light text-white placeholder-zinc-600 outline-none focus:border-gold/50 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-zinc-400 font-light">{t("contact.message", "Nội dung lời nhắn")}</label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t("contact.phone_placeholder", "Nhập thông tin câu hỏi hoặc ghi chú...")}
                          rows={3}
                          className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-3 text-sm font-light text-white placeholder-zinc-600 outline-none focus:border-gold/50 transition-colors resize-none"
                        />
                      </div>

                      {formStatus === "error" && (
                        <div className="mt-2 text-center text-xs font-light text-red-400 border border-red-500/20 bg-red-500/10 rounded-lg p-2.5 animate-pulse">
                          {t("contact.error_msg", "Đã xảy ra lỗi khi gửi. Vui lòng thử lại sau.")}
                        </div>
                      )}

                      <div className="mt-8 flex justify-end gap-3 border-t border-zinc-800 pt-5">
                        <Button
                          variant="ghost"
                          onClick={() => setRegistering(false)}
                          disabled={formStatus === "loading"}
                          className="rounded-full border-zinc-800 text-zinc-400 hover:text-white"
                        >
                          Quay lại
                        </Button>
                        <Button
                          type="submit"
                          disabled={formStatus === "loading"}
                          className="rounded-full bg-gold text-black hover:bg-gold-light border-0 px-6 transition-all"
                        >
                          {formStatus === "loading" ? "Đang gửi..." : "Gửi thông tin đăng ký"}
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Call to Action block */}
      <GlobalCTA />
    </>
  );
}
