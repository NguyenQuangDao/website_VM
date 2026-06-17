import type { Metadata } from "next";
import BlogClient from "./BlogClient";

import { NewsService } from "@/services/newsService";

export const metadata: Metadata = {
  title: "Tin tức & Sự kiện | VINMOC Group",
  description: "Cập nhật các hoạt động cộng đồng, chia sẻ tri thức đầu tư thực chiến từ VINMOC Group."
};

export default async function Page() {
  const posts = await NewsService.getNews({ status: "published", size: 100 });
  return <BlogClient initialPosts={posts} />;
}
