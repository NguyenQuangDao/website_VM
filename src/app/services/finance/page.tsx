import type { Metadata } from "next";
import FinanceClient from "./FinanceClient";

export const metadata: Metadata = {
  title: "Dịch vụ Tài chính & Quản trị Capital - VINMOC Group",
  description: "Giải pháp tư vấn tài chính chuyên nghiệp, đào tạo chuyên sâu và công nghệ tài chính hỗ trợ tối ưu nguồn vốn từ VINMOC."
};

export default function Page() {
  return <FinanceClient />;
}
