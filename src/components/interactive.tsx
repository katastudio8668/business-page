"use client";

import { useEffect, useMemo, useRef, useState} from "react";
import { createPortal } from "react-dom";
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
      <div className="explorer-tabs" role="tablist" aria-label={lang === "en" ? "Explore products" : "Khám phá sản phẩm"} style={{ "--active": active } as React.CSSProperties}>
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
        <p className="explorer-eyebrow">{lang === "en" ? project.eyebrowEn : project.eyebrow}{project.status ? ` · ${(lang === "en" ? (project.statusEn ?? project.status) : project.status).toUpperCase()}` : ""}</p>
        <h3>{project.name}</h3>
        <p className="explorer-desc">{lang === "en" ? project.descriptionEn : project.description}</p>
        <ul className="explorer-features">
          {(lang === "en" ? project.featuresEn : project.features).map(feature => (
            <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>
          ))}
        </ul>
        <div className="explorer-foot">
          <div className="cap-tags">{project.stack.map((tag, i) => <span key={tag}>{lang === "en" ? (project.stackEn?.[i] ?? tag) : tag}</span>)}</div>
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
  { id: "saas", label: "Web app / SaaS", labelEn: "Web app / SaaS", weeks: 6, stack: "Next.js · NestJS · PostgreSQL", stackEn: "Next.js · NestJS · PostgreSQL" },
  { id: "digitize", label: "Số hóa quy trình", labelEn: "Digitize operations", weeks: 5, stack: "Dashboard · RBAC · Báo cáo", stackEn: "Dashboard · RBAC · Reports" },
  { id: "ai", label: "Sản phẩm AI", labelEn: "AI product", weeks: 6, stack: "AI workflow · MCP · Human review", stackEn: "AI workflow · MCP · Human review" },
  { id: "upgrade", label: "Nâng cấp hệ thống", labelEn: "Upgrade existing system", weeks: 4, stack: "Rà soát kiến trúc · Tối ưu hiệu năng", stackEn: "Architecture review · Performance tuning" },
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

  const brief = useMemo(() => lang === "en" ? [
    `Project type: ${type.labelEn}`,
    `Scale: ${scale.labelEn}`,
    `Features: ${chosen.map(item => item.labelEn).join(", ") || "None selected"}`,
    `Rough estimate: ${low}–${high} weeks`,
    `Suggested stack: ${type.stackEn}`,
  ].join("\n") : [
    `Loại dự án: ${type.label}`,
    `Quy mô: ${scale.label}`,
    `Tính năng: ${chosen.map(item => item.label).join(", ") || "Chưa chọn"}`,
    `Ước lượng sơ bộ: ${low}–${high} tuần`,
    `Stack đề xuất: ${type.stack}`,
  ].join("\n"), [lang, type, scale, chosen, low, high]);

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
        <p className="estimator-weeks" key={`${low}-${high}`}>{low}–{high}{" "}<span>{L("tuần", "weeks")}</span></p>
        <div className="complexity">
          <div className="complexity-head"><span>{L("Độ phức tạp", "Complexity")}</span><span>{complexity}/100</span></div>
          <div className="complexity-bar"><span style={{ width: `${complexity}%` }} /></div>
        </div>
        <p className="estimator-stack">{L("Stack đề xuất", "Suggested stack")}: <strong>{lang === "en" ? type.stackEn : type.stack}</strong></p>
        <pre className="estimator-brief">{brief}</pre>
        <div className="estimator-actions">
          <a className="button button-primary"
            href={`mailto:${site.email}?subject=${encodeURIComponent(L("Brief dự án — ", "Project brief — ") + L(type.label, type.labelEn))}&body=${encodeURIComponent(brief + L("\n\nMô tả thêm về bài toán của chúng tôi:\n", "\n\nMore about our problem:\n"))}`}>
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
          aria-label={lang === "en" ? "Search frequently asked questions" : "Tìm trong câu hỏi thường gặp"}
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
          <p className="faq-empty">{lang === "en" ? <>No answer for “{query}” yet. Send your question to <a href={`mailto:${site.email}`}>{site.email}</a>.</> : <>Chưa có câu trả lời cho “{query}”. Gửi câu hỏi qua <a href={`mailto:${site.email}`}>{site.email}</a> nhé.</>}</p>
        ) : null}
      </div>
    </div>
  );
}

export function RobotMascot() {
  const lang = useLang();
  const spriteRef = useRef<HTMLSpanElement>(null);
  const turnIndexRef = useRef(0);
  const [facing, setFacing] = useState(false);
  const [cord, setCord] = useState<"idle" | "grab" | "pull">("idle");
  const [cordPath, setCordPath] = useState("");
  useEffect(() => {
    const onHover = (e: Event) => setCord((e as CustomEvent<boolean>).detail ? "grab" : "idle");
    const onPull = () => { setCord("pull"); window.setTimeout(() => setCord("idle"), 950); };
    window.addEventListener("kata-cord-hover", onHover);
    window.addEventListener("kata-cord-pull", onPull);
    return () => { window.removeEventListener("kata-cord-hover", onHover); window.removeEventListener("kata-cord-pull", onPull); };
  }, []);
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const btn = document.querySelector(".theme-toggle-btn")?.getBoundingClientRect();
      const desk = document.querySelector(".hero-robot .robot-button")?.getBoundingClientRect();
      if (btn && desk && desk.bottom > 0 && desk.top < innerHeight) {
        const x1 = btn.left + btn.width / 2, y1 = btn.bottom - 2;
        // Hand anchor per seated frame: back frame hand/armrest, front frame
        // right hand on the armrest. Never the ankle/foot area.
        const hx = facing ? 0.68 : 0.78;
        const hy = (facing ? 0.60 : 0.52) + (cord === "pull" ? 0.02 : 0);
        const x2 = desk.left + desk.width * hx, y2 = desk.top + desk.height * hy;
        const bow = cord === "idle" ? 54 : 18;
        setCordPath(`M ${x1} ${y1} C ${x1 + bow} ${y1 + 110}, ${x2 + bow + 34} ${y2 - 150}, ${x2} ${y2}`);
      } else setCordPath("");
    };
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    draw();
    const settle = window.setTimeout(draw, 820);
    window.addEventListener("resize", schedule); window.addEventListener("scroll", schedule, { passive: true });
    return () => { cancelAnimationFrame(raf); window.clearTimeout(settle); window.removeEventListener("resize", schedule); window.removeEventListener("scroll", schedule); };
  }, [cord, facing]);
  // Calm posture: frame 0 is back-to-viewer, face into the computer,
  // hands on the keyboard. Hover plays all 16 seated turn frames
  // (back -> side -> three-quarter -> front, still, no waving) with
  // ease-in-out frame timing; leaving reverses the same sequence so the
  // face returns into the computer before work resumes.
  useEffect(() => {
    const last = 15;
    const target = facing ? last : 0;
    const show = (frame: number) => {
      turnIndexRef.current = frame;
      if (spriteRef.current) spriteRef.current.style.backgroundPosition = `${(frame % 4) * (100 / 3)}% ${Math.floor(frame / 4) * (100 / 3)}%`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(target); return; }
    const from = turnIndexRef.current;
    if (from === target) return;
    const duration = 1150 * (Math.abs(target - from) / last);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      show(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [facing]);
  return (<>
    <span className="ws-scene" aria-hidden="true">
      <span className="ws-item ws-desk" /><span className="ws-item ws-monitor-main" />
      <span className="ws-item ws-monitor-vertical" /><span className="ws-item ws-cpu" />
      <span className="ws-item ws-macbook" /><span className="ws-item ws-phone" />
      <span className="ws-item ws-lamp" /><span className="ws-item ws-plant" />
      <span className="ws-item ws-keyboard" /><span className="ws-item ws-mouse" />
    <span className={`hero-robot${facing ? " is-facing" : ""}${cord !== "idle" ? ` is-cord-${cord}` : ""}`}>
      {cordPath ? createPortal(<svg className={`theme-cord is-${cord}`} aria-hidden="true"><path className="cord-shadow" d={cordPath} /><path className="cord-core" d={cordPath} /><path className="cord-braid-a" d={cordPath} /><path className="cord-braid-b" d={cordPath} /><g className="cord-handle" transform={`translate(${cordPath.split(" ").at(-2)} ${cordPath.split(" ").at(-1)}) rotate(24)`}><rect x="-3.5" y="-2" width="7" height="18" rx="3.5" /><circle cx="0" cy="0" r="3.2" /></g></svg>, document.body) : null}
      <button type="button" className="robot-button" onMouseEnter={() => setFacing(true)} onMouseLeave={() => setFacing(false)} onFocus={() => setFacing(true)} onBlur={() => setFacing(false)}
        aria-label={lang === "en" ? "KATA Robo seated at its desk, hover to turn the chair" : "KATA Robo ngồi làm việc, di chuột để quay ghế"}>
        <span ref={spriteRef} className="robot-sprite desk-sprite" role="img" aria-label="KATA Robo" style={{ backgroundPosition: "0% 0%" }} />
      </button>
    </span>
    </span></>
  );
}
