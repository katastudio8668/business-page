import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
  description: "Trang bạn tìm không tồn tại trên KATA Studio. Quay về trang chủ để khám phá giải pháp phần mềm, AI và chuyển đổi số.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <span>404 / KHÔNG TÌM THẤY TRANG</span>
      <h1>Đường dẫn này chưa dẫn tới đâu cả.</h1>
      <p>Trang bạn tìm không tồn tại, nhưng những giải pháp tốt nhất chỉ cách một cú nhấp.</p>
      <Link className="button button-primary" href="/">Về trang chủ <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></Link>
    </main>
  );
}
