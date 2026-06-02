import type { Metadata } from "next";
import TechClient from "./TechClient";

export const metadata: Metadata = {
  title: "Ebila AI - Giải pháp Công nghệ & Tín hiệu Đầu tư - VINMOC Group",
  description: "Khám phá Ebila AI với hệ thống bản tin tín hiệu, trợ lý tài chính 24/7 và công cụ phân tích thị trường thời gian thực đỉnh cao."
};

export default function Page() {
  return <TechClient />;
}
