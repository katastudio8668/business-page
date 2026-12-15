"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus, Search } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { site } from "@/config/site";
import { useLang } from "@/components/preferences";

/* ---------- Product explorer (tabs) ---------- */
export function ProductExplorer({ projects }: { projects: readonly Project[] }) {
  const lang = useLang();
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <div className="explorer">
      <div className="explorer-tabs" role="tablist" aria-label="Khám phá sản phẩm" style={{ "--active": active } as React.CSSProperties}>
        <span className="explorer-indicator" aria-hidden="true" />
        {projects.map((item, index) => (
          <button
            key={item.number}
            role="tab"
            aria-selected={index === active}
            className={index === active ? "explorer-tab is-active" : "explorer-tab"}
            onClick={() => setActive(index)}
            type="button"
          >
            <span>{item.number}</span>{item.name}
          </button>
        ))}
      </div>
      <div className="explorer-panel" role="tabpanel" key={project.number}>
        <p className="explorer-eyebrow">{project.eyebrow}{project.status ? ` · ${project.status.toUpperCase()}` : ""}</p>
        <h3>{project.name}</h3>
        <p className="explorer-desc">{lang === "en" ? project.descriptionEn : project.description}</p>
        <ul className="explorer-features">
          {project.features.map(feature => (
            <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
          ))}
        </ul>
        <div className="explorer-foot">
          <div className="cap-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          {project.href ? (
            <a className="button button-primary" href={project.href} target="_blank" rel="noopener noreferrer">
              {lang === "en" ? "Open product" : "Mở sản phẩm"} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------- Project estimator + brief builder ---------- */
const projectTypes = [
  { id: "saas", label: "Web app / SaaS", labelEn: "Web app / SaaS", weeks: 6, stack: "Next.js · NestJS · PostgreSQL" },
  { id: "digitize", label: "Số hóa quy trình", labelEn: "Digitize operations", weeks: 5, stack: "Dashboard · RBAC · Báo cáo" },
  { id: "ai", label: "Sản phẩm AI", labelEn: "AI product", weeks: 6, stack: "AI workflow · MCP · Human review" },
  { id: "upgrade", label: "Nâng cấp hệ thống", labelEn: "Upgrade existing system", weeks: 4, stack: "Rà soát kiến trúc · Tối ưu hiệu năng" },
] as const;
const featureOptions = [
  { id: "auth", label: "Đăng nhập & phân quyền", labelEn: "Auth & roles", weeks: 1 },
  { id: "dashboard", label: "Dashboard & báo cáo", labelEn: "Dashboard & reports", weeks: 2 },
  { id: "payment", label: "Thanh toán trực tuyến", labelEn: "Online payments", weeks: 2 },
  { id: "integration", label: "Tích hợp API / ERP", labelEn: "API / ERP integration", weeks: 2 },
  { id: "ai", label: "AI workflow", labelEn: "AI workflow", weeks: 3 },
  { id: "mobile", label: "Ứng dụng mobile", labelEn: "Mobile app", weeks: 4 },
  { id: "branch", label: "Đa chi nhánh", labelEn: "Multi-branch", weeks: 2 },
  { id: "i18n", label: "Đa ngôn ngữ", labelEn: "Multi-language", weeks: 1 },
] as const;
const scales = [
  { id: "mvp", label: "MVP kiểm chứng", labelEn: "MVP validation", factor: 0.7 },
  { id: "standard", label: "Bản chuẩn vận hành", labelEn: "Production-ready", factor: 1 },
  { id: "scale", label: "Quy mô mở rộng", labelEn: "At scale", factor: 1.5 },
] as const;

export function Estimator() {
  const lang = useLang();
  const L = (vi: string, en: string) => (lang === "en" ? en : vi);
  const [typeId, setTypeId] = useState<string>("saas");
  const [scaleId, setScaleId] = useState<string>("standard");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["auth", "dashboard"]));
  const [copied, setCopied] = useState(false);

  const type = projectTypes.find(item => item.id === typeId) ?? projectTypes[0];
  const scale = scales.find(item => item.id === scaleId) ?? scales[1];
  const chosen = featureOptions.filter(item => selected.has(item.id));
  const rawWeeks = (type.weeks + chosen.reduce((sum, item) => sum + item.weeks, 0)) * scale.factor;
  const low = Math.max(2, Math.round(rawWeeks * 0.85));
  const high = Math.max(low + 1, Math.round(rawWeeks * 1.2));
  const complexity = Math.min(100, Math.round((chosen.length / featureOptions.length) * 70 + scale.factor * 20));

  const brief = useMemo(() => [
    `Loại dự án: ${type.label}`,
    `Quy mô: ${scale.label}`,
    `Tính năng: ${chosen.map(item => item.label).join(", ") || "Chưa chọn"}`,
    `Ước lượng sơ bộ: ${low}–${high} tuần`,
    `Stack đề xuất: ${type.stack}`,
  ].join("\n"), [type, scale, chosen, low, high]);

  const toggle = (id: string) => setSelected(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="estimator">
      <div className="estimator-controls">
        <fieldset>
          <legend>{L("Loại dự án", "Project type")}</legend>
          <div className="choice-row">
            {projectTypes.map(item => (
              <button key={item.id} type="button" aria-pressed={typeId === item.id}
                className={typeId === item.id ? "choice is-active" : "choice"}
                onClick={() => setTypeId(item.id)}>{L(item.label, item.labelEn)}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{L("Tính năng cần có", "Features")}</legend>
          <div className="choice-row">
            {featureOptions.map(item => (
              <button key={item.id} type="button" aria-pressed={selected.has(item.id)}
                className={selected.has(item.id) ? "choice is-active" : "choice"}
                onClick={() => toggle(item.id)}>
                {selected.has(item.id) ? <Check size={14} aria-hidden="true" /> : null}{L(item.label, item.labelEn)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{L("Quy mô", "Scale")}</legend>
          <div className="choice-row">
            {scales.map(item => (
              <button key={item.id} type="button" aria-pressed={scaleId === item.id}
                className={scaleId === item.id ? "choice is-active" : "choice"}
                onClick={() => setScaleId(item.id)}>{L(item.label, item.labelEn)}</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="estimator-result" aria-live="polite">
        <p className="estimator-label">{L("ƯỚC LƯỢNG SƠ BỘ", "ROUGH ESTIMATE")}</p>
        <p className="estimator-weeks" key={`${low}-${high}`}>{low}–{high}<span> {L("tuần", "weeks")}</span></p>
        <div className="complexity">
          <div className="complexity-head"><span>{L("Độ phức tạp", "Complexity")}</span><span>{complexity}/100</span></div>
          <div className="complexity-bar"><span style={{ width: `${complexity}%` }} /></div>
        </div>
        <p className="estimator-stack">{L("Stack đề xuất", "Suggested stack")}: <strong>{type.stack}</strong></p>
        <pre className="estimator-brief">{brief}</pre>
        <div className="estimator-actions">
          <a className="button button-primary"
            href={`mailto:${site.email}?subject=${encodeURIComponent("Brief dự án — " + type.label)}&body=${encodeURIComponent(brief + "\n\nMô tả thêm về bài toán của chúng tôi:\n")}`}>
            {L("Gửi brief này", "Send this brief")} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" />
          </a>
          <button className="button button-quiet" type="button"
            onClick={() => { void navigator.clipboard?.writeText(brief); setCopied(true); }}>
            <Copy size={15} aria-hidden="true" /> {copied ? L("Đã sao chép", "Copied") : L("Sao chép brief", "Copy brief")}
          </button>
        </div>
        <p className="estimator-note">{L("Ước lượng tham khảo để bắt đầu trao đổi — phạm vi và chi phí chính xác được chốt sau bước tìm hiểu bài toán.", "A rough estimate to start the conversation — exact scope and cost are confirmed after discovery.")}</p>
      </div>
    </div>
  );
}

/* ---------- FAQ search ---------- */
export function FaqSearch({ faqs }: { faqs: readonly { question: string; answer: string; questionEn?: string; answerEn?: string }[] }) {
  const lang = useLang();
  const [query, setQuery] = useState("");
  const fold = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const normalized = fold(query.trim());
  const visible = normalized
    ? faqs.filter(item => fold(`${item.question} ${item.answer} ${item.questionEn ?? ""} ${item.answerEn ?? ""}`).includes(normalized))
    : faqs;
  return (
    <div>
      <label className="faq-search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={lang === "en" ? "Search: cost, AI, handover…" : "Tìm câu hỏi: chi phí, AI, bàn giao…"}
          aria-label="Tìm trong câu hỏi thường gặp"
        />
        <span aria-live="polite">{visible.length}/{faqs.length}</span>
      </label>
      <div className="faq-list">
        {visible.map(item => (
          <details className="faq-item" key={item.question} open={normalized.length > 0}>
            <summary>{lang === "en" && item.questionEn ? item.questionEn : item.question}<span aria-hidden="true"><Plus size={26} /></span></summary>
            <p>{lang === "en" && item.answerEn ? item.answerEn : item.answer}</p>
          </details>
        ))}
        {visible.length === 0 ? (
          <p className="faq-empty">Chưa có câu trả lời cho “{query}”. Gửi câu hỏi qua <a href={`mailto:${site.email}`}>{site.email}</a> nhé.</p>
        ) : null}
      </div>
    </div>
  );
}

const robotMessages = [
  { vi: "Từ logo KATA, mình biến thành robo suy tưởng…", en: "From the KATA logo, I become a contemplative robot…" },
  { vi: "Ý tưởng lóe sáng rồi! ✨", en: "An idea just sparked! ✨" },
  { vi: "Mình gấp lại thành logo nhé — bấm để biến hình", en: "Folding back into the logo — click to transform" },
];
const thoughtIdeas = ["SaaS", "AI", "MCP", "KATA", "✦"];
type RobotPhase = "transform" | "contemplate" | "celebrate" | "fold" | "logo";

export function RobotMascot() {
  const lang = useLang();
  const [frame, setFrame] = useState(0);
  const [phase, setPhase] = useState<RobotPhase>("transform");
  const [idea, setIdea] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIdea(current => (current + 1) % thoughtIdeas.length), 2400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sequences: Record<RobotPhase, { frames: number[]; interval: number; next?: RobotPhase }> = {
      transform: { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], interval: 240, next: "contemplate" },
      contemplate: { frames: [12, 13, 14, 15, 16, 17, 16, 15, 14, 13], interval: 900 },
      celebrate: { frames: [18, 19, 20, 21, 22, 23], interval: 420, next: "contemplate" },
      fold: { frames: [24, 25, 26, 27, 28, 29], interval: 360, next: "logo" },
      logo: { frames: [29], interval: 1000 },
    };
    const sequence = sequences[phase];
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      if (index >= sequence.frames.length) {
        if (sequence.next) { window.clearInterval(timer); setPhase(sequence.next); }
        else { index = 0; setFrame(sequence.frames[0]); }
      } else setFrame(sequence.frames[index]);
    }, sequence.interval);
    return () => window.clearInterval(timer);
  }, [phase]);

  const interact = () => {
    if (phase === "contemplate") setPhase("celebrate");
    else if (phase === "logo") setPhase("transform");
    else if (phase === "celebrate") setPhase("fold");
  };
  const messageIndex = phase === "logo" || phase === "fold" ? 2 : phase === "celebrate" ? 1 : 0;
  const col = frame % 6;
  const row = Math.floor(frame / 6);

  return (
    <span className="hero-robot" data-phase={phase} data-depth="0.03">
      {phase === "contemplate" && <span className="robot-thought" aria-hidden="true"><span key={idea}>{thoughtIdeas[idea]}</span></span>}
      <span className="robot-bubble" role="status">{robotMessages[messageIndex][lang]}</span>
      <button type="button" className="robot-button" onClick={interact}
        aria-label={lang === "en" ? "Interact with KATA Robo" : "Tương tác với KATA Robo"}>
        <span className="robot-sprite" role="img" aria-label="KATA Robo"
          style={{ backgroundPosition: `${col * 20}% ${row * 25}%` }} />
      </button>
      <span className="robot-ring" aria-hidden="true" />
    </span>
  );
}
