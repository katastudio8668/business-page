import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { T } from "@/components/preferences";
import { CardRobot } from "@/components/card-robot";

export function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className={"project-art art-" + project.visual} aria-hidden="true">
        <span className="art-number">{project.number}</span>
        {["tts","mcp","isofh","flymore","auvenir","deloitte"].includes(project.visual) ? <span className="art-caption">{project.visual === "mcp" ? "KATA MCP" : project.name}</span> : null}
        {project.company ? <span className="company-badge">{project.company}</span> : null}
      </div>
      {project.visual === "rental" && <CardRobot sprite="/images/rental-robo-sprite.svg" label="KATA Rental Robo" />}
      {project.visual === "novel" && <CardRobot sprite="/images/novelos-robo-sprite.svg" label="NovelOS Robo" mode="transform72" />}
      <div className="project-info">
        <div className="project-meta"><T vi={project.eyebrow} en={project.eyebrowEn} /></div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.href ? <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={25} /></span> : null}
        </div>
        <p><T vi={project.description} en={project.descriptionEn} /></p>
        <div className="project-bottom">
          {project.stack.map((tag, i) => <span className="tag" key={tag}><T vi={tag} en={project.stackEn?.[i] ?? tag} /></span>)}
          {project.status && <span className="status-tag"><T vi={project.status} en={project.statusEn ?? project.status} /></span>}
        </div>
      </div>
    </>
  );
  const cls = "project-card " + (project.featured ? "project-featured" : "");
  return project.href ? (
    <a className={cls} href={project.href} target="_blank" rel="noopener noreferrer"
      aria-label={"Khám phá " + project.name + " (mở tab mới) / Explore " + project.name + " (opens in a new tab)"}>
      {content}
    </a>
  ) : <article className={cls}>{content}</article>;
}
