import { T } from "@/components/preferences";

type Props = { id?: string; index: string; label: string; labelEn?: string; title: string; titleEn?: string; description?: string; descriptionEn?: string; aos?: string };
export function SectionHeading({ id, index, label, labelEn, title, titleEn, description, descriptionEn, aos = "fade-up" }: Props) {
  return (
    <div className="section-heading" data-kata-aos={aos}>
      <div className="section-index"><span className="index-dot" aria-hidden="true" /> {index} / {labelEn ? <T vi={label} en={labelEn} /> : label}</div>
      <div className="section-heading-main">
        <h2 id={id}>{titleEn ? <T vi={title} en={titleEn} /> : title}</h2>
        {description && <p>{descriptionEn ? <T vi={description} en={descriptionEn} /> : description}</p>}
      </div>
    </div>
  );
}
