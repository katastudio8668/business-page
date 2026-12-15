export type Project = {
  number: string;
  name: string;
  eyebrow: string;
  description: string;
  stack: readonly string[];
  href?: string;
  status?: string;
  featured?: boolean;
  visual: string;
};
export const projects: readonly Project[] = [
  { number: "01", name: "KATA Rental", eyebrow: "SAAS · QUẢN LÝ KINH DOANH", description: "Nền tảng quản lý tiệm cho thuê trang phục: sản phẩm, đơn thuê và các nghiệp vụ vận hành trên một hệ thống.", stack: ["SaaS", "Quản lý vận hành", "Next.js"], href: "https://tiem-thue-do-vn.vercel.app/", featured: true, visual: "rental" },
  { number: "02", name: "NovelOS", eyebrow: "AI · SẢN PHẨM SÁNG TẠO", description: "Không gian làm việc hỗ trợ sáng tác dài hạn bằng AI, tập trung vào ngữ cảnh, quy trình duyệt và khả năng kiểm soát nội dung.", stack: ["AI workflows", "Product design", "TypeScript"], href: "https://novelos-studio-beta.vercel.app/", status: "Đang phát triển", featured: true, visual: "novel" },
  { number: "03", name: "KATA TTS", eyebrow: "AI · XỬ LÝ GIỌNG NÓI", description: "Công cụ chuyển văn bản thành giọng nói, hướng đến trải nghiệm đơn giản, dễ tiếp cận cho nhu cầu nội dung số.", stack: ["Text to speech", "AI", "Web app"], href: "https://kata-tts.vercel.app/", visual: "tts" },
  { number: "04", name: "KATA MCP", eyebrow: "AI · TÍCH HỢP HỆ THỐNG", description: "Bộ công cụ và thử nghiệm tích hợp để trợ lý AI tương tác với những quy trình phần mềm hữu ích.", stack: ["MCP", "Tích hợp", "Automation"], href: "https://kata-mcp.vercel.app/", visual: "mcp" },
];
export const capabilities = [
  { id: "01", title: "Phần mềm theo yêu cầu", description: "Phân tích bài toán, thiết kế trải nghiệm và phát triển hệ thống web đáp ứng đúng quy trình riêng của doanh nghiệp.", tags: ["Website & Web app", "Full-stack", "Tích hợp API"] },
  { id: "02", title: "Số hóa và tự động hóa", description: "Chuyển những công việc rời rạc thành luồng xử lý thống nhất, có phân quyền, dữ liệu rõ ràng và dễ mở rộng.", tags: ["Quy trình vận hành", "Dashboard", "RBAC"] },
  { id: "03", title: "Sản phẩm AI ứng dụng", description: "Thiết kế trợ lý, công cụ và quy trình có AI tham gia nhưng vẫn đảm bảo khả năng kiểm soát của con người.", tags: ["AI workflow", "Human-in-the-loop", "MCP"] },
  { id: "04", title: "Tư vấn kiến trúc công nghệ", description: "Rà soát hệ thống, chuẩn hóa kiến trúc, tối ưu hiệu năng và tổ chức code để sản phẩm phát triển lâu dài.", tags: ["Kiến trúc hệ thống", "Hiệu năng", "Code quality"] },
] as const;
export const process = [
  { id: "01", title: "Tìm hiểu", description: "Trao đổi mục tiêu, người dùng, quy trình thực tế và vấn đề cần giải quyết." },
  { id: "02", title: "Thiết kế", description: "Đề xuất giải pháp, luồng trải nghiệm và phạm vi triển khai phù hợp." },
  { id: "03", title: "Phát triển", description: "Xây dựng theo từng giai đoạn, kiểm thử và cập nhật tiến độ minh bạch." },
  { id: "04", title: "Đồng hành", description: "Bàn giao, hướng dẫn vận hành và cải tiến dựa trên phản hồi thực tế." },
] as const;
export const tech = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Supabase", ".NET", "REST APIs", "AI workflows", "MCP", "Cloud Deployment"] as const;
