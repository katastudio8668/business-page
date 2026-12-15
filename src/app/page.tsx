import { SiteHeader } from "@/components/site-header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import { capabilities, process, projects, tech } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Bỏ qua đến nội dung</a>
      <SiteHeader />
      <main id="main">
        <section className="hero kata-hero" id="top" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true">
            <div className="glow-one" /><div className="glow-two" /><div className="hero-lines" />
          </div>
          <div className="shell hero-inner">
            <div className="eyebrow"><span className="live-dot" /> KATA STUDIO <span className="eyebrow-divider">/</span> GIẢI PHÁP CÔNG NGHỆ SỐ</div>
            <h1 id="hero-title">Công nghệ tốt.<br /><span className="gradient-text">Giải pháp đúng.</span><br /><em>Giá trị thật.</em></h1>
            <div className="hero-foot">
              <p><strong>KATA Studio</strong> đồng hành cùng doanh nghiệp xây dựng phần mềm, số hóa quy trình và ứng dụng AI — từ ý tưởng đầu tiên đến sản phẩm có thể vận hành thực tế.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#dich-vu">Khám phá giải pháp <span aria-hidden="true">↗</span></a>
                <a className="button button-quiet" href="#lien-he">Trao đổi dự án <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="hero-bottom-bar"><span>01 / KATA STUDIO</span><span className="hero-scroll">CUỘN ĐỂ KHÁM PHÁ <span aria-hidden="true">↓</span></span><span>BUILD · AUTOMATE · EVOLVE</span></div>
          </div>
        </section>

        <section className="intro-section section-pad" id="gioi-thieu" aria-label="Giới thiệu KATA Studio">
          <div className="shell">
            <SectionHeading index="02" label="VỀ CHÚNG TÔI" title={"Không chỉ viết code.\nChúng tôi giải quyết bài toán."} description="Chúng tôi tập trung vào việc hiểu đúng nhu cầu kinh doanh, tổ chức trải nghiệm người dùng và lựa chọn giải pháp công nghệ phù hợp với từng giai đoạn phát triển." />
            <div className="intro-layout">
              <div className="intro-statement">
                <p>Biến những quy trình <span>phức tạp</span> thành hệ thống <span>rõ ràng, dễ sử dụng</span> và có thể <span>phát triển lâu dài.</span></p>
                <a className="text-link" href="#quy-trinh">Cách chúng tôi làm việc <span aria-hidden="true">↗</span></a>
              </div>
              <div className="intro-stats">
                <div><strong>Web<span>+</span></strong><span>PHẦN MỀM DOANH NGHIỆP</span></div>
                <div><strong>AI<span>+</span></strong><span>TÍCH HỢP THÔNG MINH</span></div>
                <div><strong>0<span>→</span>1</strong><span>TỪ Ý TƯỞNG ĐẾN SẢN PHẨM</span></div>
                <div><strong>10<span>+</span></strong><span>NĂM KINH NGHIỆM CỦA NGƯỜI SÁNG LẬP</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="dich-vu">
          <div className="shell">
            <SectionHeading index="03" label="GIẢI PHÁP" title={"Đồng hành từ\nbài toán đến sản phẩm."} description="Chúng tôi kết hợp tư duy sản phẩm với năng lực triển khai kỹ thuật để tạo ra các hệ thống phục vụ hoạt động kinh doanh thực tế." />
            <div className="capabilities-list">
              {capabilities.map(item => <article className="capability" key={item.id}>
                <span className="cap-number">{item.id} /</span>
                <div><h3>{item.title}</h3><p>{item.description}</p><div className="cap-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <span className="cap-icon" aria-hidden="true">↗</span>
              </article>)}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="san-pham">
          <div className="shell">
            <SectionHeading index="04" label="HỆ SINH THÁI SẢN PHẨM" title={"Sản phẩm thật.\nGiải pháp thực tế."} description="Các sản phẩm và thử nghiệm công nghệ trong hệ sinh thái KATA, tập trung vào SaaS, AI và công cụ phục vụ công việc hằng ngày." />
            <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
            <p className="section-note">Một số sản phẩm đang tiếp tục hoàn thiện. Mỗi liên kết sẽ mở trang dự án trong tab mới.</p>
          </div>
        </section>

        <section className="philosophy-section section-pad" aria-label="Triết lý phát triển">
          <div className="shell philosophy-inner">
            <div><span className="section-index"><span className="index-dot" /> 05 / TRIẾT LÝ</span><p className="quote">“Đơn giản với người dùng. <em>Vững chắc</em> từ bên trong.”</p></div>
            <div className="philosophy-aside"><span className="sparkle" aria-hidden="true">✳</span><p>Giải pháp hiệu quả không cần phức tạp hơn mức cần thiết. Kiến trúc tốt giúp doanh nghiệp tự tin khi mở rộng.</p></div>
          </div>
        </section>

        <section className="journey-section section-pad" id="quy-trinh">
          <div className="shell">
            <SectionHeading index="06" label="QUY TRÌNH HỢP TÁC" title={"Rõ ràng từng bước.\nĐồng hành dài hạn."} description="Chúng tôi ưu tiên trao đổi minh bạch, làm rõ phạm vi và kiểm chứng giải pháp theo từng giai đoạn." />
            <div className="process-grid">
              {process.map(item => <article className="process-card" key={item.id}>
                <span>{item.id} / 04</span><h3>{item.title}</h3><p>{item.description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section className="stack-section section-pad" aria-label="Nền tảng công nghệ">
          <div className="shell">
            <div className="stack-top"><span className="section-index"><span className="index-dot" /> 07 / CÔNG NGHỆ</span><p>Công cụ là phương tiện. Hiệu quả là mục tiêu.</p></div>
            <div className="stack-tags">{tech.map(item => <span key={item}>{item}<span aria-hidden="true"> ✳</span></span>)}</div>
          </div>
        </section>

        <section className="founder-section section-pad" id="doi-ngu">
          <div className="shell founder-layout">
            <div><span className="section-index"><span className="index-dot" /> 08 / NGƯỜI SÁNG LẬP</span><h2>Được xây dựng trên nền tảng <span>kinh nghiệm thực chiến.</span></h2></div>
            <div className="founder-copy"><p>KATA Studio được định hướng phát triển bởi <strong>Trần Thành Tài</strong> — kỹ sư công nghệ với hơn 10 năm kinh nghiệm xây dựng phần mềm, hệ thống SaaS và các giải pháp phục vụ vận hành doanh nghiệp.</p><p>Định hướng của studio là tạo ra những sản phẩm có giá trị sử dụng, kiến trúc dễ bảo trì và trải nghiệm đủ đơn giản để công nghệ thực sự hỗ trợ con người.</p><a href={site.founderPortfolio} className="text-link" target="_blank" rel="noopener noreferrer">Xem hồ sơ người sáng lập <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <section className="contact-section section-pad" id="lien-he">
          <div className="shell contact-inner">
            <div className="contact-eyebrow"><span className="live-dot" /> KẾT NỐI VỚI KATA STUDIO</div>
            <h2>Bạn có một<br /><span className="gradient-text">bài toán khó?</span><br /><em>Cùng giải nhé.</em></h2>
            <div className="contact-actions">
              <a className="button button-primary" href={"mailto:"+site.email+"?subject="+encodeURIComponent("Trao đổi dự án cùng KATA Studio")}>Gửi yêu cầu hợp tác <span aria-hidden="true">↗</span></a>
              <a className="button button-quiet" href="#san-pham">Xem sản phẩm <span aria-hidden="true">↗</span></a>
            </div>
            <a className="contact-email" href={"mailto:"+site.email}>{site.email} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="shell footer-inner">
        <a href="#top" className="footer-logo" aria-label="Lên đầu trang">K<span>.</span></a>
        <span>© {new Date().getFullYear()} KATA STUDIO · GIẢI PHÁP SỐ THỰC TIỄN.</span>
        <div><a href={site.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="#gioi-thieu">GIỚI THIỆU ↑</a><a href="#top">LÊN ĐẦU TRANG ↑</a></div>
      </div></footer>
    </>
  );
}
