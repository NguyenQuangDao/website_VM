import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description: "Các giải pháp tư vấn đầu tư, huấn luyện đầu tư chuyên nghiệp và công nghệ tài chính hiện đại từ VINMOC Group."
};

export default function Page() {
  return <ServicesClient />;
}
