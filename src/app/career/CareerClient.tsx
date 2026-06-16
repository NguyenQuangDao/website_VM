"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { RiArrowRightLine, RiBriefcaseLine, RiCheckLine, RiMapPinLine, RiCloseLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import GlobalCTA from "@/components/GlobalCTA";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { culturePoints, JobPosition } from "@/lib/site-data";
import { useTranslation } from "react-i18next";
import RecruitmentFormModal from "@/components/shared/RecruitmentFormModal";

const benefitsList = ["Tinh thần học tập liên tục", "Tư duy hệ thống", "Đổi mới bằng công nghệ", "Đồng hành cùng cộng đồng"];

export default function CareerPage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [selectedDetailJob, setSelectedDetailJob] = useState<JobPosition | null>(null);

  // API states
  const [jobs, setJobs] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const handleApplyClick = (job: JobPosition) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleViewDetailsClick = (job: JobPosition) => {
    setSelectedDetailJob(job);
  };

  // Fetch job positions from API
  useEffect(() => {
    let active = true;
    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://test.ebila.ai/api/v1/news/recruitment/get-all");
        if (!res.ok) {
          throw new Error(`Failed to fetch recruitment jobs: ${res.statusText}`);
        }
        const json = await res.json();
        if (!json.success) {
          throw new Error(json.message || "Failed to fetch jobs from API");
        }
        const apiContent = json.data?.content || [];

        const mappedJobs: JobPosition[] = apiContent.map((item: any) => {
          const title = currentLang.startsWith("vi")
            ? (item.titleVi || item.titleEn || item.title || "Vị trí tuyển dụng")
            : (item.titleEn || item.titleVi || item.title || "Job Position");

          const description = currentLang.startsWith("vi")
            ? (item.descriptionVi || item.descriptionEn || item.description || "")
            : (item.descriptionEn || item.descriptionVi || item.description || "");

          const content = currentLang.startsWith("vi")
            ? (item.contentVi || item.contentEn || item.content || "")
            : (item.contentEn || item.contentVi || item.content || "");

          const parseList = (text: any) => {
            if (!text) return [];
            if (Array.isArray(text)) return text;
            return String(text)
              .split("\n")
              .map((r: string) => r.trim())
              .filter(Boolean);
          };

          const getList = (...fields: any[]) => {
            for (const field of fields) {
              const list = parseList(field);
              if (list.length > 0) return list;
            }
            return [];
          };

          const requirements = getList(
            currentLang.startsWith("vi") ? item.requirementsVi : item.requirementsEn,
            item.requirementsVi,
            item.requirementsEn,
            item.requirements
          );

          const benefits = getList(
            currentLang.startsWith("vi") ? item.benefitsVi : item.benefitsEn,
            item.benefitsVi,
            item.benefitsEn,
            item.benefits
          );

          return {
            id: String(item.id),
            title,
            department: item.department || item.category || "Other",
            location: item.location || "Việt Nam",
            workType: (["onsite", "hybrid", "remote"].includes(String(item.workType || "").toLowerCase()) ? String(item.workType || "").toLowerCase() : "hybrid") as "onsite" | "hybrid" | "remote",
            level: item.level || "Experienced",
            description,
            content,
            requirements,
            benefits,
            status: (String(item.status || "").toLowerCase() === "open" || String(item.status) === "1" || item.status === 1 ? "open" : "closed") as "open" | "closed"
          };
        });

        if (active) {
          setJobs(mappedJobs);
        }
      } catch (err: any) {
        console.error("Fetch jobs error:", err);
        if (active) {
          setError(err.message || "Đã xảy ra lỗi khi tải danh sách vị trí tuyển dụng.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchJobs();
    return () => {
      active = false;
    };
  }, [currentLang, retryCount]);

  return (
    <>
      <PageHero
        title={t("career.hero_title")}
        description={t("career.hero_desc")}
        primaryLabel={t("career.hero_btn_open")}
        primaryHref="#open-positions-section"
        secondaryLabel={t("career.hero_btn_contact")}
        secondaryHref="/contact"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
        stat={{ value: "3", label: t("career.hero_stat") }}
        vantaBackground="rings"
      />

      {/* Working Culture Section */}
      <section className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1fr] lg:items-center">
          <SectionHeading
            align="left"
            label={t("career.culture_label")}
            title={
              <>
                {t("career.culture_title")}<span className="gradient-text">{t("career.culture_title_span")}</span>
              </>
            }
            description={t("career.culture_desc")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {culturePoints.slice(0, 4).map((point, idx) => (
              <BorderGlow className="rounded-xl border border-gold/30 bg-white/[0.01] p-5 shadow-card hover:border-gold/20 transition-all" key={point}>
                <RiCheckLine aria-hidden className="text-gold" size={22} />
                <p className="mt-4 text-heading-sm font-normal text-white">
                  {t(`data.culturePoints.${idx}`, point)}
                </p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/15 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label={t("career.culture_label")}
            title={
              <>
                {t("career.culture_title")}<span className="gradient-text">{t("career.culture_title_span")}</span>
              </>
            }
            description={t("career.culture_desc")}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {benefitsList.map((benefit, idx) => (
              <BorderGlow className="rounded-xl border border-white/15 bg-white/[0.01] p-6 shadow-card hover:border-gold/20 transition-all" key={benefit}>
                <p className="text-heading-sm font-normal text-white text-center">
                  {t(`data.culturePoints.${idx}`, benefit)}
                </p>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions-section" className="bg-black py-20 text-white lg:py-28 border-t border-white/15 relative z-10">
        <div className="section-shell">
          <SectionHeading
            inverse
            label={t("career.list_label")}
            title={
              <>
                {t("career.list_title")}<span className="gradient-text">{t("career.list_title_span")}</span>
              </>
            }
            description={t("career.list_desc")}
          />

          {loading ? (
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-white/10 bg-white/[0.01] p-6 rounded-xl animate-pulse flex flex-col justify-between h-[380px]">
                  <div className="space-y-4">
                    <div className="h-7 w-7 rounded-lg bg-zinc-800" />
                    <div className="h-6 w-3/4 rounded bg-zinc-800 mt-5" />
                    <div className="h-4 w-1/3 rounded bg-zinc-800 mt-4" />
                    <div className="h-16 w-full rounded bg-zinc-900 mt-5" />
                  </div>
                  <div className="h-5 w-24 rounded bg-zinc-800 mt-8" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="mt-12 flex flex-col items-center justify-center py-16 px-4 rounded-3xl border border-dashed border-red-500/20 bg-red-500/5 text-center">
              <p className="text-sm text-red-400 font-light mb-4">{error}</p>
              <button
                onClick={() => setRetryCount((prev) => prev + 1)}
                className="rounded-full bg-zinc-900 border border-zinc-800 text-xs font-light text-zinc-300 hover:text-white hover:bg-zinc-800 px-6 py-2 transition-all cursor-pointer"
              >
                {t("global.retry", "Thử lại")}
              </button>
            </div>
          ) : jobs.length === 0 ? (
            <div className="mt-12 flex h-40 items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/40 text-zinc-500 font-light text-sm">
              {t("career.no_jobs", "Hiện tại VINMOC chưa có vị trí tuyển dụng mới. Vui lòng quay lại sau.")}
            </div>
          ) : (
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {jobs.map((job) => (
                <BorderGlow className="border border-gold/30 bg-white/[0.01] p-6 rounded-xl hover:border-gold/20 transition-all flex flex-col justify-between" key={job.id}>
                  <div>
                    <div className="flex gap-4 flex-wrap">
                      <RiBriefcaseLine aria-hidden className="text-gold" size={28} />
                      <h3 className="text-heading-lg font-normal text-white leading-tight">
                        {job.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-micro font-light text-white/60">
                      <span className="rounded-full bg-white/5 px-3 py-1">
                        {t(`career.departments.${job.department.toLowerCase()}`, job.department)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                        <RiMapPinLine aria-hidden size={13} />
                        {job.location}
                      </span>
                    </div>
                    <p className="mt-5 text-body-md font-light leading-relaxed text-white/50">
                      {job.description}
                    </p>
                    {job.content && job.content !== job.description && (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => handleViewDetailsClick(job)}
                          className="text-xs text-gold hover:text-gold-light transition-colors font-light flex items-center gap-1 cursor-pointer mb-2 underline"
                        >
                          Xem chi tiết
                        </button>
                      </div>
                    )}
                    {job.requirements && job.requirements.length > 0 && (
                      <ul className="mt-5 space-y-3 border-t border-white/15 pt-4">
                        {job.requirements.map((item, idx) => (
                          <li className="flex gap-3 text-body-md font-light text-white/50" key={item}>
                            <RiCheckLine aria-hidden className="mt-0.5 shrink-0 text-gold" size={17} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <button
                    className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3 cursor-pointer text-left"
                    onClick={() => handleApplyClick(job)}
                  >
                    {t("career.btn_apply")}
                    <RiArrowRightLine aria-hidden size={18} />
                  </button>
                </BorderGlow>
              ))}
            </div>
          )}
        </div>
      </section>

      <GlobalCTA />

      <RecruitmentFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedJob={selectedJob}
        jobsList={jobs}
      />

      {/* Job Details Modal */}
      <AnimatePresence>
        {selectedDetailJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDetailJob(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="relative z-10 w-full max-w-3xl rounded-[32px] border border-gold/30 bg-black p-6 shadow-2xl md:p-8 max-h-[85vh] flex flex-col overflow-hidden"
              data-lenis-prevent
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDetailJob(null)}
                className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full border border-white/10 text-white/60 hover:bg-white/5 hover:text-white transition-all cursor-pointer z-10"
              >
                <RiCloseLine size={20} />
              </button>

              {/* Header */}
              <div className="mb-6 border-b border-white/10 pb-4 pr-10 shrink-0">
                <div className="flex items-center gap-3">
                  <RiBriefcaseLine className="text-gold" size={28} />
                  <h2 className="text-heading-xl font-light text-white leading-tight">
                    {selectedDetailJob.title}
                  </h2>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-micro font-light text-white/60">
                  <span className="rounded-full bg-white/5 px-3 py-1">
                    {t(`career.departments.${selectedDetailJob.department.toLowerCase()}`, selectedDetailJob.department)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-3 py-1">
                    <RiMapPinLine aria-hidden size={13} />
                    {selectedDetailJob.location}
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 capitalize">
                    {selectedDetailJob.workType}
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1">
                    {selectedDetailJob.level}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-6 text-white/80 font-light text-body-md leading-relaxed">
                <div>
                  <h4 className="text-heading-sm font-normal text-gold mb-2">Mô tả công việc</h4>
                  <p className="whitespace-pre-line text-white/60">
                    {selectedDetailJob.description}
                  </p>
                </div>

                {selectedDetailJob.content && selectedDetailJob.content !== selectedDetailJob.description && (
                  <div>
                    <h4 className="text-heading-sm font-normal text-gold mb-2">Chi tiết công việc</h4>
                    <p className="whitespace-pre-line text-white/80 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                      {selectedDetailJob.content}
                    </p>
                  </div>
                )}

                {selectedDetailJob.requirements && selectedDetailJob.requirements.length > 0 && (
                  <div>
                    <h4 className="text-heading-sm font-normal text-gold mb-2">Yêu cầu công việc</h4>
                    <ul className="space-y-2">
                      {selectedDetailJob.requirements.map((req, idx) => (
                        <li key={idx} className="flex gap-3 text-white/70">
                          <RiCheckLine className="mt-0.5 shrink-0 text-gold" size={17} />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedDetailJob.benefits && selectedDetailJob.benefits.length > 0 && (
                  <div>
                    <h4 className="text-heading-sm font-normal text-gold mb-2">Quyền lợi được hưởng</h4>
                    <ul className="space-y-2">
                      {selectedDetailJob.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex gap-3 text-white/70">
                          <RiCheckLine className="mt-0.5 shrink-0 text-gold" size={17} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-6 flex gap-3 border-t border-white/10 pt-5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedDetailJob(null)}
                  className="btn-ghost flex h-12 w-1/3 items-center justify-center text-button-sm font-normal border border-white/15 hover:bg-white/5 cursor-pointer text-white rounded-xl"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const job = selectedDetailJob;
                    setSelectedDetailJob(null);
                    handleApplyClick(job);
                  }}
                  className="btn-gold flex h-12 flex-1 items-center justify-center gap-2 text-button-sm font-normal cursor-pointer text-black rounded-xl"
                >
                  Ứng tuyển ngay
                  <RiArrowRightLine size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

