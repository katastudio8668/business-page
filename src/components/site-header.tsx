import { site } from "@/config/site";

const links = [
  { href: "#gioi-thieu", label: "Về chúng tôi" },
  { href: "#dich-vu", label: "Giải pháp" },
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#quy-trinh", label: "Quy trình" },
];

export function SiteHeader() {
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
        <a className="header-cta" href="#lien-he">Liên hệ tư vấn <span aria-hidden="true">↗</span></a>
        <details className="mobile-menu">
          <summary aria-label="Mở điều hướng">Menu <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Điều hướng trên di động">
            {links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
            <a href="#lien-he">Liên hệ ↗</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
