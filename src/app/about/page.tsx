import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description: "Lịch sử, tầm nhìn, sứ mệnh và giá trị cốt lõi của VINMOC Group."
};

export default function Page() {
  return <AboutClient />;
}
