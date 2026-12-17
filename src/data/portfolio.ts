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
  { number: "01", name: "KATA Rental", eyebrow: "SAAS · QUẢN LÝ KINH DOANH", description: "Quản lý tiệm thuê trang phục: tồn kho, đơn thuê, thanh toán, báo cáo, phân quyền theo chi nhánh.", stack: ["Next.js", "NestJS", "Supabase", "RBAC"], href: "https://tiem-thue-do-vn.vercel.app/", status: "Đang vận hành", statusEn: "In operation", featured: true, visual: "rental", features: ["Tồn kho & lịch thuê theo thời gian thực", "Đơn thuê, thanh toán SePay, báo cáo doanh thu", "Phân quyền RBAC, tách dữ liệu theo chi nhánh"], descriptionEn: "Clothing-rental management in production: inventory, orders, payments, reports and branch-level access.", eyebrowEn: "SAAS · BUSINESS MANAGEMENT", featuresEn: ["Real-time inventory & rental calendar", "Orders, SePay payments, revenue reports", "RBAC with per-branch data separation"] },
  { number: "02", name: "NovelOS", eyebrow: "AI · SẢN PHẨM SÁNG TẠO", description: "Studio sáng tác dài hạn với AI: dàn ý, ngữ cảnh và duyệt bản — tác giả luôn kiểm soát.", stack: ["AI workflows", "MCP", "TypeScript"], href: "https://novelos-studio-beta.vercel.app/", status: "Đang phát triển", featured: true, visual: "novel", features: ["Hệ thống dàn ý và quản lý canon truyện", "Ngữ cảnh có cấu trúc cho AI viết dài hạn", "Duyệt, so sánh phiên bản — tác giả kiểm soát"], descriptionEn: "Long-form AI writing studio: outlines, story context and review — authors stay in control.", eyebrowEn: "AI · CREATIVE PRODUCT", statusEn: "In development", featuresEn: ["Outlines and story-bible management", "Structured context for long-form AI writing", "Review and compare drafts — the author decides"] },
  { number: "03", name: "KATA TTS", eyebrow: "AI · XỬ LÝ GIỌNG NÓI", description: "Chuyển văn bản thành giọng nói, đơn giản cho nội dung số.", stack: ["Text to speech", "AI", "Web app"], href: "https://kata-tts.vercel.app/", status: "Đang sử dụng", visual: "tts", features: ["Chuyển văn bản thành giọng nói trên web", "Trải nghiệm đơn giản cho nhu cầu nội dung số", "Đăng nhập để dùng thử trực tiếp"], descriptionEn: "Simple text-to-speech for digital content.", eyebrowEn: "AI · SPEECH", statusEn: "In use", featuresEn: ["Text to speech on the web", "Simple experience for digital content", "Sign in to try it live"] },
  { number: "04", name: "KATA MCP", eyebrow: "AI · TÍCH HỢP HỆ THỐNG", description: "Cổng MCP cho AI truy cập đơn hàng, sản phẩm, thống kê — đúng ranh giới quyền.", stack: ["MCP", "Tích hợp", "Automation"], stackEn: ["MCP", "Integration", "Automation"], href: "https://kata-mcp.vercel.app/", status: "Đang sử dụng", statusEn: "In use", visual: "mcp", features: ["Công cụ đơn hàng, sản phẩm, thống kê cho AI agent", "Ranh giới quyền rõ ràng theo từng công cụ", "Kết nối hệ thống nghiệp vụ với trợ lý AI"], descriptionEn: "MCP gateway for AI access to orders, products and statistics — with clear permissions.", eyebrowEn: "AI · SYSTEM INTEGRATION", featuresEn: ["Order, product and statistics tools for AI agents", "Clear permission boundaries per tool", "Connect business systems with AI assistants"] },
  { number: "05", name: "Hospital Command Center", eyebrow: "ISOFH · COMMAND CENTER", description: "Dashboard điều hành bệnh viện thời gian thực, phân quyền và tối ưu dữ liệu lớn.", stack: ["React", "Redux", "REST API"], featured: true, visual: "isofh", company: "ISOFH", companyLogo: "/images/isofh-logo.svg", features: ["Điều hành bệnh viện thời gian thực", "Phân quyền hiển thị theo vai trò", "Tối ưu render dữ liệu lớn"], descriptionEn: "Real-time hospital dashboard with role-based views and large-data rendering.", eyebrowEn: "ISOFH · COMMAND CENTER", featuresEn: ["Real-time hospital operations", "Role-based display permissions", "Large-data rendering optimization"] },
  { number: "06", name: "FlyMore", eyebrow: "TITAN TECHNOLOGY · PLATFORM", description: "Nền tảng tại Titan: module dùng chung, chuẩn API và ranh giới dịch vụ.", stack: ["React", "NestJS", ".NET"], featured: true, visual: "flymore", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Module nền tảng dùng chung", "Chuẩn hóa hợp đồng API"], descriptionEn: "Titan product platform: shared modules, API contracts and service boundaries.", eyebrowEn: "TITAN TECHNOLOGY · PLATFORM", featuresEn: ["Shared platform modules", "Standardized API contracts"] },
  { number: "07", name: "Auvenir", eyebrow: "TITAN TECHNOLOGY · SAAS AUDIT", description: "SaaS kiểm toán quốc tế: engagement, tài liệu, cộng tác và tiến độ.", stack: ["React", "SaaS", "Workflow"], visual: "auvenir", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Quy trình kiểm toán SaaS", "Quản lý tài liệu và tiến độ"], descriptionEn: "International audit SaaS: engagements, documents, collaboration and progress.", eyebrowEn: "TITAN TECHNOLOGY · SAAS AUDIT", featuresEn: ["SaaS audit workflow", "Document and progress management"] },
  { number: "08", name: "Deloitte", eyebrow: "TITAN TECHNOLOGY · ENTERPRISE", description: "Dự án doanh nghiệp cho Deloitte trên nền tảng module dùng chung của Titan.", stack: ["Enterprise", "Platform"], visual: "deloitte", company: "Titan Technology", companyLogo: "/images/titan-logo.svg", features: ["Dự án doanh nghiệp quy mô lớn"], descriptionEn: "Enterprise delivery for Deloitte on Titan shared modules.", eyebrowEn: "TITAN TECHNOLOGY · ENTERPRISE", featuresEn: ["Large-scale enterprise delivery"] },
  { number: "09", name: "Xeleb Landing", eyebrow: "LANDING PAGE · 2025", description: "Landing responsive, chuyển động nhiều lớp, tập trung chuyển đổi.", stack: ["Next.js", "Tailwind", "Motion"], href: "https://xeleb-landing.vercel.app/", visual: "xeleb", features: ["Chuyển động nhiều lớp", "Parallax", "Tương tác chuyển đổi"], descriptionEn: "Responsive landing with layered motion and conversion focus.", eyebrowEn: "LANDING PAGE · 2025", featuresEn: ["Layered motion", "Parallax", "Conversion-focused interaction"] },
  { number: "10", name: "Kata Makeup", eyebrow: "LANDING PAGE · 2024", description: "Đặt lịch makeup, art direction responsive, SEO và liên hệ khách hàng.", stack: ["Next.js", "Tailwind", "SEO"], href: "https://www.kata.makeup/", visual: "makeup", features: ["Đặt lịch dịch vụ", "Art direction responsive", "SEO và liên hệ khách hàng"], descriptionEn: "Makeup booking site with responsive art direction and SEO.", eyebrowEn: "LANDING PAGE · 2024", featuresEn: ["Service booking", "Responsive art direction", "SEO and customer contact"] },
  { number: "11", name: "SEOLEO", eyebrow: "LANDING PAGE · 2022", description: "Landing blockchain, kể chuyện sản phẩm theo nhịp cuộn.", stack: ["Next.js", "Tailwind", "AOS"], href: "https://seoleo.vercel.app/", visual: "seoleo", features: ["Bố cục responsive", "Kể chuyện theo cuộn trang"], descriptionEn: "Blockchain landing with scroll-led storytelling.", eyebrowEn: "LANDING PAGE · 2022", featuresEn: ["Responsive layout", "Scroll-led storytelling"] },
  { number: "12", name: "4Ward AI", eyebrow: "LANDING PAGE · 2022", description: "Giới thiệu sản phẩm AI: responsive, chuyển động, CTA rõ.", stack: ["Next.js", "Tailwind", "Motion"], href: "https://4wardai.vercel.app/", visual: "fourward", features: ["Bố cục responsive", "Chuyển động sản phẩm", "CTA rõ ràng"], descriptionEn: "AI product site: responsive, motion-led, clear CTAs.", eyebrowEn: "LANDING PAGE · 2022", featuresEn: ["Responsive composition", "Product motion", "Clear calls to action"] },
  { number: "13", name: "Nixus AI", eyebrow: "LANDING PAGE · 2022", description: "Landing responsive với Lottie và đường chuyển đổi rõ.", stack: ["Next.js", "Tailwind", "Lottie"], href: "https://nixus.vercel.app/", visual: "nixus", features: ["Giao diện responsive", "Chuyển động Lottie", "Đường chuyển đổi rõ ràng"], descriptionEn: "Responsive landing with Lottie motion and a clear conversion path.", eyebrowEn: "LANDING PAGE · 2022", featuresEn: ["Responsive UI", "Lottie motion", "Structured conversion path"] },
  { number: "14", name: "Tinh Văn Các", eyebrow: "MOBILE APP · ANDROID · 2025", description: "App đọc truyện Android trên Google Play: tìm kiếm, đồng bộ lịch sử, đọc ngày/đêm.", stack: ["React Native", "Google Sign-In", "Cloud sync"], href: "https://play.google.com/store/apps/details?id=com.vouucac.tinhvancac", status: "Đã phát hành Google Play", statusEn: "Published on Google Play", visual: "tinhvan", features: ["Thư viện truyện tìm kiếm theo tên, tác giả, thể loại", "Đồng bộ lịch sử đọc và truyện yêu thích", "Chế độ ngày/đêm, tùy chỉnh font và cỡ chữ"], descriptionEn: "Published Android reading app: search, synced history, day/night reading.", eyebrowEn: "MOBILE APP · ANDROID · 2025", featuresEn: ["Search stories by title, author and genre", "Synced reading history and favorites", "Day/night modes with adjustable font and size"] },
];
export const capabilities = [
  { id: "01", title: "Phần mềm theo yêu cầu", description: "Web system đúng quy trình riêng của doanh nghiệp.", titleEn: "Custom software", descriptionEn: "Web systems designed around your exact process.", tags: ["Website & Web app", "Full-stack", "Tích hợp API"], tagsEn: ["Website & Web app", "Full-stack", "API integration"] },
  { id: "02", title: "Số hóa và tự động hóa", description: "Dashboard, báo cáo, phân quyền — một luồng thống nhất.", titleEn: "Digitize & automate", descriptionEn: "Dashboards, reports and permissions in one flow.", tags: ["Quy trình vận hành", "Dashboard", "RBAC"], tagsEn: ["Operations workflow", "Dashboard", "RBAC"] },
  { id: "03", title: "Sản phẩm AI ứng dụng", description: "Workflow AI, con người kiểm soát.", titleEn: "Applied AI products", descriptionEn: "AI assistants and workflows with humans in control.", tags: ["AI workflow", "Human-in-the-loop", "MCP"], tagsEn: ["AI workflow", "Human-in-the-loop", "MCP"] },
  { id: "04", title: "Tư vấn kiến trúc công nghệ", description: "Kiến trúc, hiệu năng, code — sẵn sàng mở rộng.", titleEn: "Technology architecture consulting", descriptionEn: "Architecture and code ready to scale.", tags: ["Kiến trúc hệ thống", "Hiệu năng", "Code quality"], tagsEn: ["System architecture", "Performance", "Code quality"] },
] as const;
export const process = [
  { id: "01", title: "Tìm hiểu", description: "Mục tiêu, người dùng và quy trình thực tế.", titleEn: "Discover", descriptionEn: "Goals, users and real workflows." },
  { id: "02", title: "Thiết kế", description: "Giải pháp, trải nghiệm và phạm vi phù hợp.", titleEn: "Design", descriptionEn: "Solution, experience and right-sized scope." },
  { id: "03", title: "Phát triển", description: "Triển khai từng giai đoạn, kiểm thử minh bạch.", titleEn: "Build", descriptionEn: "Staged delivery, tested transparently." },
  { id: "04", title: "Đồng hành", description: "Bàn giao, vận hành và cải tiến liên tục.", titleEn: "Partner", descriptionEn: "Handover, operations and continuous improvement." },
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
  { question: "Bắt đầu dự án thế nào?", answer: "Gửi bài toán và quy trình hiện tại. Chúng tôi chia giai đoạn và thống nhất cách kiểm chứng.", questionEn: "How do we start?", answerEn: "Send the problem and workflow. We stage the scope and agree validation." },
  { question: "Có nâng cấp hệ thống đang chạy không?", answer: "Có — cải tiến từng phần, không gián đoạn vận hành.", questionEn: "Can you upgrade a live system?", answerEn: "Yes — incremental upgrades, no operational disruption." },
  { question: "AI có làm mất kiểm soát không?", answer: "Không. AI đề xuất, con người duyệt trước khi áp dụng.", questionEn: "Will AI take control away?", answerEn: "No. AI proposes; people approve before anything applies." },
  { question: "Chi phí và thời gian tính thế nào?", answer: "Theo phạm vi và độ phức tạp, chia giai đoạn để kiểm chứng trước khi mở rộng.", questionEn: "How are cost and timeline set?", answerEn: "By scope and complexity, staged to validate value before scaling." },
  { question: "Sau bàn giao được hỗ trợ gì?", answer: "Tài liệu, hướng dẫn vận hành và đồng hành cải tiến; code sẵn sàng bàn giao.", questionEn: "What happens after handover?", answerEn: "Docs, operations guidance and ongoing improvement — code ready to hand over." },
] as const;
