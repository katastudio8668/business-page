import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default:"Tài Trần — Digital Product Engineer & Builder", template:"%s | Tài Trần" },
  description:site.description, applicationName:site.name, authors:[{name:site.fullName,url:site.url}], creator:site.fullName,
  alternates:{canonical:"/"}, robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large"}},
  openGraph:{type:"website",locale:"en_US",siteName:site.name,title:"Tài Trần — Designing systems that move businesses forward",description:site.description,url:"/"},
  twitter:{card:"summary",title:"Tài Trần — Digital Product Engineer",description:site.description},
};
export const viewport: Viewport = {width:"device-width",initialScale:1,themeColor:"#090b10"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  const schema = {"@context":"https://schema.org","@type":"Person",name:site.fullName,alternateName:"Tài Trần",jobTitle:site.title,url:site.url,email:site.email,sameAs:[site.github,site.linkedin]};
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />{children}</body></html>;
}
