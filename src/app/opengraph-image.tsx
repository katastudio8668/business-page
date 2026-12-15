import { ImageResponse } from "next/og";

export const alt = "KATA Studio — Phần mềm, AI và chuyển đổi số";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ background: "#090b10", color: "#f3f1e9", width: "100%", height: "100%", padding: "72px 80px", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Arial, sans-serif", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, letterSpacing: 3 }}>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 68, height: 68, borderRadius: 16, background: "#d4f579", color: "#090b10", fontSize: 48 }}>K</span>
          KATA STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -3, lineHeight: 1.07 }}>Digital solutions.</div>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -3, lineHeight: 1.07, color: "#d4f579" }}>Built with purpose.</div>
          <div style={{ fontSize: 27, color: "#b6bfc8", marginTop: 16 }}>Phần mềm doanh nghiệp · AI · SaaS</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #3c4445", paddingTop: 22, width: "100%", fontSize: 19, color: "#d4f579" }}>
          <span>BUILD · AUTOMATE · EVOLVE</span>
          <span>katastudio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
