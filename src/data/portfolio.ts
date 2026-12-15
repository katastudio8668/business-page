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
  features: readonly string[];
};
export const projects: readonly Project[] = [
  { number: "01", name: "KATA Rental", eyebrow: "SAAS · QUẢN LÝ KINH DOANH", description: "Hệ thống quản lý tiệm cho thuê trang phục đang vận hành thực tế: tồn kho, đơn thuê, thanh toán, báo cáo doanh thu, phân quyền và tách dữ liệu theo chi nhánh.", stack: ["Next.js", "NestJS", "Supabase", "RBAC"], href: "https://tiem-thue-do-vn.vercel.app/", featured: true, visual: "rental", features: ["Tồn kho & lịch thuê theo thời gian thực", "Đơn thuê, thanh toán SePay, báo cáo doanh thu", "Phân quyền RBAC, tách dữ liệu theo chi nhánh"] },
  { number: "02", name: "NovelOS", eyebrow: "AI · SẢN PHẨM SÁNG TẠO", description: "Không gian sáng tác dài hạn với AI: hệ thống dàn ý, quản lý ngữ cảnh và quy trình duyệt để tác giả luôn kiểm soát nội dung.", stack: ["AI workflows", "MCP", "TypeScript"], href: "https://novelos-studio-beta.vercel.app/", status: "Đang phát triển", featured: true, visual: "novel", features: ["Hệ thống dàn ý và quản lý canon truyện", "Ngữ cảnh có cấu trúc cho AI viết dài hạn", "Duyệt, so sánh phiên bản — tác giả kiểm soát"] },
  { number: "03", name: "KATA TTS", eyebrow: "AI · XỬ LÝ GIỌNG NÓI", description: "Công cụ chuyển văn bản thành giọng nói, hướng đến trải nghiệm đơn giản, dễ tiếp cận cho nhu cầu nội dung số.", stack: ["Text to speech", "AI", "Web app"], href: "https://kata-tts.vercel.app/", status: "Đăng nhập để dùng thử", visual: "tts", features: ["Chuyển văn bản thành giọng nói trên web", "Trải nghiệm đơn giản cho nhu cầu nội dung số", "Đăng nhập để dùng thử trực tiếp"] },
  { number: "04", name: "KATA MCP", eyebrow: "AI · TÍCH HỢP HỆ THỐNG", description: "Cổng MCP để trợ lý AI truy cập công cụ nghiệp vụ — đơn hàng, sản phẩm, thống kê — qua ranh giới quyền rõ ràng.", stack: ["MCP", "Tích hợp", "Automation"], href: "https://kata-mcp.vercel.app/", visual: "mcp", features: ["Công cụ đơn hàng, sản phẩm, thống kê cho AI agent", "Ranh giới quyền rõ ràng theo từng công cụ", "Kết nối hệ thống nghiệp vụ với trợ lý AI"] },
];
export const capabilities = [
  { id: "01", title: "Phần mềm theo yêu cầu", description: "Phân tích bài toán, thiết kế trải nghiệm và phát triển hệ thống web đáp ứng đúng quy trình riêng của doanh nghiệp.", tags: ["Website & Web app", "Full-stack", "Tích hợp API"] },
  { id: "02", title: "Số hóa và tự động hóa", description: "Chuyển quy trình giấy và thao tác rời rạc thành luồng xử lý thống nhất: dashboard, biểu mẫu, báo cáo, phân quyền và tách dữ liệu theo đơn vị.", tags: ["Quy trình vận hành", "Dashboard", "RBAC"] },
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
export const founderProof = [
  { period: "2019 – 2024", title: "Titan Technology", description: "Team Lead / Platform Engineer — dẫn dắt đội 7 kỹ sư, chuẩn hóa module dùng chung và ranh giới API cho sản phẩm SaaS." },
  { period: "2021 – 2022", title: "ISOFH", description: "Trung tâm điều hành bệnh viện thời gian thực: tích hợp nhiều nguồn API, phân quyền hiển thị và tối ưu render dữ liệu lớn." },
  { period: "2024 – nay", title: "Sản phẩm độc lập", description: "Xây dựng và vận hành KATA Rental, NovelOS, KATA TTS và KATA MCP — từ ý tưởng đến sản phẩm chạy thực tế." },
] as const;
export const faqs = [
  { question: "Bắt đầu một dự án với KATA Studio như thế nào?", answer: "Chỉ cần mô tả bài toán, người dùng và quy trình hiện tại qua email hoặc điện thoại. KATA Studio sẽ trao đổi để làm rõ mục tiêu, đề xuất phạm vi triển khai theo giai đoạn và cách kiểm chứng kết quả trước khi bắt đầu." },
  { question: "KATA Studio có nâng cấp hệ thống đang vận hành không?", answer: "Có. Chúng tôi rà soát kiến trúc, dữ liệu và trải nghiệm hiện tại, sau đó đề xuất lộ trình cải tiến từng phần để hạn chế gián đoạn vận hành — từ chuẩn hóa code, tối ưu hiệu năng đến bổ sung tính năng mới." },
  { question: "Ứng dụng AI có làm mất kiểm soát quy trình không?", answer: "Không, nếu được thiết kế đúng. Các giải pháp AI của KATA Studio đặt con người ở vị trí duyệt và quyết định: AI đề xuất, hệ thống ghi lại ngữ cảnh và phiên bản, người vận hành phê duyệt trước khi kết quả được áp dụng." },
  { question: "Chi phí và thời gian triển khai được xác định ra sao?", answer: "Phụ thuộc vào phạm vi, mức độ tích hợp và độ phức tạp của quy trình. Sau bước tìm hiểu, KATA Studio đề xuất phạm vi theo giai đoạn để doanh nghiệp kiểm chứng giá trị trước khi mở rộng, thay vì cam kết một con số khi bài toán chưa rõ." },
  { question: "Sau bàn giao, đội ngũ vận hành được hỗ trợ thế nào?", answer: "Bàn giao kèm hướng dẫn vận hành và tài liệu kỹ thuật. KATA Studio đồng hành cải tiến dựa trên phản hồi thực tế, đồng thời tổ chức code và kiến trúc để đội ngũ nội bộ có thể tiếp quản lâu dài." },
] as const;
