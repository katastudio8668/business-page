import { ArrowUp, ArrowUpRight, Asterisk, Bot, CodeXml, HeartHandshake, Mail, Network, PenTool, Phone, Search, Sparkles, Workflow } from "lucide-react";
import { Interactions } from "@/components/interactions";
import { HeroBackground } from "@/components/hero-background";
import { Estimator, FaqSearch, ProductExplorer, RobotMascot } from "@/components/interactive";
import { T } from "@/components/preferences";
import { SiteHeader } from "@/components/site-header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import { capabilities, faqs, founderProof, process, projects, tech } from "@/data/portfolio";

const capabilityIcons = [CodeXml, Workflow, Bot, Network] as const;
const processIcons = [Search, PenTool, CodeXml, HeartHandshake] as const;

type Repo = { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; updated_at: string };
async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch("https://api.github.com/users/katastudio8668/repos?sort=updated&per_page=6", { next: { revalidate: 3600 }, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return [];
    const data = await res.json() as Repo[];
    return Array.isArray(data) ? data.slice(0, 6) : [];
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
      <SiteHeader />
      <main id="main">
        <section className="hero kata-hero" id="top" aria-labelledby="hero-title">
          <div className="hero-atmosphere">
            <div className="hero-bg" /><HeroBackground />
            <div className="glow-one" /><div className="glow-two" /><div className="hero-lines" />
            <div className="hero-orbit" aria-hidden="true" />
            <RobotMascot />
            <span className="depth-chip chip-saas"><span className="chip-label">SaaS</span></span>
            <span className="depth-chip chip-ai"><span className="chip-label">AI<br />workflow</span></span>
            <span className="depth-chip chip-mcp"><span className="chip-label">MCP</span></span>
            <span className="parallax-orb orb-a" />
            <span className="parallax-orb orb-b" />
            <span className="particle-sphere" aria-hidden="true">{Array.from({length:60},(_,i)=><i key={i} style={{"--i":i} as React.CSSProperties} />)}</span><span className="chrono-clock" aria-hidden="true"><i /><i /><i /></span>
            <span className="hero-stars" />
            <span className="hero-stars hero-stars-two" />
          </div>
          <div className="shell hero-inner">
            <div className="eyebrow"><span className="live-dot" /> KATA STUDIO <span className="eyebrow-divider">/</span> <T vi="GIẢI PHÁP CÔNG NGHỆ SỐ" en="DIGITAL SOLUTIONS" /></div>
            <h1 id="hero-title"><span className="hero-line"><T vi="Công nghệ tốt." en="Good technology." /></span><span className="hero-line gradient-text"><T vi="Giải pháp đúng." en="Right solutions." /></span><span className="hero-line"><em><T vi="Giá trị thật." en="Real value." /></em></span></h1>
            <div className="hero-foot">
              <p><strong>KATA Studio</strong> <T vi="đồng hành cùng doanh nghiệp xây dựng phần mềm, số hóa quy trình và ứng dụng AI — từ ý tưởng đầu tiên đến sản phẩm có thể vận hành thực tế." en="partners with businesses to build software, digitize operations and apply AI — from the first idea to a product running in production." /></p>
              <div className="hero-actions">
                <a className="button button-primary" href="#dich-vu"><T vi="Khám phá giải pháp" en="Explore solutions" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
                <a className="button button-quiet" href="#lien-he"><T vi="Trao đổi dự án" en="Discuss your project" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-bottom-bar"><span>01 / KATA STUDIO</span></div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map(copy => <div className="marquee-group" key={copy}>
              {[["Phần mềm doanh nghiệp","Business software"],["AI ứng dụng","Applied AI"],["Số hóa quy trình","Digitized operations"],["SaaS","SaaS"],["Dashboard vận hành","Operations dashboards"],["Tích hợp MCP","MCP integration"],["Kiến trúc bền vững","Durable architecture"]].map(([vi,en]) => <span key={vi}><T vi={vi} en={en} /><Asterisk className="marquee-icon" size={16} aria-hidden="true" /></span>)}
            </div>)}
          </div>
        </div>

        <section className="intro-section section-pad" id="gioi-thieu" aria-label="Giới thiệu KATA Studio / About KATA Studio">
          <div className="shell">
            <SectionHeading index="02" labelEn="ABOUT US" titleEn={"Not just code.\nWe solve the problem."} descriptionEn="We focus on understanding the business need, designing the user experience, and choosing technology that fits each stage of growth." label="VỀ CHÚNG TÔI" title={"Không chỉ viết code.\nChúng tôi giải quyết bài toán."} description="Chúng tôi tập trung vào việc hiểu đúng nhu cầu kinh doanh, tổ chức trải nghiệm người dùng và lựa chọn giải pháp công nghệ phù hợp với từng giai đoạn phát triển." />
            <div className="intro-layout">
              <div className="intro-statement">
                <p><T vi="Biến những quy trình" en="Turning" /> <span><T vi="phức tạp" en="complex workflows" /></span> <T vi="thành hệ thống" en="into systems that are" /> <span><T vi="rõ ràng, dễ sử dụng" en="clear, easy to use" /></span> <T vi="và có thể" en="and built to" /> <span><T vi="phát triển lâu dài." en="grow for the long run." /></span></p>
                <a className="text-link" href="#quy-trinh"><T vi="Cách chúng tôi làm việc" en="How we work" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              </div>
              <div className="intro-stats">
                <div><strong><span className="count" data-count="10">10</span><span>+</span></strong><span><T vi="NĂM KINH NGHIỆM CỦA NGƯỜI SÁNG LẬP" en="YEARS OF FOUNDER EXPERIENCE" /></span></div>
                <div><strong><span className="count" data-count="7">7</span></strong><span><T vi="KỸ SƯ TỪNG DẪN DẮT TRONG ĐỘI PHÁT TRIỂN" en="ENGINEERS LED IN PRODUCT TEAMS" /></span></div>
                <div><strong><span className="count" data-count="4">4</span></strong><span><T vi="SẢN PHẨM TRONG HỆ SINH THÁI KATA" en="PRODUCTS IN THE KATA ECOSYSTEM" /></span></div>
                <div><strong>0<span>→</span>1</strong><span><T vi="TỪ Ý TƯỞNG ĐẾN SẢN PHẨM VẬN HÀNH" en="FROM IDEA TO RUNNING PRODUCT" /></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="dich-vu">
          <div className="shell">
            <SectionHeading index="03" labelEn="SOLUTIONS" titleEn={"From problem\nto product, together."} descriptionEn="Product thinking combined with engineering execution to build systems that serve real business operations." label="GIẢI PHÁP" title={"Đồng hành từ\nbài toán đến sản phẩm."} description="Chúng tôi kết hợp tư duy sản phẩm với năng lực triển khai kỹ thuật để tạo ra các hệ thống phục vụ hoạt động kinh doanh thực tế." />
            <div className="capabilities-list">
              {capabilities.map((item, index) => { const Icon = capabilityIcons[index]; return <article className="capability" key={item.id}>
                <span className="cap-number">{item.id} /</span>
                <div><span className="cap-ico" aria-hidden="true"><Icon size={30} strokeWidth={1.5} /></span><h3><T vi={item.title} en={item.titleEn} /></h3><p><T vi={item.description} en={item.descriptionEn} /></p><div className="cap-tags">{item.tags.map((tag,i) => <span key={tag}><T vi={tag} en={item.tagsEn[i] ?? tag} /></span>)}</div></div>
              </article>; })}
            </div>
          </div>
        </section>

        <section className="estimator-section section-pad" id="uoc-luong">
          <div className="shell">
            <SectionHeading index="03B" labelEn="PROJECT ESTIMATOR" titleEn={"How long will\nyour project take?"} descriptionEn="Pick a project type, features and scale — get a time estimate, complexity score and a ready-to-send brief for KATA Studio." label="ƯỚC LƯỢNG DỰ ÁN" title={"Bài toán của bạn\ncần bao lâu?"} description="Chọn loại dự án, tính năng và quy mô — hệ thống ước lượng thời gian, độ phức tạp và tạo sẵn brief để gửi cho KATA Studio." />
            <Estimator />
          </div>
        </section>

        <section className="work-section section-pad" id="san-pham">
          <div className="parallax-word" aria-hidden="true">KATA</div>
          <div className="shell">
            <SectionHeading index="04" labelEn="PRODUCT ECOSYSTEM" titleEn={"Real products.\nPractical solutions."} descriptionEn="Products and technology experiments in the KATA ecosystem, focused on SaaS, AI and everyday work tools." label="HỆ SINH THÁI SẢN PHẨM" title={"Sản phẩm thật.\nGiải pháp thực tế."} description="Các sản phẩm và thử nghiệm công nghệ trong hệ sinh thái KATA, tập trung vào SaaS, AI và công cụ phục vụ công việc hằng ngày." />
            <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
            <ProductExplorer projects={projects} />
            <p className="section-note"><T vi="Một số sản phẩm đang tiếp tục hoàn thiện. Mỗi liên kết sẽ mở trang dự án trong tab mới." en="Some products are still evolving. Each link opens the project site in a new tab." /></p>
          </div>
        </section>

        <section className="philosophy-section section-pad" aria-label="Triết lý phát triển / Development philosophy">
          <div className="shell philosophy-inner">
            <div><span className="section-index"><span className="index-dot" /> 05 / <T vi="TRIẾT LÝ" en="PHILOSOPHY" /></span><h2 className="quote"><span><T vi="“Đơn giản" en="“Simple" /></span> <span><T vi="với người dùng." en="for users." /></span> <span><em><T vi="Vững chắc" en="Solid" /></em></span> <span><T vi="từ bên trong.”" en="from within.”" /></span></h2></div>
            <div className="philosophy-aside"><span className="sparkle" aria-hidden="true"><Sparkles size={76} strokeWidth={1.1} /></span><p><T vi="Giải pháp hiệu quả không cần phức tạp hơn mức cần thiết. Kiến trúc tốt giúp doanh nghiệp tự tin khi mở rộng." en="An effective solution need not be more complex than necessary. Good architecture lets a business scale with confidence." /></p></div>
          </div>
        </section>

        <section className="journey-section section-pad" id="quy-trinh">
          <div className="shell">
            <SectionHeading index="06" labelEn="HOW WE WORK" titleEn={"Clear at every step.\nPartners for the long run."} descriptionEn="Transparent communication, clear scope, and validation at every stage." label="QUY TRÌNH HỢP TÁC" title={"Rõ ràng từng bước.\nĐồng hành dài hạn."} description="Chúng tôi ưu tiên trao đổi minh bạch, làm rõ phạm vi và kiểm chứng giải pháp theo từng giai đoạn." />
            <div className="process-grid">
              {process.map((item, index) => { const Icon = processIcons[index]; return <article className="process-card" key={item.id}>
                <span>{item.id} / 04</span><span className="process-ico" aria-hidden="true"><Icon size={28} strokeWidth={1.5} /></span><h3><T vi={item.title} en={item.titleEn} /></h3><p><T vi={item.description} en={item.descriptionEn} /></p>
              </article>; })}
            </div>
          </div>
        </section>

        <section className="stack-section section-pad" aria-label="Nền tảng công nghệ / Technology stack">
          <div className="shell">
            <div className="stack-top"><span className="section-index"><span className="index-dot" /> 07 / <T vi="CÔNG NGHỆ" en="TECHNOLOGY" /></span><h2 className="stack-title"><T vi="Công cụ là phương tiện. Hiệu quả là mục tiêu." en="Tools are the means. Impact is the goal." /></h2></div>
            <div className="stack-tags">{tech.map(item => <span key={item}>{item}<Asterisk className="chip-icon" size={14} aria-hidden="true" /></span>)}</div>
          </div>
        </section>

        <section className="founder-section section-pad" id="doi-ngu">
          <div className="shell founder-layout">
            <div><span className="section-index"><span className="index-dot" /> 08 / <T vi="NGƯỜI SÁNG LẬP" en="FOUNDER" /></span><h2><T vi="Được xây dựng trên nền tảng" en="Built on" /> <span><T vi="kinh nghiệm thực chiến." en="battle-tested experience." /></span></h2></div>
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
        <section className="github-section section-pad" aria-label="Hoạt động GitHub gần đây / Recent GitHub activity">
          <div className="shell">
            <SectionHeading index="08B" labelEn="NOW BUILDING" titleEn={"Recent activity\non GitHub."} descriptionEn="Live data from KATA Studio on GitHub, refreshed hourly — proof the products keep evolving." label="ĐANG XÂY DỰNG" title={"Hoạt động gần đây\ntrên GitHub."} description="Dữ liệu trực tiếp từ GitHub của KATA Studio, cập nhật mỗi giờ — bằng chứng sản phẩm đang được phát triển liên tục." />
            <div className="repo-grid">
              {repos.map(repo => (
                <a className="repo-card" key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  <span className="repo-name">{repo.name} <ArrowUpRight size={15} aria-hidden="true" /></span>
                  <span className="repo-desc">{repo.description ?? <T vi={({ "business-page": "Website chính thức của KATA Studio — Next.js, parallax và hiệu năng cao.", portfolio: "Portfolio cá nhân của người sáng lập KATA Studio.", "tts-web": "Công cụ chuyển văn bản thành giọng nói KATA TTS." } as Record<string, string>)[repo.name] ?? "Dự án trong hệ sinh thái KATA Studio."} en={({ "business-page": "Official KATA Studio website — Next.js, parallax and high performance.", portfolio: "Personal portfolio of the KATA Studio founder.", "tts-web": "KATA TTS text-to-speech tool." } as Record<string, string>)[repo.name] ?? "A project in the KATA Studio ecosystem."} />}</span>
                  <span className="repo-meta">{repo.language ?? "Code"} · ★ {repo.stargazers_count} · <T vi={"Cập nhật " + new Date(repo.updated_at).toLocaleDateString("vi-VN")} en={"Updated " + new Date(repo.updated_at).toLocaleDateString("en-US")} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        <section className="faq-section section-pad" id="hoi-dap">
          <div className="shell">
            <SectionHeading index="09" labelEn="FAQ" titleEn={"Clear answers\nbefore we start."} descriptionEn="Questions businesses usually ask before digitizing operations or building a new product with KATA Studio." label="HỎI ĐÁP" title={"Rõ ràng trước khi\nbắt đầu."} description="Những câu hỏi doanh nghiệp thường đặt ra trước khi số hóa quy trình hoặc xây dựng sản phẩm mới cùng KATA Studio." />
            <FaqSearch faqs={faqs} />
          </div>
        </section>

        <section className="contact-section section-pad" id="lien-he">
          <div className="parallax-word parallax-word-contact" aria-hidden="true">BUILD</div>
          <div className="shell contact-inner">
            <div className="contact-eyebrow"><span className="live-dot" /> <T vi="KẾT NỐI VỚI KATA STUDIO" en="CONNECT WITH KATA STUDIO" /></div>
            <h2><T vi="Bạn có một" en="Have a" /><br /><span className="gradient-text"><T vi="bài toán khó?" en="hard problem?" /></span><br /><em><T vi="Cùng giải nhé." en="Let’s solve it." /></em></h2>
            <div className="contact-actions">
              <a className="button button-primary" href={"mailto:"+site.email+"?subject="+encodeURIComponent("Trao đổi dự án cùng KATA Studio / Project enquiry for KATA Studio")}><T vi="Gửi yêu cầu hợp tác" en="Send a project brief" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              <a className="button button-quiet" href="#san-pham"><T vi="Xem sản phẩm" en="View products" /> <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
            </div>
            <div className="contact-direct">
              <a className="contact-email" href={"mailto:"+site.email}><Mail className="contact-icon" size={22} aria-hidden="true" />{site.email} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
              <a className="contact-phone" href={site.phoneHref}><Phone className="contact-icon" size={22} aria-hidden="true" />{site.phone} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="shell footer-inner">
        <a href="#top" className="footer-logo" aria-label="KATA Studio - lên đầu trang / back to top">{/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-horizontal.svg" alt="KATA Studio" width={540} height={151} loading="lazy" /></a>
        <span>© KATA STUDIO · FORGED SYSTEMS · LIVING WORLDS.</span>
        <div><a href={site.github} target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={13} aria-hidden="true" /></a><a href={site.founderLinkedin} target="_blank" rel="noopener noreferrer">LINKEDIN <ArrowUpRight size={13} aria-hidden="true" /></a><a href="#hoi-dap"><T vi="HỎI ĐÁP" en="FAQ" /> <ArrowUp size={13} aria-hidden="true" /></a><a href={"mailto:"+site.email}>EMAIL <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      </div></footer>
      <a className="to-top" href="#top" aria-label="Lên đầu trang / Back to top"><ArrowUp size={20} aria-hidden="true" /></a>
    </>
  );
}
