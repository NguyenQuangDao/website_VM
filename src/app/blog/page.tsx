import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Tin tức & Sự kiện",
  description: "Cập nhật các hoạt động cộng đồng, chia sẻ tri thức đầu tư thực chiến từ VINMOC Group."
};

export default function Page() {
  return <BlogClient />;
}
