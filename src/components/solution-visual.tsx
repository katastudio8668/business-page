import {
  BarChart3,
  Bot,
  Boxes,
  Check,
  CreditCard,
  Database,
  KeyRound,
  LockKeyhole,
  Network,
  PlugZap,
  Rocket,
  Sparkles,
  UserCheck,
} from "lucide-react";

/**
 * Polished miniature UI scenes for the four solution cards.
 * Pure DOM + Lucide icons (no stock imagery, no extra requests):
 * each scene is a tiny product surface that matches its card —
 * code editor, operations dashboard, human-in-the-loop AI workflow
 * and a modular microservice architecture. Decorative only; the card title
 * and description carry the meaning for assistive technology.
 */
export function SolutionVisual({ index }: { index: number }) {
  return (
    <span className={`cap-visual cap-visual-${index + 1}`} aria-hidden="true">
      <span className="sv-glow" />
      {index === 0 ? (
        <span className="sv-window">
          <span className="sv-chrome">
            <b /><b /><b />
            <em>kata.app</em>
          </span>
          <span className="sv-editor">
            <span className="sv-side"><b /><b /><b /><b /></span>
            <span className="sv-code">
              <b className="sv-line sv-line-key" />
              <b className="sv-line sv-line-mid" />
              <b className="sv-line sv-line-long" />
              <b className="sv-line sv-line-short" />
              <span className="sv-caret" />
            </span>
          </span>
          <span className="sv-pill sv-pill-deploy"><Rocket size={11} /> Deploy <Check size={11} /></span>
        </span>
      ) : null}
      {index === 1 ? (
        <span className="sv-window sv-dashboard">
          <span className="sv-kpis">
            <span><em>+18%</em><b /></span>
            <span><em>RBAC</em><b /></span>
            <span className="sv-kpi-icon"><BarChart3 size={15} /></span>
          </span>
          <span className="sv-chart">
            <b style={{ height: "34%" }} />
            <b style={{ height: "52%" }} />
            <b style={{ height: "44%" }} />
            <b style={{ height: "72%" }} />
            <b className="is-peak" style={{ height: "94%" }} />
            <span className="sv-trend" />
          </span>
          <span className="sv-rows"><b /><b /></span>
          <span className="sv-pill sv-pill-lock"><LockKeyhole size={11} /> Phân quyền</span>
        </span>
      ) : null}
      {index === 2 ? (
        <span className="sv-ai">
          <span className="sv-node sv-node-input"><Sparkles size={15} /><b /></span>
          <span className="sv-link sv-link-a" />
          <span className="sv-core"><Bot size={26} /><span className="sv-core-ring" /></span>
          <span className="sv-link sv-link-b" />
          <span className="sv-node sv-node-human"><UserCheck size={15} /><b /></span>
          <span className="sv-pill sv-pill-mcp"><PlugZap size={11} /> MCP</span>
          <span className="sv-pill sv-pill-ok"><Check size={11} /> Duyệt</span>
        </span>
      ) : null}
      {index === 3 ? (
        <span className="sv-arch">
          <span className="sv-layer sv-layer-top"><Network size={14} /><b /><em>GATEWAY</em></span>
          <span className="sv-services">
            <span className="sv-service"><KeyRound size={13} /><em>AUTH</em></span>
            <span className="sv-service sv-service-payment"><CreditCard size={13} /><em>PAYMENT</em></span>
            <span className="sv-service"><Boxes size={13} /><em>CORE</em></span>
          </span>
          <span className="sv-layer sv-layer-base"><Database size={14} /><b /><em>DATA</em></span>
        </span>
      ) : null}
      <span className="sv-shine" />
    </span>
  );
}
