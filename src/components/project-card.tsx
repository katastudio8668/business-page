import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { T } from "@/components/preferences";
import { CardRobot } from "@/components/card-robot";

const aosVariants = ["zoom-in-up", "fade-up-left", "flip-left", "zoom-out-up", "fade-up-right", "flip-right"] as const;

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const content = (
    <>
      <div className={"project-art art-" + project.visual} aria-hidden="true">
        <span className="art-number">{project.number}</span>
      </div>
      {project.visual === "rental" && <CardRobot sprite="/images/rental-robo-sprite.svg" label="KATA Rental Robo" />}
      {project.visual === "novel" && <CardRobot sprite="/images/novelos-robo-sprite.svg" label="NovelOS Robo" mode="transform72" />}
      {project.companyLogo && <span className={`company-logo company-logo-${project.visual}`} style={{ backgroundImage: `url(${project.companyLogo})` }} aria-hidden="true" />}
      <div className="project-info">
        <div className="project-meta"><T vi={project.eyebrow} en={project.eyebrowEn} /></div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.href ? <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={25} /></span> : null}
        </div>
        <p><T vi={project.description} en={project.descriptionEn} /></p>
        <div className="project-bottom">
          {project.stack.slice(0, 2).map((tag, i) => <span className="tag" key={tag}><T vi={tag} en={project.stackEn?.[i] ?? tag} /></span>)}
          {project.status && <span className="status-tag"><T vi={project.status} en={project.statusEn ?? project.status} /></span>}
        </div>
      </div>
    </>
  );
  const cls = "project-card " + (project.featured ? "project-featured " : "") + (project.href ? "project-linked" : "project-static") + (["rental", "novel"].includes(project.visual) ? " project-has-robot" : "") + (project.companyLogo ? " project-has-company-logo" : "");
  return project.href ? (
    <a className={cls} href={project.href} target="_blank" rel="noopener noreferrer" data-kata-aos={aosVariants[index % aosVariants.length]}>
      {content}
      <span className="sr-only"><T vi="(mở trong tab mới)" en="(opens in a new tab)" /></span>
    </a>
  ) : <article className={cls} data-kata-aos={aosVariants[index % aosVariants.length]}>{content}</article>;
}
