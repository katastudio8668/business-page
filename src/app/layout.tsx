import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";

const sans = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-sans", display: "swap" });
const serif = Playfair_Display({ subsets: ["vietnamese", "latin"], style: ["italic"], weight: ["500", "600"], variable: "--font-serif", display: "swap" });
import { site } from "@/config/site";
import "./globals.css";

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
  alternates: { canonical: "/", languages: { "vi-VN": "/" } },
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
    <html lang="vi" data-theme="dark" data-lang="vi" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <link rel="preload" as="image" href="/images/robot-anime-turn-sprite.svg" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('kata-theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var p=document.createElement('link');p.rel='preload';p.as='image';p.href=t==='light'?'/images/room-day.svg':'/images/room-night.svg';p.fetchPriority='high';document.head.appendChild(p);var l=localStorage.getItem('kata-lang');if(l!=='en'&&l!=='vi')l='vi';document.documentElement.dataset.lang=l;document.documentElement.lang=l;var syncTitle=function(){document.title=l==='en'?'KATA Studio | Software, AI & Digital Transformation':'KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số';};syncTitle();document.addEventListener('DOMContentLoaded',syncTitle,{once:true});}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.dataset.lang='vi';document.documentElement.lang='vi';document.title='KATA Studio | Thiết kế phần mềm, AI & Chuyển đổi số';}" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
