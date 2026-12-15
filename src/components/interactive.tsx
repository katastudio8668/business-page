"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Plus, Search } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { site } from "@/config/site";

/* ---------- Product explorer (tabs) ---------- */
export function ProductExplorer({ projects }: { projects: readonly Project[] }) {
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
        <p className="explorer-desc">{project.description}</p>
        <ul className="explorer-features">
          {project.features.map(feature => (
            <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
          ))}
        </ul>
        <div className="explorer-foot">
          <div className="cap-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          {project.href ? (
            <a className="button button-primary" href={project.href} target="_blank" rel="noopener noreferrer">
              Mở sản phẩm <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------- Project estimator + brief builder ---------- */
const projectTypes = [
  { id: "saas", label: "Web app / SaaS", weeks: 6, stack: "Next.js · NestJS · PostgreSQL" },
  { id: "digitize", label: "Số hóa quy trình", weeks: 5, stack: "Dashboard · RBAC · Báo cáo" },
  { id: "ai", label: "Sản phẩm AI", weeks: 6, stack: "AI workflow · MCP · Human review" },
  { id: "upgrade", label: "Nâng cấp hệ thống", weeks: 4, stack: "Rà soát kiến trúc · Tối ưu hiệu năng" },
] as const;
const featureOptions = [
  { id: "auth", label: "Đăng nhập & phân quyền", weeks: 1 },
  { id: "dashboard", label: "Dashboard & báo cáo", weeks: 2 },
  { id: "payment", label: "Thanh toán trực tuyến", weeks: 2 },
  { id: "integration", label: "Tích hợp API / ERP", weeks: 2 },
  { id: "ai", label: "AI workflow", weeks: 3 },
  { id: "mobile", label: "Ứng dụng mobile", weeks: 4 },
  { id: "branch", label: "Đa chi nhánh", weeks: 2 },
  { id: "i18n", label: "Đa ngôn ngữ", weeks: 1 },
] as const;
const scales = [
  { id: "mvp", label: "MVP kiểm chứng", factor: 0.7 },
  { id: "standard", label: "Bản chuẩn vận hành", factor: 1 },
  { id: "scale", label: "Quy mô mở rộng", factor: 1.5 },
] as const;

export function Estimator() {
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
          <legend>Loại dự án</legend>
          <div className="choice-row">
            {projectTypes.map(item => (
              <button key={item.id} type="button" aria-pressed={typeId === item.id}
                className={typeId === item.id ? "choice is-active" : "choice"}
                onClick={() => setTypeId(item.id)}>{item.label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Tính năng cần có</legend>
          <div className="choice-row">
            {featureOptions.map(item => (
              <button key={item.id} type="button" aria-pressed={selected.has(item.id)}
                className={selected.has(item.id) ? "choice is-active" : "choice"}
                onClick={() => toggle(item.id)}>
                {selected.has(item.id) ? <Check size={14} aria-hidden="true" /> : null}{item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Quy mô</legend>
          <div className="choice-row">
            {scales.map(item => (
              <button key={item.id} type="button" aria-pressed={scaleId === item.id}
                className={scaleId === item.id ? "choice is-active" : "choice"}
                onClick={() => setScaleId(item.id)}>{item.label}</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="estimator-result" aria-live="polite">
        <p className="estimator-label">ƯỚC LƯỢNG SƠ BỘ</p>
        <p className="estimator-weeks">{low}–{high}<span> tuần</span></p>
        <div className="complexity">
          <div className="complexity-head"><span>Độ phức tạp</span><span>{complexity}/100</span></div>
          <div className="complexity-bar"><span style={{ width: `${complexity}%` }} /></div>
        </div>
        <p className="estimator-stack">Stack đề xuất: <strong>{type.stack}</strong></p>
        <pre className="estimator-brief">{brief}</pre>
        <div className="estimator-actions">
          <a className="button button-primary"
            href={`mailto:${site.email}?subject=${encodeURIComponent("Brief dự án — " + type.label)}&body=${encodeURIComponent(brief + "\n\nMô tả thêm về bài toán của chúng tôi:\n")}`}>
            Gửi brief này <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" />
          </a>
          <button className="button button-quiet" type="button"
            onClick={() => { void navigator.clipboard?.writeText(brief); setCopied(true); }}>
            <Copy size={15} aria-hidden="true" /> {copied ? "Đã sao chép" : "Sao chép brief"}
          </button>
        </div>
        <p className="estimator-note">Ước lượng tham khảo để bắt đầu trao đổi — phạm vi và chi phí chính xác được chốt sau bước tìm hiểu bài toán.</p>
      </div>
    </div>
  );
}

/* ---------- FAQ search ---------- */
export function FaqSearch({ faqs }: { faqs: readonly { question: string; answer: string }[] }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? faqs.filter(item => `${item.question} ${item.answer}`.toLowerCase().includes(normalized))
    : faqs;
  return (
    <div>
      <label className="faq-search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Tìm câu hỏi: chi phí, AI, bàn giao…"
          aria-label="Tìm trong câu hỏi thường gặp"
        />
        <span aria-live="polite">{visible.length}/{faqs.length}</span>
      </label>
      <div className="faq-list">
        {visible.map(item => (
          <details className="faq-item" key={item.question} open={normalized.length > 0}>
            <summary>{item.question}<span aria-hidden="true"><Plus size={26} /></span></summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {visible.length === 0 ? (
          <p className="faq-empty">Chưa có câu trả lời cho “{query}”. Gửi câu hỏi qua <a href={`mailto:${site.email}`}>{site.email}</a> nhé.</p>
        ) : null}
      </div>
    </div>
  );
}
