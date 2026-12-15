import type { Project } from "@/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className={"project-art art-" + project.visual} aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-label"><span>{project.number} / 03</span><span>KATA / PRODUCT LAB</span></div>
        <div className="art-monogram">{project.name.split(" ").map(word => word[0]).join("").slice(0,3)}</div>
        <div className="art-bottom"><span>THIẾT KẾ ĐỂ GIẢI QUYẾT VẤN ĐỀ</span><span>↗</span></div>
      </div>
      <div className="project-info">
        <div className="project-meta">{project.eyebrow}</div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-arrow" aria-hidden="true">↗</span>
        </div>
        <p>{project.description}</p>
        <div className="project-bottom">
          {project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}
          {project.status && <span className="status-tag">{project.status}</span>}
        </div>
      </div>
    </>
  );
  return project.href ? (
    <a className={"project-card " + (project.featured ? "project-featured" : "")}
      href={project.href} target="_blank" rel="noopener noreferrer"
      aria-label={"Khám phá " + project.name + " (mở tab mới)"}>
      {content}
    </a>
  ) : <article className="project-card">{content}</article>;
}
