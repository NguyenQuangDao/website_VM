import type { Metadata } from "next";
import TeamClient from "./TeamClient";

export const metadata: Metadata = {
  title: "Đội ngũ",
  description: "Đội ngũ chuyên gia và cố vấn của VINMOC Group đồng hành cùng nhà đầu tư."
};

export default function Page() {
  return <TeamClient />;
}
