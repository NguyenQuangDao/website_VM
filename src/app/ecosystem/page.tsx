import type { Metadata } from "next";
import EcosystemClient from "./EcosystemClient";

export const metadata: Metadata = {
  title: "Hệ sinh thái",
  description: "Khám phá các sản phẩm công nghệ tài chính, đào tạo học thuật và giải pháp phân tích thị trường của VINMOC Group."
};

export default function Page() {
  return <EcosystemClient />;
}
