import type { Metadata, Viewport } from "next";
import { CloneGuard } from "@/components/clone-guard";
import { site } from "@/config/site";
import "./fonts.css";
import "./globals.css";
import "./mobile-header.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | KATA Studio" },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: ["KATA Studio", "thiết kế phần mềm", "chuyển đổi số", "số hóa quy trình", "phần mềm doanh nghiệp", "SaaS", "AI ứng dụng", "Trần Thành Tài"],
  formatDetection: { telephone: false },
  alternates: {
    canonical: "/",
    languages: { "vi-VN": "/" },
    // Machine-readable text channel: AI/search read content here
    // instead of screenshotting or scraping the visual UI.
    types: {
      "application/json": [{ url: "/content.json", title: "KATA Studio — nội dung JSON cho AI/search" }],
      "text/plain": [{ url: "/llms.txt", title: "KATA Studio — nội dung text cho AI/search" }],
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website", locale: "vi_VN", siteName: site.name, title: site.title,
    description: site.description, url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "KATA Studio — Giải pháp công nghệ số" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/opengraph-image"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090b10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org", "@type": "Organization",
    name: site.name, url: site.url, description: site.description,
    email: site.email, telephone: site.phone,
    logo: site.url + "/icon.svg",
    sameAs: [site.github, site.founderLinkedin, site.founderPortfolio],
    areaServed: { "@type": "Country", name: "Vietnam" },
    knowsAbout: ["Phần mềm doanh nghiệp", "Số hóa quy trình", "SaaS", "AI ứng dụng", "Kiến trúc hệ thống"],
    founder: { "@type": "Person", name: site.founder, url: site.founderPortfolio, sameAs: [site.founderLinkedin, site.github] },
    contactPoint: { "@type": "ContactPoint", contactType: "business inquiries", email: site.email, telephone: site.phone, availableLanguage: ["vi", "en"] },
  };
  return (
    <html
      lang="vi"
      data-theme="dark"
      data-lang="vi"
      data-clone-guard={process.env.NODE_ENV === "production" ? "production" : undefined}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/images/robot-anime-turn-sprite.svg" fetchPriority="low" />
        <link rel="dns-prefetch" href="https://cdn.simpleicons.org" />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('kata-theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var p=document.createElement('link');p.rel='preload';p.as='image';var m=window.matchMedia('(max-width: 700px)').matches;p.href=t==='light'?(m?'/images/room-day-mobile.svg':'/images/room-day.svg'):(m?'/images/room-night-mobile.svg':'/images/room-night.svg');p.fetchPriority='high';document.head.appendChild(p);var l=localStorage.getItem('kata-lang');if(l!=='en'&&l!=='vi')l='vi';document.documentElement.dataset.lang=l;document.documentElement.lang=l;var syncTitle=function(){document.title=l==='en'?'KATA Studio | Software, AI & Digital Transformation':'KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số';};syncTitle();document.addEventListener('DOMContentLoaded',syncTitle,{once:true});}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.dataset.lang='vi';document.documentElement.lang='vi';document.title='KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số';}" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        {children}
        <CloneGuard />
      </body>
    </html>
  );
}
