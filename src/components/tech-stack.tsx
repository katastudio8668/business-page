import type { CSSProperties } from "react";
import { Bot, Cable, CloudUpload, Network } from "lucide-react";
import { tech } from "@/data/portfolio";

const conceptIcons = {
  "REST APIs": Cable,
  "AI workflows": Bot,
  MCP: Network,
  "Cloud Deployment": CloudUpload,
} as const;

/**
 * Technology wall: official brand marks (Simple Icons CDN, brand colours)
 * for named products; Lucide glyphs for the four concepts that have no
 * single brand logo. Labels stay small under each mark.
 */
export function TechStack() {
  return (
    <ul className="tech-wall">
      {tech.map(item => {
        const ConceptIcon = item.slug ? null : conceptIcons[item.name as keyof typeof conceptIcons];
        return (
          <li
            className="tech-tile"
            data-kata-aos="zoom-in"
            key={item.name}
            style={{ "--tech-color": item.color } as CSSProperties}
          >
            <span className="tech-mark" aria-hidden="true">
              {item.slug ? (
                // eslint-disable-next-line @next/next/no-img-element -- tiny brand SVG from CDN; next/image optimization quota is avoided site-wide
                <img
                  className={item.slug === "nextdotjs" ? "tech-brand tech-brand-next" : "tech-brand"}
                  src={`https://cdn.simpleicons.org/${item.slug}/${item.color.slice(1)}`}
                  alt=""
                  width={46}
                  height={46}
                  loading="lazy"
                  decoding="async"
                />
              ) : ConceptIcon ? (
                <ConceptIcon className="tech-concept" size={42} strokeWidth={1.45} />
              ) : null}
            </span>
            <span className="tech-name">{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
