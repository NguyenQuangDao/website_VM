import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  description: "VINMOC Group đồng hành cùng nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bền vững bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại."
};

export default function Page() {
  return <HomeClient />;
}
