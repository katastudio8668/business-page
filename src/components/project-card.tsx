import { ArrowUpRight, AudioLines, BookOpenText, PlugZap, Shirt } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { T } from "@/components/preferences";
import { CardRobot } from "@/components/card-robot";

const productIcons = { rental: Shirt, novel: BookOpenText, tts: AudioLines, mcp: PlugZap } as const;

export function ProjectCard({ project }: { project: Project }) {
  const ProductIcon = productIcons[project.visual as keyof typeof productIcons] ?? PlugZap;
  const content = (
    <>
      <div className={"project-art art-" + project.visual} aria-hidden="true">
        <div className="art-grid" />
        <div className="art-orbit art-orbit-one" />
        <div className="art-orbit art-orbit-two" />
        <div className="art-label"><span>{project.number} / 04</span><span>KATA / PRODUCT LAB</span></div>
        {project.visual === "rental" || project.visual === "novel" ? (
          <div className="art-monogram art-logo"><img src={project.visual === "rental" ? "/images/rental-logo.svg" : "/images/novelos-logo.svg"} alt="" width={224} height={200} /></div>
        ) : (
          <div className="art-monogram"><ProductIcon size={128} strokeWidth={1.05} aria-hidden="true" /></div>
        )}
        {project.visual === "rental" && <CardRobot sprite="/images/rental-robo-sprite.svg" label="KATA Rental Robo" />}
        {project.visual === "novel" && <CardRobot sprite="/images/novelos-robo-sprite.svg" label="NovelOS Robo" mode="transform72" />}
        <div className="art-bottom"><span>THIẾT KẾ ĐỂ GIẢI QUYẾT VẤN ĐỀ</span><ArrowUpRight size={18} aria-hidden="true" /></div>
      </div>
      <div className="project-info">
        <div className="project-meta"><T vi={project.eyebrow} en={project.eyebrowEn} /></div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={25} /></span>
        </div>
        <p><T vi={project.description} en={project.descriptionEn} /></p>
        <div className="project-bottom">
          {project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}
          {project.status && <span className="status-tag"><T vi={project.status} en={project.statusEn ?? project.status} /></span>}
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
