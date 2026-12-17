"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LangToggle, T, ThemeToggle, useLang } from "@/components/preferences";

const links = [
  { href: "#gioi-thieu", label: "Về chúng tôi", labelEn: "About" },
  { href: "#dich-vu", label: "Giải pháp", labelEn: "Solutions" },
  { href: "#san-pham", label: "Sản phẩm", labelEn: "Products" },
  { href: "#quy-trinh", label: "Quy trình", labelEn: "Process" },
  { href: "#hoi-dap", label: "Hỏi đáp", labelEn: "FAQ" },
];

export function SiteHeader() {
  const lang = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <span className="site-header-bg" aria-hidden="true" />
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label={lang === "en" ? "KATA Studio - back to top" : "KATA Studio - về đầu trang"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src="/images/logo-horizontal.svg" alt="" aria-hidden="true" width={540} height={151} />
        </a>
        <nav className="desktop-nav" aria-label={lang === "en" ? "Main navigation" : "Điều hướng chính"}>
          {links.map(link => <a href={link.href} key={link.href}><T vi={link.label} en={link.labelEn} /></a>)}
        </nav>
        <a className="header-cta" href="#lien-he"><T vi="Liên hệ tư vấn" en="Book a consultation" /> <ArrowUpRight className="btn-icon" size={15} aria-hidden="true" /></a>
        <LangToggle /><ThemeToggle />
        <div className="mobile-menu">
          <button
            type="button"
            className="mobile-menu-button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={lang === "en" ? (open ? "Close navigation" : "Open navigation") : (open ? "Đóng điều hướng" : "Mở điều hướng")}
            onClick={() => setOpen(value => !value)}
          >
            Menu {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
          <nav id="mobile-nav" aria-label={lang === "en" ? "Mobile navigation" : "Điều hướng trên di động"} hidden={!open}>
            {links.map(link => (
              <a href={link.href} key={link.href} onClick={() => setOpen(false)}><T vi={link.label} en={link.labelEn} /></a>
            ))}
            <a href="#lien-he" onClick={() => setOpen(false)}><T vi="Liên hệ" en="Contact" /> <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </div>
    </header>
  );
}
