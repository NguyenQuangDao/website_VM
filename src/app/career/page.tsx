import type { Metadata } from "next";
import CareerClient from "./CareerClient";

export const metadata: Metadata = {
  title: "Cơ hội nghề nghiệp",
  description: "Gia nhập đội ngũ VINMOC Group và cùng kiến tạo tương lai tài chính công nghệ."
};

export default function Page() {
  return <CareerClient />;
}
