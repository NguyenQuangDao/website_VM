"use client";

import { FormEvent, useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiCloseLine,
  RiUploadCloud2Line,
  RiFileTextLine,
  RiDeleteBinLine,
  RiCheckLine,
  RiArrowRightLine
} from "react-icons/ri";
import { CountryCode, getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js";
import { JobPosition, jobs } from "@/lib/site-data";

// Full country list matching the pattern of ContactForm
const countries = [
  { code: "+84", name: "VN" },
  { code: "+1", name: "US" },
  { code: "+65", name: "SG" },
  { code: "+82", name: "KR" },
  { code: "+81", name: "JP" },
  { code: "+49", name: "DE" },
  { code: "+61", name: "AU" },
  { code: "+44", name: "UK" },
  { code: "+33", name: "FR" },
  { code: "+86", name: "CN" },
  { code: "+886", name: "TW" },
  { code: "+66", name: "TH" },
  { code: "+60", name: "MY" },
  { code: "+62", name: "ID" },
  { code: "+855", name: "KH" },
  { code: "+856", name: "LA" },
  { code: "+63", name: "PH" }
];

type RecruitmentFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedJob: JobPosition | null;
  jobsList?: JobPosition[];
};

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  positionId: string;
  experience: string;
  coverLetter: string;
};

const initialFormState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  positionId: "",
  experience: "Junior",
  coverLetter: ""
};

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
  positionId?: string;
  cvFile?: string;
};

export default function RecruitmentFormModal({ isOpen, onClose, selectedJob, jobsList = [] }: RecruitmentFormModalProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || "vi";

  const [form, setForm] = useState<FormState>(initialFormState);
  const [countryCode, setCountryCode] = useState<CountryCode>("VN");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-fill position when selectedJob changes
  useEffect(() => {
    if (selectedJob) {
      setForm((prev) => ({ ...prev, positionId: selectedJob.id }));
    } else {
      const firstJobId = jobsList[0]?.id || jobs[0]?.id || "";
      setForm((prev) => ({ ...prev, positionId: firstJobId }));
    }
    setErrors({});
    setSubmitStatus("idle");
  }, [selectedJob, isOpen, jobsList]);

  // Geolocation detection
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

  const updateField = (key: keyof FormState, value: string) => {
    setErrors((prev) => ({ ...prev, [key]: "" }));
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (file: File | null) => {
    setErrors((prev) => ({ ...prev, cvFile: "" }));
    if (!file) {
      setCvFile(null);
      return;
    }

    // Validate size (10MB limit)
    const maxSizeInBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      setErrors((prev) => ({ ...prev, cvFile: t("career.form.errors.cv_too_large", "Hồ sơ không vượt quá 10MB") }));
      return;
    }

    // Validate type
    const allowedExtensions = ["pdf", "doc", "docx"];
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      setErrors((prev) => ({ ...prev, cvFile: t("career.form.errors.cv_invalid_format", "Định dạng cho phép: .pdf, .doc, .docx") }));
      return;
    }

    setCvFile(file);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!form.fullName.trim()) {
      newErrors.fullName = t("contact.errors.first_name_required", "Vui lòng nhập họ tên");
      isValid = false;
    }

    if (!form.email.includes("@")) {
      newErrors.email = t("contact.errors.email_invalid", "Email không hợp lệ");
      isValid = false;
    }

    // Phone validation
    const cleanNumber = form.phone.replace(/\D/g, "");
    if (!cleanNumber) {
      newErrors.phone = t("contact.errors.phone_required", "Vui lòng nhập số điện thoại");
      isValid = false;
    } else {
      const parsed = parsePhoneNumberFromString(cleanNumber, countryCode);
      if (!parsed || !parsed.isValid()) {
        newErrors.phone = t("contact.errors.phone_invalid", "Số điện thoại không hợp lệ");
        isValid = false;
      }
    }

    if (!form.positionId) {
      newErrors.positionId = t("career.form.errors.position_required", "Vui lòng chọn vị trí ứng tuyển");
      isValid = false;
    }

    if (!cvFile) {
      newErrors.cvFile = t("career.form.errors.cv_required", "Vui lòng đính kèm CV của bạn");
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const cleanPhone = form.phone.replace(/\D/g, "");
      const parsed = parsePhoneNumberFromString(cleanPhone, countryCode);
      const formattedPhone = parsed ? parsed.number : `+${getCountryCallingCode(countryCode)}${cleanPhone}`;

      // Bước 1: Upload file CV
      const fileFormData = new FormData();
      if (cvFile) {
        fileFormData.append("file", cvFile);
      }

      const uploadResponse = await fetch("https://test.ebila.ai/api/v1/news/recruitment/upload", {
        method: "POST",
        body: fileFormData,
      });

      if (!uploadResponse.ok) {
        throw new Error(`File CV upload failed: ${uploadResponse.statusText}`);
      }

      const uploadResult = await uploadResponse.json();

      let uploadedCvUrl = "";
      if (uploadResult.success && uploadResult.data) {
        if (typeof uploadResult.data === "string") {
          uploadedCvUrl = uploadResult.data;
        } else if (uploadResult.data.fileLink) {
          uploadedCvUrl = uploadResult.data.fileLink;
        } else if (uploadResult.data.url) {
          uploadedCvUrl = uploadResult.data.url;
        }
      } else if (uploadResult.url) {
        uploadedCvUrl = uploadResult.url;
      } else if (typeof uploadResult.data === "string") {
        uploadedCvUrl = uploadResult.data;
      }

      if (!uploadedCvUrl) {
        throw new Error("Unable to extract CV link from server response.");
      }

      // Xác định tên vị trí ứng tuyển từ activeJobs
      const activeJobs = jobsList.length > 0 ? jobsList : jobs;
      const jobInfo = activeJobs.find((j) => j.id === form.positionId);
      const positionName = jobInfo
        ? (jobsList.length > 0 ? jobInfo.title : t(`data.jobs.${jobInfo.id}.title`, jobInfo.title))
        : form.positionId;

      // Bước 2: Gửi thông tin ứng tuyển JSON
      const requestId = `req_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      const candidatePayload = {
        data: {
          name: form.fullName,
          email: form.email,
          description: form.coverLetter || "",
          phone: formattedPhone,
          position: positionName,
          exp: form.experience,
          cvUrl: uploadedCvUrl,
        },
        langCode: currentLang,
        requestId: requestId,
      };

      const submitResponse = await fetch("https://test.ebila.ai/api/v1/news/recruitment/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(candidatePayload),
      });

      if (!submitResponse.ok) {
        throw new Error(`Submit application failed: ${submitResponse.statusText}`);
      }

      const submitResult = await submitResponse.json();
      if (!submitResult.success) {
        throw new Error(submitResult.message || "Failed to submit recruitment application");
      }

      setSubmitStatus("success");
      setForm(initialFormState);
      setCvFile(null);
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto" data-lenis-prevent>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="relative z-10 my-auto w-full max-w-3xl rounded-[32px] border border-gold/30 bg-black p-6 shadow-2xl md:p-8 overflow-hidden"
          >
            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-full border border-white/10 text-white/60 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
            >
              <RiCloseLine size={20} />
            </button>

            {submitStatus === "success" ? (
              // Success Screen View
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="relative flex size-20 items-center justify-center rounded-full bg-gradient-to-b from-gold/25 to-gold/5 text-gold border border-gold/30 mb-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.15 }}
                  >
                    <RiCheckLine size={40} className="text-gold" />
                  </motion.div>
                </div>

                <h3 className="text-display-sm font-light text-white">
                  <span className="gradient-text">{t("career.form.success_title", "Nộp hồ sơ thành công!")}</span>
                </h3>

                <p className="mt-3 max-w-md text-body-md font-light text-white/60 leading-relaxed">
                  {t(
                    "career.form.success_desc",
                    "Cảm ơn bạn đã ứng tuyển! VINMOC sẽ xem xét hồ sơ của bạn và phản hồi trong thời gian sớm nhất."
                  )}
                </p>

                <button
                  onClick={onClose}
                  className="btn-gold mt-8 inline-flex h-11 items-center justify-center px-6 text-button-sm font-normal cursor-pointer"
                >
                  {t("events.btn_close", "Đóng")}
                </button>
              </motion.div>
            ) : (
              // Main Application Form View
              <div>
                <div className="mb-6 border-b border-white/10 pb-4 pr-10">
                  <p className="text-micro font-light uppercase tracking-[0.16em] text-gold-light">
                    {t("career.form.join_team_subtitle", "Gia nhập VINMOC Group")}
                  </p>
                  <h2 className="text-heading-xl font-light text-white mt-1 leading-tight">
                    {t("career.form.apply_position", "Ứng tuyển vị trí")}
                  </h2>
                  {selectedJob && (
                    <span className="inline-block mt-2 rounded-full bg-gold/10 border border-gold/25 px-3 py-1 text-caption font-light text-gold">
                      {t(`data.jobs.${selectedJob.id}.title`, selectedJob.title)}
                    </span>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  {/* Full Name */}
                  <label className="field-label flex flex-col gap-1.5">
                    {t("contact.name", "Họ và tên")} *
                    <input
                      className={`field-input mt-0 ${errors.fullName ? "border-red-500" : ""}`}
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder={t("contact.first_name_placeholder", "Nhập họ và tên")}
                      required
                    />
                    {errors.fullName && <span className="text-red-500 text-caption font-light">{errors.fullName}</span>}
                  </label>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="field-label flex flex-col gap-1.5">
                      {t("contact.email", "Địa chỉ Email")} *
                      <input
                        className={`field-input mt-0 ${errors.email ? "border-red-500" : ""}`}
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="email@domain.com"
                        required
                      />
                      {errors.email && <span className="text-red-500 text-caption font-light">{errors.email}</span>}
                    </label>

                    <label className="field-label flex flex-col gap-1.5">
                      {t("contact.phone", "Số điện thoại")} *
                      <div className="flex gap-2">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value as CountryCode)}
                          className="field-input mt-0 bg-black pr-8 appearance-none cursor-pointer w-1/3 min-w-[100px] text-ellipsis overflow-hidden border-white/15"
                        >
                          {countries.map((c, idx) => (
                            <option key={`${c.code}-${c.name}-${idx}`} value={c.name} className="bg-black text-white">
                              {c.name} ({c.code})
                            </option>
                          ))}
                        </select>
                        <input
                          className={`field-input mt-0 flex-1 ${errors.phone ? "border-red-500" : ""}`}
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, "").slice(0, 15))}
                          placeholder={t("contact.phone_placeholder", "Nhập số điện thoại")}
                          required
                        />
                      </div>
                      {errors.phone && <span className="text-red-500 text-caption font-light">{errors.phone}</span>}
                    </label>
                  </div>

                  {/* Position Applied & Experience */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="field-label flex flex-col gap-1.5">
                      {t("career.form.position", "Vị trí ứng tuyển")} *
                      <select
                        value={form.positionId}
                        onChange={(e) => updateField("positionId", e.target.value)}
                        className="field-input mt-0 bg-black cursor-pointer border-white/15"
                        required
                      >
                        <option value="">{t("career.form.select_position", "Chọn vị trí...")}</option>
                        {(jobsList.length > 0 ? jobsList : jobs).map((job) => (
                          <option key={job.id} value={job.id} className="bg-black text-white">
                            {jobsList.length > 0 ? job.title : t(`data.jobs.${job.id}.title`, job.title)}
                          </option>
                        ))}
                      </select>
                      {errors.positionId && <span className="text-red-500 text-caption font-light">{errors.positionId}</span>}
                    </label>

                    <label className="field-label flex flex-col gap-1.5">
                      {t("career.form.experience", "Trình độ / Kinh nghiệm")} *
                      <select
                        value={form.experience}
                        onChange={(e) => updateField("experience", e.target.value)}
                        className="field-input mt-0 bg-black cursor-pointer border-white/15"
                      >
                        <option value="Intern" className="bg-black text-white">{t("career.form.exp_intern", "Thực tập sinh")}</option>
                        <option value="Junior" className="bg-black text-white">{t("career.form.exp_junior", "Dưới 1 năm")}</option>
                        <option value="Middle" className="bg-black text-white">{t("career.form.exp_middle", "1 - 3 năm")}</option>
                        <option value="Senior" className="bg-black text-white">{t("career.form.exp_senior", "3 - 5 năm")}</option>
                        <option value="Lead" className="bg-black text-white">{t("career.form.exp_lead", "Trên 5 năm")}</option>
                      </select>
                    </label>
                  </div>

                  {/* Cover Letter */}
                  <label className="field-label flex flex-col gap-1.5">
                    {t("contact.message", "Thư giới thiệu")}
                    <textarea
                      className="field-input mt-0 min-h-18 resize-y"
                      value={form.coverLetter}
                      onChange={(e) => updateField("coverLetter", e.target.value)}
                      placeholder={t("career.form.cover_letter_placeholder", "Mô tả ngắn gọn lý do bạn muốn ứng tuyển hoặc giới thiệu bản thân...")}
                    />
                  </label>

                  {/* CV / Resume File Upload (Drag and Drop) */}
                  <div className="flex flex-col gap-1.5">
                    <span className="field-label">{t("career.form.cv_file", "Đính kèm Hồ sơ / CV")} *</span>

                    {!cvFile ? (
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative flex flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center cursor-pointer transition-all ${isDragOver
                          ? "border-gold bg-gold/5 text-gold"
                          : "border-white/15 bg-white/[0.01] hover:border-gold/55 hover:bg-white/[0.03]"
                          }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                        <RiUploadCloud2Line size={36} className="text-gold mb-2" />
                        <p className="text-body-md font-light text-white">
                          {t("career.form.upload_text", "Kéo thả CV vào đây hoặc bấm để chọn file")}
                        </p>
                        <p className="text-micro font-light text-white/40 mt-1">
                          {t("career.form.upload_hint", "Định dạng cho phép: PDF, DOC, DOCX. Tối đa 10MB")}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between rounded-2xl border border-gold/30 bg-gold/5 p-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <RiFileTextLine size={24} className="text-gold shrink-0" />
                          <div className="min-w-0">
                            <p className="text-body-md font-normal text-white truncate">{cvFile.name}</p>
                            <p className="text-caption font-light text-white/50">
                              {(cvFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleFileChange(null)}
                          className="flex size-8 items-center justify-center rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all cursor-pointer shrink-0"
                          title={t("career.form.remove_file", "Xóa file")}
                        >
                          <RiDeleteBinLine size={16} />
                        </button>
                      </div>
                    )}
                    {errors.cvFile && <span className="text-red-500 text-caption font-light">{errors.cvFile}</span>}
                  </div>

                  {/* Submission Buttons */}
                  <div className="mt-4 flex gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={isSubmitting}
                      className="btn-ghost flex h-12 w-1/3 items-center justify-center text-button-sm font-normal disabled:opacity-50 disabled:cursor-not-allowed border border-white/15 hover:bg-white/5 cursor-pointer text-white"
                    >
                      {t("events.btn_close", "Hủy")}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold flex h-12 flex-1 items-center justify-center gap-2 text-button-sm font-normal disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-black"
                    >
                      {isSubmitting ? t("contact.btn_sending", "Đang gửi...") : t("career.form.btn_submit_cv", "Nộp hồ sơ ngay")}
                      {!isSubmitting && <RiArrowRightLine size={16} />}
                    </button>
                  </div>

                  {submitStatus === "error" && (
                    <div className="mt-2 text-center text-body-md font-light text-red-400 border border-red-500/20 bg-red-500/10 rounded-lg p-2.5">
                      {t("contact.error_msg", "Đã xảy ra lỗi khi gửi. Vui lòng thử lại sau.")}
                    </div>
                  )}
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
