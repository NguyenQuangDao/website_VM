import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Gửi yêu cầu tư vấn, đặt lịch họp hoặc tìm cơ hội hợp tác cùng VINMOC Group."
};

export default function Page() {
  return <ContactClient />;
}
