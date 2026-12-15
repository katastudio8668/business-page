export const site = {
  name: "KATA Studio",
  title: "KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số",
  description: "KATA Studio phát triển phần mềm theo yêu cầu, nền tảng SaaS và giải pháp AI hỗ trợ doanh nghiệp số hóa quy trình, tối ưu vận hành và tạo sản phẩm số bền vững.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://katastudio.vercel.app",
  email: "thanhtai.itwork@gmail.com",
  phone: "+84 97 282 8264",
  phoneHref: "tel:+84972828264",
  github: "https://github.com/katastudio8668",
  founder: "Trần Thành Tài",
  founderPortfolio: "https://thanhtai-tran.vercel.app/",
  founderLinkedin: "https://www.linkedin.com/in/tran-thanh-tai-539250129/",
} as const;
