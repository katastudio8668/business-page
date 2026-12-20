import { ArrowRight, ArrowUp, ArrowUpRight, Bot, CodeXml, HeartHandshake, LayoutDashboard, Mail, Network, PenTool, Phone, Rocket, Search, Workflow } from "lucide-react";
import { Interactions } from "@/components/interactions";
import { Estimator, FaqSearch, RobotMascot } from "@/components/interactive";
import { T } from "@/components/preferences";
import { SiteHeader } from "@/components/site-header";
import { HeroRoom } from "@/components/hero-room";
import { ProjectCard } from "@/components/project-card";
import { SolutionVisual } from "@/components/solution-visual";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import { capabilities, faqs, founderProof, process, projects } from "@/data/portfolio";
import { TechStack } from "@/components/tech-stack";

const capabilityIcons = [CodeXml, Workflow, Bot, Network] as const;
const processIcons = [Search, PenTool, CodeXml, HeartHandshake] as const;

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; updated_at: string; fork?: boolean; archived?: boolean };
async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch("https://api.github.com/users/katastudio8668/repos?sort=updated&per_page=6", { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return [];
    const data = await res.json() as Repo[];
    return Array.isArray(data) ? data.filter(repo => !repo.fork && !repo.archived).slice(0, 3) : [];
  } catch { return []; }
}

export default async function Home() {
  const repos = await getRepos();
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(item => ({
      "@type": "Question", name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main"><T vi="Bỏ qua đến nội dung" en="Skip to content" /></a>
      <div className="scroll-progress" aria-hidden="true" />
      <Interactions />
      <div className="guide-ladder" aria-hidden="true"><svg viewBox="0 0 100 360" fill="none"><path className="guide-ladder-hooks" d="M8 28C8 12 22 8 30 16M92 28C92 12 78 8 70 16" /><path className="guide-ladder-rails" d="M8 18V352M92 18V352" /><path className="guide-ladder-rungs" d="M8 54H92M8 92H92M8 130H92M8 168H92M8 206H92M8 244H92M8 282H92M8 320H92M8 352H92" /><rect className="guide-ladder-roll" x="18" y="4" width="64" height="14" rx="7" /></svg></div>
      {/* eslint-disable-next-line @next/next/no-img-element -- sprite strip moved by transform for GPU compositing */}
      <div className="guide-robo" data-state="hidden" data-action="idle" aria-hidden="true"><span className="guide-robo-shadow" /><img className="guide-robo-sprite guide-robo-sprite-a" data-src="/images/guide-robo-actions-sprite.svg" alt="" draggable={false} decoding="async" width={2304} height={3300} fetchPriority="low" /><img className="guide-robo-sprite guide-robo-sprite-b" data-src="/images/guide-robo-actions-sprite.svg" alt="" draggable={false} decoding="async" width={2304} height={3300} fetchPriority="low" /></div>
      <SiteHeader />
      <main id="main">
        <section className="hero kata-hero" id="top" aria-labelledby="hero-title">
          <div className="hero-atmosphere">
            <HeroRoom />
            <RobotMascot />
          </div>
          <div className="shell hero-inner">
            <div className="eyebrow"><span className="live-dot" /> KATA STUDIO <span className="eyebrow-divider">/</span> <T vi="GIẢI PHÁP CÔNG NGHỆ SỐ" en="DIGITAL SOLUTIONS" /></div>
            <h1 id="hero-title"><span className="hero-line"><T vi="Công nghệ tốt." en="Good technology." /></span>{" "}<span className="hero-line gradient-text"><T vi="Giải pháp đúng." en="Right solutions." /></span>{" "}<span className="hero-line"><em><T vi="Giá trị thật." en="Real value." /></em></span></h1>
            <div className="hero-foot">
              <p><strong>KATA Studio</strong>{" "}<T vi="xây phần mềm · số hóa · AI ứng dụng." en="builds software · digitization · applied AI." /></p>
              <div className="hero-actions">
                <a className="button button-primary" href="#dich-vu"><T vi="Khám phá giải pháp" en="Explore solutions" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
                <a className="button button-quiet" href="#lien-he"><T vi="Trao đổi dự án" en="Discuss your project" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-bottom-bar" aria-hidden="true"><span>01</span><span className="hero-proof">SaaS · AI · MCP</span></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1, 2].map(copy => <div className="marquee-group" key={copy}>
              {[
                ["Phần mềm", "Software"],
                ["Số hóa", "Digitization"],
                ["AI ứng dụng", "Applied AI"],
                ["SaaS · MCP", "SaaS · MCP"],
                ["Web app", "Web apps"],
                ["Dashboard", "Dashboards"],
                ["Tự động hóa", "Automation"],
                ["Tích hợp API", "API integration"],
                ["Dữ liệu thời gian thực", "Real-time data"],
                ["Bảo mật", "Security"],
                ["Cloud", "Cloud"],
                ["Mobile app", "Mobile apps"],
                ["Phân quyền", "Access control"],
                ["Báo cáo", "Reporting"],
              ].map(([vi, en]) => <span key={vi}><T vi={vi} en={en} /><i className="marquee-separator" aria-hidden="true" /></span>)}
            </div>)}
          </div>
        </div>

        <section className="intro-section section-pad" id="gioi-thieu" aria-labelledby="intro-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="about" aria-hidden="true" />
          <div className="shell">
            <SectionHeading aos="fade-right" id="intro-title" index="02" labelEn="ABOUT US" titleEn="We solve the problem." label="VỀ CHÚNG TÔI" title="Giải quyết bài toán." />
            <div className="intro-layout">
              <div className="intro-statement">
                <div className="intro-flow" data-kata-aos="fade-right">
                  <span className="intro-flow-node"><Workflow size={26} aria-hidden="true" /><b><T vi="Quy trình rối" en="Complex workflow" /></b></span>
                  <ArrowRight className="intro-flow-arrow" size={22} aria-hidden="true" />
                  <span className="intro-flow-node is-clear"><LayoutDashboard size={26} aria-hidden="true" /><b><T vi="Hệ thống rõ" en="Clear system" /></b></span>
                  <ArrowRight className="intro-flow-arrow" size={22} aria-hidden="true" />
                  <span className="intro-flow-node"><Rocket size={26} aria-hidden="true" /><b><T vi="Mở rộng" en="Built to grow" /></b></span>
                </div>
                <a className="text-link" href="#quy-trinh"><T vi="Quy trình" en="How we work" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              </div>
              <ul className="intro-stats">
                <li data-kata-aos="zoom-in"><strong><span className="count" data-count="10">10</span><span>+</span></strong><span><T vi="NĂM" en="YEARS" /></span></li>
                <li data-kata-aos="zoom-in"><strong><span className="count" data-count="18">18</span><span>+</span></strong><span><T vi="DỰ ÁN" en="PROJECTS" /></span></li>
                <li data-kata-aos="zoom-in"><strong><span className="count" data-count="4">4</span></strong><span>KATA</span></li>
                <li data-kata-aos="zoom-in"><strong>0<span>→</span>1</strong><span><T vi="Ý TƯỞNG → VẬN HÀNH" en="IDEA → PRODUCTION" /></span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="dich-vu" aria-labelledby="solutions-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="solutions" aria-hidden="true" />
          <div className="shell">
            <SectionHeading aos="fade-up" id="solutions-title" index="03" labelEn="SOLUTIONS" titleEn="Problem to product." label="GIẢI PHÁP" title="Bài toán → sản phẩm." />
            <div className="capabilities-list">
              {capabilities.map((item, index) => { const Icon = capabilityIcons[index]; return <article className="capability" key={item.id} data-kata-aos={["flip-left", "flip-up", "flip-down", "flip-right"][index]}>
                <span className="cap-number">{item.id} /</span>
                <div><span className={`cap-ico cap-ico-${index + 1}`} aria-hidden="true"><Icon size={26} strokeWidth={1.7} /></span><SolutionVisual index={index} /><h3><T vi={item.title} en={item.titleEn} /></h3><p><T vi={item.description} en={item.descriptionEn} /></p></div>
              </article>; })}
            </div>
          </div>
        </section>

        <section className="estimator-section section-pad" id="uoc-luong" aria-labelledby="estimator-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="estimator" aria-hidden="true" />
          <div className="shell">
            <SectionHeading aos="fade-left" id="estimator-title" index="04" labelEn="PROJECT ESTIMATOR" titleEn="How long?" label="ƯỚC LƯỢNG" title="Cần bao lâu?" />
            <Estimator />
          </div>
        </section>

        <section className="contact-section section-pad" id="lien-he" aria-labelledby="contact-title">
          <div className="parallax-word parallax-word-contact" aria-hidden="true">BUILD</div>
          <div className="contact-robo" aria-hidden="true">
            <svg className="contact-robo-path" viewBox="0 0 430 430" fill="none"><path d="M178 150 C 240 96, 292 84, 338 104" stroke="currentColor" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" /></svg>
            <span className="contact-puzzle contact-puzzle-a"><svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="10" /><circle cx="50" cy="18" r="11" /><circle cx="82" cy="50" r="11" /></svg></span>
            <span className="contact-puzzle contact-puzzle-b"><svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="10" /><circle cx="50" cy="18" r="11" /><circle cx="82" cy="50" r="11" /></svg></span>
            <span className="contact-puzzle-slot"><svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="10" /><circle cx="50" cy="18" r="11" /><circle cx="82" cy="50" r="11" /></svg></span>
            <span className="contact-puzzle contact-puzzle-final"><svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="10" /><circle cx="50" cy="18" r="11" /><circle cx="82" cy="50" r="11" /><circle className="contact-puzzle-core" cx="50" cy="50" r="7" /></svg></span>
            <span className="contact-robo-spark" />
            <span className="contact-robo-beam" />
            <span className="guide-robo-anchor guide-robo-anchor-contact" data-guide-anchor="contact" />
            <span className="contact-robo-ground" />
          </div>
          <div className="shell contact-inner" data-kata-aos="fade-left">
            <div className="contact-eyebrow"><span className="live-dot" /> 05 / <T vi="KẾT NỐI" en="CONNECT" /></div>
            <h2 id="contact-title"><T vi="Bạn có một" en="Have a" /><br /><span className="gradient-text"><T vi="bài toán khó?" en="hard problem?" /></span><br /><em><T vi="Cùng giải nhé." en="Let’s solve it." /></em></h2>
            <div className="contact-actions">
              <a className="button button-primary" href={"mailto:"+site.email+"?subject="+encodeURIComponent("Trao đổi dự án cùng KATA Studio / Project enquiry for KATA Studio")}><T vi="Gửi yêu cầu hợp tác" en="Send a project brief" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
            </div>
            <div className="contact-direct">
              <a className="contact-email" href={"mailto:"+site.email}><Mail className="contact-icon" size={22} aria-hidden="true" />{site.email} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              <a className="contact-phone" href={site.phoneHref}><Phone className="contact-icon" size={22} aria-hidden="true" />{site.phone} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="philosophy-section section-pad" aria-labelledby="philosophy-title">
          <div className="shell philosophy-inner">
            <div data-kata-aos="fade-right"><span className="section-index"><span className="index-dot" /> 06 / <T vi="TRIẾT LÝ" en="PHILOSOPHY" /></span><h2 className="quote" id="philosophy-title"><span><T vi="“Đơn giản" en="“Simple" /></span>{" "}<span><T vi="với người dùng." en="for users." /></span>{" "}<span><em><T vi="Vững chắc" en="Solid" /></em></span>{" "}<span><T vi="từ bên trong.”" en="from within.”" /></span></h2></div>
            <div className="philosophy-aside" aria-hidden="true">
              <div className="philosophy-robo-scene">
                <span className="guide-robo-anchor guide-robo-anchor-philosophy" data-guide-anchor="philosophy" />
              </div>
            </div>
          </div>
        </section>

        <section className="journey-section section-pad" id="quy-trinh" aria-labelledby="process-title">
          <div className="shell">
            <SectionHeading aos="fade-up" id="process-title" index="07" labelEn="HOW WE WORK" titleEn="Clear steps. Long-term partner." label="QUY TRÌNH" title="Rõ từng bước." />
            <div className="process-track" aria-hidden="true"><i /><i /><i /><i /></div>
            <div className="process-grid">
              {process.map((item, index) => { const Icon = processIcons[index]; const companion = index === process.length - 1; return <article className={companion ? "process-card process-card-companion" : "process-card"} key={item.id} data-kata-aos={["fade-up", "zoom-in-up", "flip-up", "fade-up"][index]}>
                <span>{item.id} / 04</span><span className="process-ico" aria-hidden="true"><Icon size={28} strokeWidth={1.5} /></span><h3><T vi={item.title} en={item.titleEn} /></h3><p><T vi={item.description} en={item.descriptionEn} /></p>
                {companion ? <span className="guide-robo-anchor guide-robo-anchor-process" data-guide-anchor="process" aria-hidden="true" /> : null}
              </article>; })}
            </div>
          </div>
        </section>

        <section className="stack-section section-pad" aria-labelledby="stack-title">
          <div className="shell stack-layout">
            <div className="stack-intro" data-kata-aos="fade-right">
              <span className="section-index"><span className="index-dot" /> 08 / <T vi="CÔNG NGHỆ" en="TECHNOLOGY" /></span>
              <h2 className="stack-title" id="stack-title"><span><T vi="Hiệu quả là mục tiêu." en="Impact is the goal." /></span></h2>
            </div>
            <div className="tech-wall-wrap"><span className="guide-robo-anchor guide-robo-anchor-technology" data-guide-anchor="technology" aria-hidden="true" /><TechStack /></div>
          </div>
        </section>

        <section className="founder-section section-pad" id="doi-ngu" hidden aria-hidden="true">
          <div className="shell founder-layout">
            <div><span className="section-index"><span className="index-dot" /> 09 / <T vi="NGƯỜI SÁNG LẬP" en="FOUNDER" /></span><h2><T vi="Được xây dựng trên nền tảng" en="Built on" /> <span><T vi="kinh nghiệm thực chiến." en="battle-tested experience." /></span></h2></div>
            <div className="founder-copy"><p><T vi="KATA Studio được định hướng phát triển bởi" en="KATA Studio is led by" /> <strong>Trần Thành Tài</strong> <T vi="— kỹ sư chuyển đổi số với hơn 10 năm kinh nghiệm biến quy trình thủ công thành nền tảng SaaS, dashboard vận hành và ứng dụng dữ liệu cho doanh nghiệp." en="— a digital transformation engineer with 10+ years turning manual workflows into SaaS platforms, operations dashboards and data applications." /></p><p><T vi="Định hướng của studio là tạo ra những sản phẩm có giá trị sử dụng, kiến trúc dễ bảo trì và trải nghiệm đủ đơn giản để công nghệ thực sự hỗ trợ con người." en="The studio builds products with real utility, maintainable architecture and experiences simple enough for technology to genuinely support people." /></p>
              <div className="founder-links">
                <a href={site.founderPortfolio} className="text-link" target="_blank" rel="noopener noreferrer"><T vi="Xem hồ sơ người sáng lập" en="View founder profile" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
                <a href={site.founderLinkedin} className="text-link" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="shell founder-proof">
            {founderProof.map(item => <article key={item.title}>
              <span><T vi={item.period} en={item.periodEn} /></span><h3><T vi={item.title} en={item.titleEn} /></h3><p><T vi={item.description} en={item.descriptionEn} /></p>
            </article>)}
          </div>
        </section>

        {repos.length > 0 ? (
        <section className="github-section section-pad" aria-labelledby="github-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="github" aria-hidden="true" />
          <div className="shell">
            <SectionHeading aos="fade-right" id="github-title" index="09" labelEn="NOW BUILDING" titleEn="Recent GitHub." label="ĐANG XÂY DỰNG" title="GitHub gần đây." />
            <div className="repo-grid">
              {repos.map(repo => (
                <a className="repo-card" key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" data-kata-aos="zoom-in-up">
                  <span className="repo-name">{repo.name} <ArrowUpRight size={15} aria-hidden="true" /></span>
                  <span className="repo-desc">{repo.description ?? <T vi={({ "business-page": "Website chính thức của KATA Studio.", portfolio: "Portfolio người sáng lập.", "tts-web": "KATA TTS — chuyển văn bản thành giọng nói." } as Record<string, string>)[repo.name] ?? "Dự án trong hệ sinh thái KATA Studio."} en={({ "business-page": "Official KATA Studio website.", portfolio: "Founder portfolio.", "tts-web": "KATA TTS text-to-speech." } as Record<string, string>)[repo.name] ?? "A project in the KATA Studio ecosystem."} />}</span>
                  <span className="sr-only"><T vi="(mở GitHub trong tab mới)" en="(opens GitHub in a new tab)" /></span><span className="repo-meta">{repo.language ?? "Code"}{repo.stargazers_count > 0 ? ` · ★ ${repo.stargazers_count}` : ""} · <T vi={"Cập nhật " + new Date(repo.updated_at).toLocaleDateString("vi-VN")} en={"Updated " + new Date(repo.updated_at).toLocaleDateString("en-US")} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        <section className="faq-section section-pad" id="hoi-dap" aria-labelledby="faq-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="faq" aria-hidden="true" />
          <div className="shell">
            <SectionHeading aos="fade-up" id="faq-title" index={repos.length > 0 ? "10" : "09"} labelEn="FAQ" titleEn="Clear before we start." label="HỎI ĐÁP" title="Rõ trước khi bắt đầu." />
            <FaqSearch faqs={faqs} />
          </div>
        </section>

        <section className="work-section section-pad" id="san-pham" aria-labelledby="products-title">
          <span className="guide-robo-anchor guide-robo-anchor-heading" data-guide-anchor="products" aria-hidden="true" />
          <div className="parallax-word" aria-hidden="true">KATA</div>
          <div className="shell">
            <SectionHeading id="products-title" index={repos.length > 0 ? "11" : "10"} aos="fade-left" labelEn="PRODUCT ECOSYSTEM" titleEn="Real products." label="SẢN PHẨM" title="Sản phẩm thật." />
            <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
          </div>
        </section>
      </main>
      <footer className="footer" data-kata-aos="fade-up"><div className="shell footer-inner">
        <a href="#top" className="footer-logo"><span className="sr-only"><T vi="KATA Studio — lên đầu trang" en="KATA Studio — back to top" /></span>{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-horizontal.svg" alt="" aria-hidden="true" width={540} height={151} loading="lazy" /></a>
        <span className="footer-slogan">© KATA STUDIO</span>
        <div><a href={site.github} target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={13} aria-hidden="true" /></a><a href={site.founderLinkedin} target="_blank" rel="noopener noreferrer">LINKEDIN <ArrowUpRight size={13} aria-hidden="true" /></a><a href="#hoi-dap"><T vi="HỎI ĐÁP" en="FAQ" /> <ArrowUp size={13} aria-hidden="true" /></a><a href={"mailto:"+site.email}>EMAIL <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </div></footer>
      <a className="to-top" href="#top">
        <span className="sr-only"><T vi="Lên đầu trang" en="Back to top" /></span>
        <span className="to-top-robo" aria-hidden="true" />
        <span className="to-top-platform" aria-hidden="true" />
      </a>
    </>
  );
}
