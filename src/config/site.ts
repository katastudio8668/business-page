export const site = {
  name: "Tài Trần",
  fullName: "Trần Thành Tài",
  title: "Digital Transformation Engineer & Product Builder",
  description: "I design and build reliable digital products—AI-assisted workflows, enterprise platforms, and thoughtfully engineered web experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://thanhtai-tran.vercel.app",
  email: "thanhtai.itwork@gmail.com",
  github: "https://github.com/katastudio8668",
  linkedin: "https://www.linkedin.com/in/tran-thanh-tai-539250129/",
  oldPortfolio: "https://thanhtai-tran.vercel.app/",
} as const;
