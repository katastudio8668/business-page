"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#gioi-thieu", label: "Về chúng tôi" },
  { href: "#dich-vu", label: "Giải pháp" },
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
];

export function SiteHeader() {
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
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="KATA Studio - về đầu trang">
          <span className="brand-mark kata-mark">K<span className="mark-flash">.</span></span>
          <span className="brand-word">KATA STUDIO<span className="brand-sub"> / DIGITAL SOLUTIONS</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <a className="header-cta" href="#lien-he">Liên hệ tư vấn <ArrowUpRight className="btn-icon" size={15} aria-hidden="true" /></a>
        <div className="mobile-menu">
          <button
            type="button"
            className="mobile-menu-button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Đóng điều hướng" : "Mở điều hướng"}
            onClick={() => setOpen(value => !value)}
          >
            Menu {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
          <nav id="mobile-nav" aria-label="Điều hướng trên di động" hidden={!open}>
            {links.map(link => (
              <a href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            ))}
            <a href="#lien-he" onClick={() => setOpen(false)}>Liên hệ <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </div>
    </header>
  );
}
