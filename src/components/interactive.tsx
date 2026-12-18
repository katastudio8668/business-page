"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, BarChart3, Bot, Building2, Check, Copy, CreditCard, Gauge, Globe, KeyRound, Languages, LayoutDashboard, PlugZap, Plus, Rocket, Search, Smartphone, Workflow, Wrench, X } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/components/preferences";
import { DeskProp, KeyboardProp, LampProp, MacbookProp, MonitorMainProp, MonitorVerticalProp, MouseProp, PcProp, PhoneProp } from "@/components/hero-props";

/* ---------- Project estimator + brief builder ---------- */
const projectTypes = [
  { id: "saas", icon: LayoutDashboard, label: "Web app / SaaS", labelEn: "Web app / SaaS", weeks: 6, stack: "Next.js · NestJS · PostgreSQL", stackEn: "Next.js · NestJS · PostgreSQL" },
  { id: "digitize", icon: Workflow, label: "Số hóa quy trình", labelEn: "Digitize operations", weeks: 5, stack: "Dashboard · RBAC · Báo cáo", stackEn: "Dashboard · RBAC · Reports" },
  { id: "ai", icon: Bot, label: "Sản phẩm AI", labelEn: "AI product", weeks: 6, stack: "AI workflow · MCP · Human review", stackEn: "AI workflow · MCP · Human review" },
  { id: "upgrade", icon: Wrench, label: "Nâng cấp hệ thống", labelEn: "Upgrade existing system", weeks: 4, stack: "Rà soát kiến trúc · Tối ưu hiệu năng", stackEn: "Architecture review · Performance tuning" },
] as const;
const featureOptions = [
  { id: "auth", icon: KeyRound, label: "Đăng nhập · quyền", labelEn: "Auth · roles", weeks: 1 },
  { id: "dashboard", icon: BarChart3, label: "Dashboard · báo cáo", labelEn: "Dashboard · reports", weeks: 2 },
  { id: "payment", icon: CreditCard, label: "Thanh toán", labelEn: "Payments", weeks: 2 },
  { id: "integration", icon: PlugZap, label: "Tích hợp API / ERP", labelEn: "API / ERP integration", weeks: 2 },
  { id: "ai", icon: Bot, label: "AI workflow", labelEn: "AI workflow", weeks: 3 },
  { id: "mobile", icon: Smartphone, label: "Mobile app", labelEn: "Mobile app", weeks: 4 },
  { id: "branch", icon: Building2, label: "Đa chi nhánh", labelEn: "Multi-branch", weeks: 2 },
  { id: "i18n", icon: Languages, label: "Đa ngôn ngữ", labelEn: "Multi-language", weeks: 1 },
] as const;
/* Review overhead on top of AI-assisted build time. An MVP trims scope
   and keeps review light so it ships super fast; production-ready and
   at-scale builds deliberately spend much longer on careful code review,
   testing and hardening, so their estimates jump well past the MVP. */
const scales = [
  { id: "mvp", icon: Rocket, label: "MVP kiểm chứng", labelEn: "MVP validation", reviewFactor: 0.55, complexityBonus: 5 },
  { id: "standard", icon: Gauge, label: "Bản chuẩn vận hành", labelEn: "Production-ready", reviewFactor: 2, complexityBonus: 15 },
  { id: "scale", icon: Globe, label: "Quy mô mở rộng", labelEn: "At scale", reviewFactor: 3, complexityBonus: 25 },
] as const;

/* Single-select groups use a segmented track: one gold thumb is measured
   from the real active button and glides (with a slight stretch) to the
   next choice — the modern iOS/Linear pattern — instead of separate pills
   flashing on and off. Measurement keeps it correct across label lengths,
   language switches, wrapping rows and resizes. */
type SegmentOption = { id: string; label: string; icon: typeof Bot };
function Segmented({ options, value, onChange, ariaLabel, className }: {
  options: readonly SegmentOption[]; value: string; onChange: (id: string) => void;
  ariaLabel: string; className: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const [thumb, setThumb] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  useEffect(() => {
    const track = trackRef.current;
    const active = buttonRefs.current.get(value);
    if (!track || !active) return;
    const measure = () => setThumb({
      left: active.offsetLeft, top: active.offsetTop,
      width: active.offsetWidth, height: active.offsetHeight,
    });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value, options]);
  return (
    <div ref={trackRef} className={`segmented ${className}${thumb ? " is-ready" : ""}`} role="radiogroup" aria-label={ariaLabel}>
      <span className="segmented-thumb" aria-hidden="true" style={thumb ? {
        width: thumb.width, height: thumb.height,
        transform: `translate(${thumb.left}px, ${thumb.top}px)`,
      } : undefined} />
      {options.map(item => {
        const Icon = item.icon;
        return (
          <button key={item.id} type="button" role="radio" aria-checked={value === item.id}
            tabIndex={value === item.id ? 0 : -1}
            ref={node => { if (node) buttonRefs.current.set(item.id, node); else buttonRefs.current.delete(item.id); }}
            className={value === item.id ? "choice segment is-active" : "choice segment"}
            onKeyDown={event => {
              const index = options.findIndex(option => option.id === item.id);
              let nextIndex: number | null = null;
              if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % options.length;
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + options.length) % options.length;
              if (event.key === "Home") nextIndex = 0;
              if (event.key === "End") nextIndex = options.length - 1;
              if (nextIndex === null) return;
              event.preventDefault();
              const next = options[nextIndex];
              onChange(next.id);
              buttonRefs.current.get(next.id)?.focus();
            }}
            onClick={() => onChange(item.id)}>
            <Icon size={16} aria-hidden="true" /><span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const ESTIMATOR_STORAGE_KEY = "kata-estimator-selection";

export function Estimator() {
  const lang = useLang();
  const L = (vi: string, en: string) => (lang === "en" ? en : vi);
  const [typeId, setTypeId] = useState<string>("saas");
  const [scaleId, setScaleId] = useState<string>("standard");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["auth", "dashboard"]));
  const [copyResult, setCopyResult] = useState<{ brief: string; state: "copied" | "failed" } | null>(null);
  const [selectionRestored, setSelectionRestored] = useState(false);

  // Language morphing must never look like a reset. Persist the exact
  // selection for the tab session and restore it after hydration, so a
  // VI/EN switch (or any remount during the transition) keeps the same
  // project type, features and scale instead of returning to defaults.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(ESTIMATOR_STORAGE_KEY) ?? "null") as {
        typeId?: unknown; scaleId?: unknown; selected?: unknown;
      } | null;
      if (saved) {
        if (typeof saved.typeId === "string" && projectTypes.some(item => item.id === saved.typeId)) setTypeId(saved.typeId);
        if (typeof saved.scaleId === "string" && scales.some(item => item.id === saved.scaleId)) setScaleId(saved.scaleId);
        if (Array.isArray(saved.selected)) {
          setSelected(new Set(saved.selected.filter((id): id is string =>
            typeof id === "string" && featureOptions.some(item => item.id === id))));
        }
      }
    } catch { /* private mode / malformed storage: keep defaults */ }
    setSelectionRestored(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!selectionRestored) return;
    try {
      sessionStorage.setItem(ESTIMATOR_STORAGE_KEY, JSON.stringify({
        typeId, scaleId, selected: [...selected],
      }));
    } catch { /* private mode */ }
  }, [selectionRestored, typeId, scaleId, selected]);

  const type = projectTypes.find(item => item.id === typeId) ?? projectTypes[0];
  const scale = scales.find(item => item.id === scaleId) ?? scales[1];
  const chosen = featureOptions.filter(item => selected.has(item.id));
  // Timed for coding with AI, not conventional hand-coding: AI build
  // time is 0.35× the conventional base above, then each scale adds its
  // review overhead. Default SaaS + auth/dashboard scope lands at
  // 1–2 weeks (MVP), 5–8 weeks (production-ready, careful review) and
  // 8–11 weeks (at scale, deepest review).
  const rawWeeks = (type.weeks + chosen.reduce((sum, item) => sum + item.weeks, 0)) * 0.35 * scale.reviewFactor;
  const low = Math.max(1, Math.round(rawWeeks * 0.85));
  const high = Math.max(low + 1, Math.round(rawWeeks * 1.2));
  const complexity = Math.min(100, Math.round((chosen.length / featureOptions.length) * 70 + scale.complexityBonus));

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

  const copyState = copyResult?.brief === brief ? copyResult.state : "idle";
  const toggle = (id: string) => setSelected(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="estimator">
      <div className="estimator-controls" data-kata-aos="fade-right">
        <fieldset className="estimator-group">
          <legend><span className="group-step">01</span>{L("Loại dự án", "Project type")}</legend>
          <Segmented className="segmented-type" ariaLabel={L("Loại dự án", "Project type")} value={typeId} onChange={setTypeId}
            options={projectTypes.map(item => ({ id: item.id, icon: item.icon, label: L(item.label, item.labelEn) }))} />
        </fieldset>
        <fieldset className="estimator-group">
          <legend><span className="group-step">02</span>{L("Tính năng", "Features")}<span className="group-hint">{chosen.length}/{featureOptions.length}</span></legend>
          <div className="feature-grid">
            {featureOptions.map(item => {
              const Icon = item.icon;
              const active = selected.has(item.id);
              return (
                <button key={item.id} type="button" aria-pressed={active}
                  className={active ? "choice feature-tile is-active" : "choice feature-tile"}
                  onClick={() => toggle(item.id)}>
                  <span className="feature-icon"><Icon size={18} aria-hidden="true" /></span>
                  <span className="feature-label">{L(item.label, item.labelEn)}</span>
                  <span className="feature-switch" aria-hidden="true"><span>{active ? <Check size={11} /> : null}</span></span>
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset className="estimator-group">
          <legend><span className="group-step">03</span>{L("Quy mô", "Scale")}</legend>
          <Segmented className="segmented-scale" ariaLabel={L("Quy mô", "Scale")} value={scaleId} onChange={setScaleId}
            options={scales.map(item => ({ id: item.id, icon: item.icon, label: L(item.label, item.labelEn) }))} />
        </fieldset>
      </div>
      <div className="estimator-result" data-kata-aos="zoom-in-left">
        <p className="estimator-label">{L("ƯỚC LƯỢNG SƠ BỘ", "ROUGH ESTIMATE")}</p>
        <p className="estimator-weeks" aria-live="polite" key={`${low}-${high}`}>{`${low}–${high} `}<span>{L("tuần", "weeks")}</span></p>
        <div className="complexity">
          <div className="complexity-head"><span>{L("Độ phức tạp", "Complexity")}</span><span>{complexity}/100</span></div>
          <div className="complexity-bar" role="progressbar" aria-label={L("Độ phức tạp", "Complexity")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={complexity}><span style={{ width: `${complexity}%` }} /></div>
        </div>
        <ul className="estimator-brief-chips" aria-label={L("Tóm tắt lựa chọn", "Selection summary")}>
          <li>{L(type.label, type.labelEn)}</li>
          <li>{L(scale.label, scale.labelEn)}</li>
          <li>{`${chosen.length} ${L("tính năng", chosen.length === 1 ? "feature" : "features")}`}</li>
        </ul>
        <details className="estimator-brief-details">
          <summary>
            <span className="brief-show-label">{L("Xem brief đầy đủ", "View full brief")}</span>
            <span className="brief-hide-label">{L("Ẩn brief đầy đủ", "Hide full brief")}</span>
            <Plus size={16} aria-hidden="true" />
          </summary>
          <pre className="estimator-brief">{brief}</pre>
        </details>
        <div className="estimator-actions">
          <a className="button button-primary"
            href={`mailto:${site.email}?subject=${encodeURIComponent(L("Brief dự án — ", "Project brief — ") + L(type.label, type.labelEn))}&body=${encodeURIComponent(brief + L("\n\nMô tả thêm về bài toán của chúng tôi:\n", "\n\nMore about our problem:\n"))}`}>
            {L("Gửi brief này", "Send this brief")} <ArrowUpRight className="btn-icon" size={16} aria-hidden="true" />
          </a>
          <button className="button button-quiet estimator-copy" type="button"
            onClick={async () => { try { await navigator.clipboard.writeText(brief); setCopyResult({ brief, state: "copied" }); } catch { setCopyResult({ brief, state: "failed" }); } }}>
            <Copy size={15} aria-hidden="true" /> {copyState === "copied" ? L("Đã sao chép", "Copied") : copyState === "failed" ? L("Không sao chép được", "Copy failed") : L("Sao chép brief", "Copy brief")}
          </button>
          <span className="sr-only" role="status">{copyState === "copied" ? L("Brief đã được sao chép", "Brief copied") : copyState === "failed" ? L("Không sao chép được brief", "Could not copy the brief") : ""}</span>
        </div>
        <p className="estimator-note">{L("Code with AI · gồm review", "Coding with AI · review included")}</p>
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
  const topics = lang === "en" ? ["Cost", "AI", "Handover"] : ["Chi phí", "AI", "Bàn giao"];
  return (
    <div className="faq-layout">
      <aside className="faq-panel" data-kata-aos="fade-right">
        <label className="faq-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder={lang === "en" ? "Search questions…" : "Tìm câu hỏi…"}
            aria-label={lang === "en" ? "Search frequently asked questions" : "Tìm trong câu hỏi thường gặp"}
          />
          {query ? (
            <button type="button" className="faq-clear" onClick={() => setQuery("")} aria-label={lang === "en" ? "Clear search" : "Xóa tìm kiếm"}>
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </label>
        <div className="faq-topics" role="group" aria-label={lang === "en" ? "Popular topics" : "Chủ đề phổ biến"}>
          {topics.map(topic => (
            <button type="button" key={topic} className={query === topic ? "is-active" : undefined} onClick={() => setQuery(query === topic ? "" : topic)}>{topic}</button>
          ))}
        </div>
        <span className="faq-count" aria-live="polite">{visible.length}/{faqs.length}</span>
      </aside>
      <div className="faq-list">
        {visible.map(item => {
          const index = faqs.indexOf(item);
          return (
            <details className="faq-item" key={item.question} open={normalized.length > 0} data-kata-aos="fade-left" style={{ "--kata-aos-delay": `${index * 70}ms` } as CSSProperties}>
              <summary>
                <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="faq-question">{lang === "en" && item.questionEn ? item.questionEn : item.question}</span>
                <span className="faq-toggle" aria-hidden="true"><Plus size={20} /></span>
              </summary>
              <p>{lang === "en" && item.answerEn ? item.answerEn : item.answer}</p>
            </details>
          );
        })}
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
  const frameRef = useRef(0);
  const [facing, setFacing] = useState(false);
  const [eyes, setEyes] = useState<"" | "blink" | "half" | "happy">("");
  // Chair turn, back -> front via the robot's left side.
  // The source AI sheet was NOT 24 progressive poses: it held ~6 yaw
  // stages with 3-4 near-duplicate wobbling variants each, an outlier
  // frame 16 (chair flipped to the other side, adjacent diff 32 vs the
  // usual 8-14) and a non-monotonic front cluster (18-22). Playing it
  // in sheet order dwelled/wobbled, then jumped (11->12, 22->23).
  // Fix: one representative per yaw stage, in verified order
  //   source poses [0, 1, 2, 4, 8, 10, 11, 12, 14, 19, 21, 23]
  //   back, back-slight, back-3/4, side-back, side, profile,
  //   profile-face, front-3/4, front-3/4+, front-tilt, front, front
  // (dropped wobble duplicates 3, 5, 6, 7, 9, 13, 15, 18, 20, 22 and
  // outliers 16, 17), then optical-flow morph in-betweens between
  // those keyframes. That first morph sheet still held long runs of
  // near-identical poses (side cluster, front-3/4 cluster), and the
  // cosine easing + frame rounding held the end poses longest, so
  // the turn dwelled, rushed, then dwelled again. The sheet is now
  // deduped to the 15 visually distinct poses (5x3, played 0..14)
  // and every frame gets exactly the same display interval: no
  // easing, no rounding dwell. Full turn = 14 steps x 64ms.
  // Leaving reverses at the same constant rate.
  useEffect(() => {
    const last = 14;
    const frameMs = 64;
    const target = facing ? last : 0;
    const show = (frame: number) => {
      frameRef.current = frame;
      if (spriteRef.current) {
        spriteRef.current.style.backgroundPosition =
          `${(frame % 5) * 25}% ${Math.floor(frame / 5) * 50}%`;
      }
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(target); return; }
    const from = frameRef.current;
    if (from === target) return;
    const direction = target > from ? 1 : -1;
    const steps = Math.abs(target - from);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const step = Math.min(steps, Math.floor((now - start) / frameMs));
      show(from + direction * step);
      if (step < steps) raf = requestAnimationFrame(tick);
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
    later(() => blinkBurst(loop), 1700);
    return () => { alive = false; timers.forEach(id => window.clearTimeout(id)); };
  }, [facing]);
  const enter = () => setFacing(true);
  const leave = () => setFacing(false);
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
      <span className={`hero-robot${facing ? " is-facing" : ""}${facing && eyes ? ` eyes-${eyes}` : ""}`}>
        <button type="button" className="robot-button" onMouseEnter={enter} onMouseLeave={leave} onFocus={enter} onBlur={leave} onClick={() => setFacing(value => !value)} aria-pressed={facing}
          aria-label={lang === "en" ? "Turn KATA Robo’s chair toward you" : "Quay ghế KATA Robo về phía bạn"}>
          <span className="robot-sprite-stack">
            <span ref={spriteRef} className="robot-sprite desk-sprite" aria-hidden="true" style={{ backgroundPosition: "0% 0%" }} />
          </span>
          <span className="robot-eyelid eyelid-left" aria-hidden="true" />
          <span className="robot-eyelid eyelid-right" aria-hidden="true" />
        </button>
      </span>
    </span>
  );
}
