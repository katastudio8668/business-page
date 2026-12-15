type Props = { index: string; label: string; title: string; description?: string };
export function SectionHeading({ index, label, title, description }: Props) {
  return <div className="section-heading"><div className="section-index"><span className="index-dot" aria-hidden="true" /> {index} / {label}</div><div className="section-heading-main"><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}
