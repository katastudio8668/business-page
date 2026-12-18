export type Project = {
  number: string;
  name: string;
  eyebrow: string;
  description: string;
  descriptionEn: string;
  eyebrowEn: string;
  statusEn?: string;
  stack: readonly string[];
  href?: string;
  status?: string;
  featured?: boolean;
  visual: string;
  company?: string;
  companyLogo?: string;
  stackEn?: readonly string[];
  features: readonly string[];
  featuresEn: readonly string[];
};
export const projects: readonly Project[] = [
  { number: "01", name: "KATA Rental", eyebrow: "SAAS", description: "Tiệm thuê: kho · đơn · thanh toán · báo cáo.", stack: ["Next.js", "NestJS", "Supabase", "RBAC"], href: "https://tiem-thue-do-vn.vercel.app/", status: "Đang vận hành", statusEn: "In operation", featured: true, visual: "rental", features: ["Tồn kho & lịch thuê theo thời gian thực", "Đơn thuê, thanh toán SePay, báo cáo doanh thu", "Phân quyền RBAC, tách dữ liệu theo chi nhánh"], descriptionEn: "Rental shop: inventory · orders · payments · reports.", eyebrowEn: "SAAS", featuresEn: ["Real-time inventory & rental calendar", "Orders, SePay payments, revenue reports", "RBAC with per-branch data separation"] },
  { number: "02", name: "NovelOS", eyebrow: "AI", description: "Sáng tác dài hạn, tác giả kiểm soát.", stack: ["AI workflows", "MCP", "TypeScript"], href: "https://novelos-studio-beta.vercel.app/", status: "Đang phát triển", featured: true, visual: "novel", features: ["Hệ thống dàn ý và quản lý canon truyện", "Ngữ cảnh có cấu trúc cho AI viết dài hạn", "Duyệt, so sánh phiên bản — tác giả kiểm soát"], descriptionEn: "Long-form writing, author in control.", eyebrowEn: "AI", statusEn: "In development", featuresEn: ["Outlines and story-bible management", "Structured context for long-form AI writing", "Review and compare drafts — the author decides"] },
  { number: "03", name: "KATA TTS", eyebrow: "AI · TTS", description: "Văn bản → giọng nói.", stack: ["Text to speech", "AI", "Web app"], href: "https://kata-tts.vercel.app/", status: "Đang sử dụng", visual: "tts", features: ["Chuyển văn bản thành giọng nói trên web", "Trải nghiệm đơn giản cho nhu cầu nội dung số", "Đăng nhập để dùng thử trực tiếp"], descriptionEn: "Text → speech.", eyebrowEn: "AI · TTS", statusEn: "In use", featuresEn: ["Text to speech on the web", "Simple experience for digital content", "Sign in to try it live"] },
  { number: "04", name: "KATA MCP", eyebrow: "AI · MCP", description: "AI truy cập hệ thống, đúng quyền.", stack: ["MCP", "Tích hợp", "Automation"], stackEn: ["MCP", "Integration", "Automation"], href: "https://kata-mcp.vercel.app/", status: "Đang sử dụng", statusEn: "In use", visual: "mcp", features: ["Công cụ đơn hàng, sản phẩm, thống kê cho AI agent", "Ranh giới quyền rõ ràng theo từng công cụ", "Kết nối hệ thống nghiệp vụ với trợ lý AI"], descriptionEn: "AI system access, clear permissions.", eyebrowEn: "AI · MCP", featuresEn: ["Order, product and statistics tools for AI agents", "Clear permission boundaries per tool", "Connect business systems with AI assistants"] },
  { number: "05", name: "Hospital Command Center", eyebrow: "ISOFH", description: "Điều hành bệnh viện thời gian thực.", stack: ["React", "Redux", "REST API"], featured: true, visual: "isofh", company: "ISOFH", companyLogo: "/images/isofh-logo.svg", features: ["Điều hành bệnh viện thời gian thực", "Phân quyền hiển thị theo vai trò", "Tối ưu render dữ liệu lớn"], descriptionEn: "Real-time hospital operations.", eyebrowEn: "ISOFH", featuresEn: ["Real-time hospital operations", "Role-based display permissions", "Large-data rendering optimization"] },
  { number: "06", name: "FlyMore", eyebrow: "TITAN", description: "Module dùng chung · chuẩn API.", stack: ["React", "NestJS", ".NET"], featured: true, visual: "flymore", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Module nền tảng dùng chung", "Chuẩn hóa hợp đồng API"], descriptionEn: "Shared modules · API contracts.", eyebrowEn: "TITAN", featuresEn: ["Shared platform modules", "Standardized API contracts"] },
  { number: "07", name: "Auvenir", eyebrow: "TITAN · SAAS", description: "Kiểm toán: tài liệu · cộng tác · tiến độ.", stack: ["React", "SaaS", "Workflow"], visual: "auvenir", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Quy trình kiểm toán SaaS", "Quản lý tài liệu và tiến độ"], descriptionEn: "Audit: documents · collaboration · progress.", eyebrowEn: "TITAN · SAAS", featuresEn: ["SaaS audit workflow", "Document and progress management"] },
  { number: "08", name: "Deloitte", eyebrow: "TITAN", description: "Enterprise trên nền tảng Titan.", stack: ["Enterprise", "Platform"], visual: "deloitte", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Dự án doanh nghiệp quy mô lớn"], descriptionEn: "Enterprise on Titan modules.", eyebrowEn: "TITAN", featuresEn: ["Large-scale enterprise delivery"] },
  { number: "09", name: "Xeleb Landing", eyebrow: "LANDING · 2025", description: "Landing chuyển động, tập trung chuyển đổi.", stack: ["Next.js", "Tailwind", "Motion"], href: "https://xeleb-landing.vercel.app/", visual: "xeleb", features: ["Chuyển động nhiều lớp", "Parallax", "Tương tác chuyển đổi"], descriptionEn: "Motion landing, conversion-focused.", eyebrowEn: "LANDING · 2025", featuresEn: ["Layered motion", "Parallax", "Conversion-focused interaction"] },
  { number: "10", name: "Kata Makeup", eyebrow: "LANDING · 2024", description: "Đặt lịch makeup · SEO.", stack: ["Next.js", "Tailwind", "SEO"], href: "https://www.kata.makeup/", visual: "makeup", features: ["Đặt lịch dịch vụ", "Art direction responsive", "SEO và liên hệ khách hàng"], descriptionEn: "Makeup booking · SEO.", eyebrowEn: "LANDING · 2024", featuresEn: ["Service booking", "Responsive art direction", "SEO and customer contact"] },
  { number: "11", name: "SEOLEO", eyebrow: "LANDING · 2022", description: "Blockchain kể chuyện theo cuộn.", stack: ["Next.js", "Tailwind", "AOS"], href: "https://seoleo.vercel.app/", visual: "seoleo", features: ["Bố cục responsive", "Kể chuyện theo cuộn trang"], descriptionEn: "Scroll-led blockchain story.", eyebrowEn: "LANDING · 2022", featuresEn: ["Responsive layout", "Scroll-led storytelling"] },
  { number: "12", name: "4Ward AI", eyebrow: "LANDING · 2022", description: "Sản phẩm AI · CTA rõ.", stack: ["Next.js", "Tailwind", "Motion"], href: "https://4wardai.vercel.app/", visual: "fourward", features: ["Bố cục responsive", "Chuyển động sản phẩm", "CTA rõ ràng"], descriptionEn: "AI product · clear CTAs.", eyebrowEn: "LANDING · 2022", featuresEn: ["Responsive composition", "Product motion", "Clear calls to action"] },
  { number: "13", name: "Nixus AI", eyebrow: "LANDING · 2022", description: "Lottie · chuyển đổi rõ.", stack: ["Next.js", "Tailwind", "Lottie"], href: "https://nixus.vercel.app/", visual: "nixus", features: ["Giao diện responsive", "Chuyển động Lottie", "Đường chuyển đổi rõ ràng"], descriptionEn: "Lottie · clear conversion.", eyebrowEn: "LANDING · 2022", featuresEn: ["Responsive UI", "Lottie motion", "Structured conversion path"] },
  { number: "14", name: "Tinh Văn Các", eyebrow: "ANDROID · 2025", description: "Đọc truyện · đồng bộ · ngày/đêm.", stack: ["React Native", "Google Sign-In", "Cloud sync"], href: "https://play.google.com/store/apps/details?id=com.vouucac.tinhvancac", status: "Google Play", statusEn: "Google Play", visual: "tinhvan", features: ["Thư viện truyện tìm kiếm theo tên, tác giả, thể loại", "Đồng bộ lịch sử đọc và truyện yêu thích", "Chế độ ngày/đêm, tùy chỉnh font và cỡ chữ"], descriptionEn: "Reading · sync · day/night.", eyebrowEn: "ANDROID · 2025", featuresEn: ["Search stories by title, author and genre", "Synced reading history and favorites", "Day/night modes with adjustable font and size"] },
];
export const capabilities = [
  { id: "01", title: "Phần mềm riêng", description: "Đúng quy trình doanh nghiệp.", titleEn: "Custom software", descriptionEn: "Built around your process.", tags: ["Website & Web app", "Full-stack", "Tích hợp API"], tagsEn: ["Website & Web app", "Full-stack", "API integration"] },
  { id: "02", title: "Số hóa vận hành", description: "Dashboard · báo cáo · phân quyền.", titleEn: "Digitize operations", descriptionEn: "Dashboards · reports · permissions.", tags: ["Quy trình vận hành", "Dashboard", "RBAC"], tagsEn: ["Operations workflow", "Dashboard", "RBAC"] },
  { id: "03", title: "AI ứng dụng", description: "Con người vẫn kiểm soát.", titleEn: "Applied AI", descriptionEn: "Humans stay in control.", tags: ["AI workflow", "Human-in-the-loop", "MCP"], tagsEn: ["AI workflow", "Human-in-the-loop", "MCP"] },
  { id: "04", title: "Kiến trúc công nghệ", description: "Modular theo khối tính năng · microservice tách Auth, Payment Center.", titleEn: "Tech architecture", descriptionEn: "Modular feature blocks · microservices split Auth and Payment Center.", tags: ["Modular", "Microservices", "Auth · Payment Center"], tagsEn: ["Modular", "Microservices", "Auth · Payment Center"] },
] as const;
export const process = [
  { id: "01", title: "Tìm hiểu", description: "Mục tiêu · người dùng · quy trình.", titleEn: "Discover", descriptionEn: "Goals · users · workflow." },
  { id: "02", title: "Thiết kế", description: "Giải pháp · trải nghiệm · phạm vi.", titleEn: "Design", descriptionEn: "Solution · experience · scope." },
  { id: "03", title: "Phát triển", description: "Từng giai đoạn · kiểm thử rõ.", titleEn: "Build", descriptionEn: "Staged · tested transparently." },
  { id: "04", title: "Đồng hành", description: "Bàn giao · vận hành · cải tiến.", titleEn: "Partner", descriptionEn: "Handover · operations · improvement." },
] as const;
export const tech = [
  { name: "TypeScript", slug: "typescript", color: "#3178c6" },
  { name: "React", slug: "react", color: "#61dafb" },
  { name: "Next.js", slug: "nextdotjs", color: "#ffffff" },
  { name: "Node.js", slug: "nodedotjs", color: "#5fa04e" },
  { name: "NestJS", slug: "nestjs", color: "#e0234e" },
  { name: "PostgreSQL", slug: "postgresql", color: "#4169e1" },
  { name: "Supabase", slug: "supabase", color: "#3ecf8e" },
  { name: ".NET", slug: "dotnet", color: "#512bd4" },
  { name: "REST APIs", slug: null, color: "#38bdf8" },
  { name: "AI workflows", slug: null, color: "#a78bfa" },
  { name: "MCP", slug: null, color: "#f472b6" },
  { name: "Cloud Deployment", slug: null, color: "#fbbf24" },
] as const;
export const founderProof = [
  { period: "2019 – 2024", periodEn: "2019 – 2024", title: "Titan Technology", titleEn: "Titan Technology", description: "Team Lead / Platform Engineer — dẫn dắt đội 7 kỹ sư, chuẩn hóa module dùng chung và ranh giới API cho sản phẩm SaaS.", descriptionEn: "Team Lead / Platform Engineer — led a 7-engineer team, standardized shared modules and API boundaries for SaaS products." },
  { period: "2021 – 2022", periodEn: "2021 – 2022", title: "ISOFH", titleEn: "ISOFH", description: "Trung tâm điều hành bệnh viện thời gian thực: tích hợp nhiều nguồn API, phân quyền hiển thị và tối ưu render dữ liệu lớn.", descriptionEn: "Real-time hospital command center: multi-source API integration, permission-based display and large-data rendering optimization." },
  { period: "2024 – nay", periodEn: "2024 – present", title: "Sản phẩm độc lập", titleEn: "Independent products", description: "Xây dựng và vận hành KATA Rental, NovelOS, KATA TTS và KATA MCP — từ ý tưởng đến sản phẩm chạy thực tế.", descriptionEn: "Building and operating KATA Rental, NovelOS, KATA TTS and KATA MCP — from idea to products running in production." },
] as const;
export const faqs = [
  { question: "Bắt đầu dự án thế nào?", answer: "Gửi bài toán. Chia giai đoạn, kiểm chứng rõ.", questionEn: "How do we start?", answerEn: "Send the problem. Staged scope, clear validation." },
  { question: "Có nâng cấp hệ thống đang chạy không?", answer: "Có — cải tiến từng phần, không gián đoạn vận hành.", questionEn: "Can you upgrade a live system?", answerEn: "Yes — incremental upgrades, no operational disruption." },
  { question: "AI có làm mất kiểm soát không?", answer: "Không. AI đề xuất, con người duyệt trước khi áp dụng.", questionEn: "Will AI take control away?", answerEn: "No. AI proposes; people approve before anything applies." },
  { question: "Chi phí và thời gian tính thế nào?", answer: "Theo phạm vi, chia giai đoạn kiểm chứng.", questionEn: "How are cost and timeline set?", answerEn: "By scope, staged to validate first." },
  { question: "Sau bàn giao được hỗ trợ gì?", answer: "Tài liệu · hướng dẫn · đồng hành cải tiến.", questionEn: "What happens after handover?", answerEn: "Docs · guidance · ongoing improvement." },
] as const;
