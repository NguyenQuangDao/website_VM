import type { Metadata } from "next";
import EventsClient from "@/app/events/EventsClient";

export const metadata: Metadata = {
  title: "Sự kiện & Lộ trình | VINMOC Group",
  description: "Theo dõi các sự kiện chuyên sâu về tài chính, công nghệ và cộng đồng đầu tư. Khám phá lịch trình hoạt động và đăng ký tham gia.",
};

export default function Page() {
  return <EventsClient />;
}
