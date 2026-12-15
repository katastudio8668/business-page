import type { Metadata, Viewport } from "next";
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
    <html lang="vi">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
