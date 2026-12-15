import { SiteHeader } from "@/components/site-header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/config/site";
import { capabilities, experience, projects, tech } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true"><div className="glow-one" /><div className="glow-two" /><div className="hero-lines" /></div>
          <div className="shell hero-inner">
            <div className="eyebrow"><span className="live-dot" /> AVAILABLE FOR SELECT PROJECTS <span className="eyebrow-divider">/</span> VIETNAM · WORLDWIDE</div>
            <h1 id="hero-title">I turn complex<br /><span className="gradient-text">ideas into</span><br />things that <em>work.</em></h1>
            <div className="hero-foot">
              <p>I&apos;m <strong>Tài Trần</strong> — a digital transformation engineer and independent product builder. I create ambitious digital experiences with the architecture to back them up.</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a className="button button-quiet" href={"mailto:"+site.email}>Start a conversation <span aria-hidden="true">↗</span></a></div>
            </div>
            <div className="hero-bottom-bar"><span>01 / INTRODUCTION</span><span className="hero-scroll">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span><span>ENGINEERING × DESIGN × IMPACT</span></div>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="shell">
            <SectionHeading index="02" label="A BIT ABOUT ME" title={"More than code.\nA builder's mindset."} description="Great products don't come from technology alone. They come from connecting people's real needs with systems that are beautiful, useful, and built to last." />
            <div className="intro-layout">
              <div className="intro-statement"><p>I work at the intersection of <span>product thinking, engineering craft,</span> and <span>business transformation.</span></p><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">Get to know me on LinkedIn <span aria-hidden="true">↗</span></a></div>
              <div className="intro-stats"><div><strong>10<span>+</span></strong><span>YEARS IN SOFTWARE</span></div><div><strong>07</strong><span>ENGINEERS LED</span></div><div><strong>0<span>→</span>1</strong><span>FROM IDEA TO PRODUCT</span></div><div><strong>∞</strong><span>CURIOSITY TO BUILD</span></div></div>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="shell">
            <SectionHeading index="03" label="SELECTED WORK" title={"Proof is in the\nproducts."} description="A selection of independent products and enterprise systems—each built to solve a different kind of problem." />
            <div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
            <p className="section-note">Some enterprise work is shared at a high level to respect client confidentiality. Product links open in a new tab.</p>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="expertise">
          <div className="shell">
            <SectionHeading index="04" label="WHAT I BRING" title={"Strategy in mind.\nCraft in every detail."} description="I bring product direction and hands-on technical delivery together, without losing sight of the people using the software." />
            <div className="capabilities-list">{capabilities.map(item => <article className="capability" key={item.id}><span className="cap-number">{item.id} /</span><div><h3>{item.title}</h3><p>{item.description}</p><div className="cap-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><span className="cap-icon" aria-hidden="true">↗</span></article>)}</div>
          </div>
        </section>

        <section className="philosophy-section section-pad" aria-label="Engineering philosophy">
          <div className="shell philosophy-inner"><div><span className="section-index"><span className="index-dot" /> 05 / HOW I THINK</span><p className="quote">“The best technology should feel <em>effortless</em> to the people it serves.”</p></div><div className="philosophy-aside"><span className="sparkle" aria-hidden="true">✳</span><p>Make the complicated feel simple. Keep systems understandable. Design for the next person who has to maintain what we ship.</p></div></div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <div className="shell">
            <SectionHeading index="06" label="MY JOURNEY" title={"Built with experience.\nDriven by what's next."} />
            <div className="journey-grid"><div className="journey-lead"><p>Over a decade of solving real problems, leading teams, and turning imperfect requirements into working software.</p><a className="text-link" href={site.oldPortfolio} target="_blank" rel="noopener noreferrer">Explore previous portfolio <span aria-hidden="true">↗</span></a></div><div className="timeline">{experience.map(item => <article className="timeline-item" key={item.organization}><span>{item.years}</span><div><h3>{item.role}</h3><p className="timeline-org">{item.organization}</p><p>{item.summary}</p></div></article>)}</div></div>
          </div>
        </section>

        <section className="stack-section section-pad" aria-label="Technology stack"><div className="shell"><div className="stack-top"><span className="section-index"><span className="index-dot" /> 07 / THE TOOLKIT</span><p>Tools change. Principles stay.</p></div><div className="stack-tags">{tech.map(item => <span key={item}>{item}<span aria-hidden="true"> ✳</span></span>)}</div></div></section>

        <section className="contact-section section-pad" id="contact"><div className="shell contact-inner"><div className="contact-eyebrow"><span className="live-dot" /> LET&apos;S BUILD SOMETHING MEANINGFUL</div><h2>Have a great<br /><span className="gradient-text">challenge?</span><br /><em>I&apos;m listening.</em></h2><div className="contact-actions"><a href={"mailto:"+site.email} className="button button-primary">Let&apos;s talk about it <span aria-hidden="true">↗</span></a><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="button button-quiet">Connect on LinkedIn <span aria-hidden="true">↗</span></a></div><a className="contact-email" href={"mailto:"+site.email}>{site.email} <span aria-hidden="true">↗</span></a></div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><a href="#top" className="footer-logo" aria-label="Back to top">T<span>.</span></a><span>© {new Date().getFullYear()} TÀI TRẦN. BUILT WITH INTENT.</span><div><a href={site.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="#top">BACK TO TOP ↑</a></div></div></footer>
    </>
  );
}
