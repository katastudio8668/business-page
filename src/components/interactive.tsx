"use client";

import { useEffect, useMemo, useRef, useState} from "react";
import { ArrowUpRight, Check, Copy, Plus, Search } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { site } from "@/config/site";
import { useLang } from "@/components/preferences";
import { DeskProp, KeyboardProp, LampProp, MacbookProp, MonitorMainProp, MonitorVerticalProp, MouseProp, PcProp, PhoneProp } from "@/components/hero-props";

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
  const spriteNextRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef(0);
  const robotHoverRef = useRef(false);
  const [facing, setFacing] = useState(false);
  const [remote, setRemote] = useState<"idle" | "aim" | "press">("idle");
  const [eyes, setEyes] = useState<"" | "blink" | "half" | "happy">("");
  // Theme button hover/click: robot turns out, raises the remote toward
  // the button and presses it. No cord.
  useEffect(() => {
    const onHover = (e: Event) => {
      const on = (e as CustomEvent<boolean>).detail;
      setRemote(prev => (prev === "press" ? prev : on ? "aim" : "idle"));
      setFacing(on || robotHoverRef.current);
    };
    const onPress = () => {
      setFacing(true); setRemote("press");
      window.setTimeout(() => setRemote("aim"), 1450);
    };
    window.addEventListener("kata-remote-hover", onHover);
    window.addEventListener("kata-remote-press", onPress);
    return () => { window.removeEventListener("kata-remote-hover", onHover); window.removeEventListener("kata-remote-press", onPress); };
  }, []);
  // 2D anime turn (6x4 sheet), crossfaded continuously between poses.
  // Curated monotonic sequence: duplicate profile poses (6, 7) and the
  // chair-flipped poses (16, 17, chair back jumps to the other side)
  // are skipped so the chair turns one way without dwell or flipping.
  // First pose faces the computer, last faces the viewer, seated still.
  // Leaving reverses the same interpolated chain.
  useEffect(() => {
    const sequence = [0, 1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 18, 19, 20, 21, 22, 23];
    const last = sequence.length - 1;
    const target = facing ? last : 0;
    const pos = (index: number) => {
      const frame = sequence[Math.max(0, Math.min(last, index))];
      return `${(frame % 6) * 20}% ${Math.floor(frame / 6) * (100 / 3)}%`;
    };
    const show = (value: number) => {
      frameRef.current = value;
      const base = Math.max(0, Math.min(last, Math.floor(value)));
      const next = Math.max(0, Math.min(last, Math.ceil(value)));
      const mix = next === base ? 0 : value - base;
      // Opacity goes through a CSS variable: a legacy
      // `opacity:1 !important` rule would otherwise override inline
      // opacity and kill the crossfade, making frames jump discretely.
      if (spriteRef.current) {
        spriteRef.current.style.backgroundPosition = pos(base);
        spriteRef.current.style.setProperty("--frame-opacity", String(1 - mix));
      }
      if (spriteNextRef.current) {
        spriteNextRef.current.style.backgroundPosition = pos(next);
        spriteNextRef.current.style.setProperty("--frame-opacity", String(mix));
      }
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(target); return; }
    const from = frameRef.current;
    if (from === target) return;
    const duration = 950 * (Math.abs(target - from) / last);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smoothstep (peak speed 1.5x average): gentle settle without
      // the mid-turn rush that made poses strobe past.
      const eased = t * t * (3 - 2 * t);
      show(from + (target - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [facing]);
  // Random blink / half-open / happy eyes, only while facing front.
  // Blinks repeat in occasional double/triple bursts, not a single blink.
  useEffect(() => {
    if (!facing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms);
      timers.add(id);
    };
    const blinkBurst = (done: () => void) => {
      const count = Math.random() < 0.42 ? (Math.random() < 0.35 ? 3 : 2) : 1;
      let at = 0;
      for (let i = 0; i < count; i++) {
        later(() => setEyes("blink"), at);
        later(() => setEyes(""), at + 150);
        at += 300;
      }
      later(done, at + 120);
    };
    const loop = () => {
      later(() => {
        const roll = Math.random();
        if (roll < 0.68) { blinkBurst(loop); return; }
        setEyes(roll < 0.88 ? "half" : "happy");
        later(() => { setEyes(""); loop(); }, 900);
      }, 1500 + Math.random() * 2600);
    };
    later(() => blinkBurst(loop), 1300);
    return () => { alive = false; timers.forEach(id => window.clearTimeout(id)); };
  }, [facing]);
  const enter = () => { robotHoverRef.current = true; setFacing(true); };
  const leave = () => { robotHoverRef.current = false; if (remote === "idle") setFacing(false); };
  return (
    <span className="ws-scene">
      <span className="ws-item ws-plant" aria-hidden="true" />
      <span className="ws-item ws-desk" aria-hidden="true"><DeskProp /></span>
      <span className="ws-item ws-lamp" aria-hidden="true"><LampProp /></span>
      <span className="ws-item ws-monitor-main" aria-hidden="true"><MonitorMainProp /><span className="screen screen-billing">
        <span className="bill-side"><b className="bill-logo">K</b><i /><i /><i className="on" /><i /><i /><i /></span>
        <span className="bill-main">
          <span className="bill-head"><b>{lang === "en" ? "Service plans" : "Gói dịch vụ"}</b><em>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</em></span>
          <span className="bill-cards"><i className="bill-card"><small>{lang === "en" ? "Basic" : "Cơ bản"}</small><b>$19<small>{lang === "en" ? "/mo" : "/tháng"}</small></b><u /></i><i className="bill-card current"><small>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</small><b>$39<small>{lang === "en" ? "/mo" : "/tháng"}</small></b><u /></i><i className="bill-card"><small>{lang === "en" ? "Business" : "Doanh nghiệp"}</small><b>$69<small>{lang === "en" ? "/mo" : "/tháng"}</small></b><u /></i></span>
          <span className="bill-table"><i className="bill-row head"><b>{lang === "en" ? "Payment history" : "Lịch sử thanh toán"}</b><b>{lang === "en" ? "Period" : "Kỳ"}</b><b>{lang === "en" ? "Status" : "Trạng thái"}</b></i><i className="bill-row"><b>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</b><b>{lang === "en" ? "This month" : "Tháng này"}</b><em className="paid">{lang === "en" ? "Paid" : "Đã thanh toán"}</em></i><i className="bill-row"><b>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</b><b>{lang === "en" ? "Last month" : "Tháng trước"}</b><em className="paid">{lang === "en" ? "Paid" : "Đã thanh toán"}</em></i></span>
        </span>
      </span></span>
      <span className="ws-item ws-monitor-vertical" aria-hidden="true"><MonitorVerticalProp /><span className="screen screen-billing-v">
        <span className="billv-head"><b className="bill-logo">K</b><b>{lang === "en" ? "Service plans" : "Gói dịch vụ"}</b></span>
        <i className="billv-plan"><small>{lang === "en" ? "Current plan" : "Gói hiện tại"}</small><b>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</b><strong>$39<small>{lang === "en" ? "/mo" : "/tháng"}</small></strong><u /></i>
        <span className="billv-prices"><i><b>{lang === "en" ? "Basic" : "Cơ bản"}</b><em>$19{lang === "en" ? "/mo" : "/tháng"}</em></i><i className="current"><b>{lang === "en" ? "Professional" : "Chuyên nghiệp"}</b><em>$39{lang === "en" ? "/mo" : "/tháng"}</em></i><i><b>{lang === "en" ? "Business" : "Doanh nghiệp"}</b><em>$69{lang === "en" ? "/mo" : "/tháng"}</em></i></span>
        <span className="billv-list"><i><b>{lang === "en" ? "Payment history" : "Lịch sử thanh toán"}</b><em className="paid">{lang === "en" ? "Paid" : "Đã thanh toán"}</em></i><i><b>{lang === "en" ? "Next period" : "Kỳ tiếp theo"}</b><em className="due">{lang === "en" ? "Upcoming" : "Sắp tới"}</em></i></span>
        <i className="billv-btn">{lang === "en" ? "Manage plan" : "Quản lý gói"}</i>
      </span></span>
      <span className="ws-item ws-cpu" aria-hidden="true"><PcProp /></span>
      <span className="ws-item ws-macbook" aria-hidden="true"><MacbookProp /><span className="screen screen-terminal screen-laptop-code"><i>const kata = build()</i><i>await deploy(&quot;prod&quot;)</i><i>tests ✓ 16/16</i><i>ship(it)</i></span></span>
      <span className="ws-item ws-phone" aria-hidden="true"><PhoneProp /><span className="screen screen-dash"><i /><b /><b /><b /></span></span>
      <span className="ws-item ws-keyboard" aria-hidden="true"><KeyboardProp /></span>
      <span className="ws-item ws-mouse" aria-hidden="true"><MouseProp /></span>
      <span className={`hero-robot${facing ? " is-facing" : ""}${remote !== "idle" ? ` is-remote-${remote}` : ""}${facing && eyes ? ` eyes-${eyes}` : ""}`}>
        <button type="button" className="robot-button" onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave}
          aria-label={lang === "en" ? "KATA Robo seated at its desk, hover to turn the chair" : "KATA Robo ngồi làm việc, di chuột để quay ghế"}>
          <span className="robot-sprite-stack">
            <span ref={spriteRef} className="robot-sprite desk-sprite" role="img" aria-label="KATA Robo" style={{ backgroundPosition: "0% 0%" }} />
            <span ref={spriteNextRef} className="robot-sprite desk-sprite desk-sprite-next" aria-hidden="true" style={{ backgroundPosition: "0% 0%", opacity: 0 }} />
          </span>
          <span className="robot-eyelid eyelid-left" aria-hidden="true" />
          <span className="robot-eyelid eyelid-right" aria-hidden="true" />
          <span className="robot-remote" aria-hidden="true"><span className="remote-signal" /></span>
        </button>
      </span>
    </span>
  );
}
