/* Detailed CSS/SVG office props, inspired by CodePen CSS-art techniques:
   layered shapes, keycap shadows, monitor glow, articulated lamp joints.
   Original artwork; no CodePen code copied. */
const rows = [14, 14, 13, 12];
export function DeskProp() {
  return (<svg className="prop-svg" viewBox="0 0 700 320" aria-hidden="true">
    <defs><linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#b57943"/><stop offset=".5" stopColor="#d29a5b"/><stop offset="1" stopColor="#9c6535"/></linearGradient>
    <linearGradient id="woodEdge" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8a552c"/><stop offset="1" stopColor="#65401f"/></linearGradient></defs>
    <ellipse cx="350" cy="311" rx="326" ry="10" fill="#000" opacity=".22"/>
    <path d="M70 132 L90 306 h26 L104 146Z" fill="#26303d"/><path d="M104 146 L116 306 h-14 L92 150Z" fill="#141c28"/>
    <rect x="78" y="300" width="62" height="11" rx="5" fill="#111827"/>
    {/* Drawer cabinet: front face plus a darker right side face so it
        reads in the same perspective as the trapezoid desktop, and its
        plinth lands on the same floor line as the desk feet. */}
    <path d="M620 156 L644 142 L644 292 L620 306Z" fill="#5f3c1e"/>
    <rect x="470" y="148" width="150" height="158" rx="8" fill="#7c4f2a"/>
    {[0,1,2].map(i=><g key={i}><rect x="484" y={160+i*48} width="122" height="40" rx="6" fill="#96633a" stroke="#5f3c1e" strokeWidth="2"/><rect x="526" y={176+i*48} width="38" height="7" rx="3.5" fill="#e7c27d"/></g>)}
    <rect x="470" y="298" width="150" height="8" rx="3" fill="#4a2e15"/>
    <rect x="118" y="154" width="330" height="18" rx="5" fill="#3b4656"/><circle cx="150" cy="163" r="4" fill="#fbbf24"/><circle cx="170" cy="163" r="4" fill="#38bdf8"/>
    <path d="M18 104 L682 104 L650 144 L48 144Z" fill="url(#wood)"/><path d="M18 104 L682 104 L668 122 L34 122Z" fill="#f3c98b" opacity=".38"/>
    <path d="M48 144 L650 144 L642 162 L56 162Z" fill="url(#woodEdge)"/>
    {[0,1,2,3,4].map(i=><path key={i} d={`M${60+i*18} ${112+i*6} C220 ${108+i*6} 470 ${118+i*5} ${640-i*14} ${110+i*6}`} stroke="#8a552c" strokeWidth="2" fill="none" opacity=".35"/>)}
    <rect x="92" y="92" width="516" height="12" rx="6" fill="#5b3a1e" opacity=".55"/>
  </svg>);
}
export function MonitorMainProp() {
  return (<svg className="prop-svg" viewBox="0 0 640 420" aria-hidden="true">
    <defs><linearGradient id="bezel" x1="0" x2="1"><stop offset="0" stopColor="#2b3442"/><stop offset=".5" stopColor="#111827"/><stop offset="1" stopColor="#303a4a"/></linearGradient></defs>
    <ellipse cx="320" cy="402" rx="150" ry="12" fill="#000" opacity=".22"/>
    <path d="M292 318 h56 l18 62 h-92Z" fill="#1f2937"/><path d="M196 388 q124-24 248 0 l-18 16 H214Z" fill="#111827"/>
    <rect x="304" y="300" width="32" height="42" rx="6" fill="#374151"/><circle cx="320" cy="318" r="9" fill="#0b1220" stroke="#64748b" strokeWidth="3"/>
    <rect x="18" y="18" width="604" height="306" rx="18" fill="url(#bezel)" stroke="#475569" strokeWidth="3"/>
    <rect x="34" y="34" width="572" height="268" rx="8" fill="#0b1220"/>
    <circle cx="320" cy="26" r="4" fill="#38bdf8"/><rect x="286" y="310" width="68" height="5" rx="2.5" fill="#64748b"/>
    <path d="M60 34 L250 34 L120 302 L34 302Z" fill="#fff" opacity=".045"/>
  </svg>);
}
export function MonitorVerticalProp() {
  return (<svg className="prop-svg" viewBox="0 0 300 540" aria-hidden="true">
    <ellipse cx="150" cy="524" rx="92" ry="10" fill="#000" opacity=".22"/>
    <path d="M132 442 h36 l14 58 h-64Z" fill="#1f2937"/><path d="M62 508 q88-18 176 0 l-14 14 H76Z" fill="#111827"/>
    <rect x="22" y="16" width="256" height="442" rx="16" fill="#141c28" stroke="#475569" strokeWidth="3"/>
    <rect x="36" y="30" width="228" height="402" rx="7" fill="#020617"/>
    <circle cx="150" cy="24" r="3.5" fill="#4ade80"/><rect x="122" y="444" width="56" height="5" rx="2.5" fill="#64748b"/>
    <path d="M48 30 L130 30 L70 432 L36 432Z" fill="#fff" opacity=".05"/>
  </svg>);
}
export function LampProp() {
  /* Anglepoise desk lamp (CodePen CSS-art technique, original drawing):
     heavy round base on the desk, twin parallel arms with exposed
     springs and disc joints, conical shade tilted down over the desk. */
  return (<svg className="prop-svg lamp-svg" viewBox="0 0 260 440" aria-hidden="true">
    <defs><radialGradient id="bulb"><stop offset="0" stopColor="#fff7cc"/><stop offset=".55" stopColor="#fde68a"/><stop offset="1" stopColor="#f59e0b" stopOpacity="0"/></radialGradient>
    <linearGradient id="shade" x1="0" x2="1"><stop offset="0" stopColor="#fbbf24"/><stop offset=".5" stopColor="#d97706"/><stop offset="1" stopColor="#92400e"/></linearGradient></defs>
    <path className="lamp-cone" d="M196 150 L116 356 L252 356Z" fill="#fde68a" opacity=".16"/>
    <ellipse cx="205" cy="428" rx="52" ry="9" fill="#000" opacity=".25"/>
    <path d="M158 424 Q205 404 252 424 L246 436 Q205 446 164 436Z" fill="#1f2937"/>
    <ellipse cx="205" cy="418" rx="46" ry="11" fill="#374151"/><ellipse cx="205" cy="414" rx="34" ry="8" fill="#4b5563"/>
    {/* lower twin arms: base joint up-left to elbow */}
    <path d="M196 408 L142 258" stroke="#1f2937" strokeWidth="9" strokeLinecap="round"/>
    <path d="M214 408 L160 258" stroke="#26303d" strokeWidth="9" strokeLinecap="round"/>
    {/* upper twin arms: elbow up-right to shade joint */}
    <path d="M142 248 L188 116" stroke="#1f2937" strokeWidth="9" strokeLinecap="round"/>
    <path d="M160 248 L206 116" stroke="#26303d" strokeWidth="9" strokeLinecap="round"/>
    {/* exposed springs alongside each arm pair */}
    <path d="M222 396 L176 268" stroke="#fbbf24" strokeWidth="3" strokeDasharray="5 6" opacity=".85"/>
    <path d="M128 240 L176 128" stroke="#fbbf24" strokeWidth="3" strokeDasharray="5 6" opacity=".85"/>
    {/* disc joints with brass pivots */}
    <circle cx="205" cy="408" r="15" fill="#374151" stroke="#fbbf24" strokeWidth="3"/><circle cx="205" cy="408" r="5" fill="#fbbf24"/>
    <circle cx="151" cy="253" r="16" fill="#374151" stroke="#fbbf24" strokeWidth="3"/><circle cx="151" cy="253" r="5" fill="#fbbf24"/>
    <circle cx="197" cy="112" r="13" fill="#374151" stroke="#fbbf24" strokeWidth="3"/><circle cx="197" cy="112" r="4.5" fill="#fbbf24"/>
    {/* conical shade tilted down-left, warm bulb inside */}
    <path d="M197 92 L252 128 L214 188 L142 140Z" fill="url(#shade)" stroke="#451a03" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M197 92 L252 128 L240 142 L188 108Z" fill="#fde68a" opacity=".45"/>
    <ellipse cx="196" cy="162" rx="40" ry="17" fill="url(#bulb)" transform="rotate(38 196 162)"/>
    <circle cx="198" cy="158" r="15" fill="#fff7cc"/>
  </svg>);
}
export function PcProp() {
  return (<svg className="prop-svg" viewBox="0 0 280 440" aria-hidden="true">
    <defs><linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#1e3a5f" stopOpacity=".92"/><stop offset="1" stopColor="#0b1220" stopOpacity=".96"/></linearGradient></defs>
    <ellipse cx="140" cy="426" rx="112" ry="11" fill="#000" opacity=".25"/>
    <rect x="34" y="24" width="212" height="392" rx="18" fill="#111827" stroke="#475569" strokeWidth="3"/>
    <rect x="48" y="40" width="184" height="330" rx="12" fill="url(#glass)" stroke="#38bdf8" strokeOpacity=".35"/>
    {[92,178,264].map((cy,i)=>(<g key={cy} className="pc-fan"><circle className="pc-fan-ring" cx="96" cy={cy} r="34" fill="#0f172a" stroke={["#38bdf8","#a78bfa","#f472b6"][i]} strokeWidth="7"/>
      <g className="pc-fan-blades">{[0,60,120,180,240,300].map(a=><path key={a} d={`M96 ${cy} q18-8 24-24`} stroke="#cbd5e1" strokeWidth="6" fill="none" transform={`rotate(${a} 96 ${cy})`} opacity=".75"/>)}</g>
      <circle cx="96" cy={cy} r="9" fill="#e2e8f0"/></g>))}
    <rect x="148" y="66" width="62" height="92" rx="8" fill="#1f2937" stroke="#64748b"/><rect x="158" y="78" width="42" height="10" fill="#38bdf8"/><rect x="158" y="98" width="42" height="10" fill="#a78bfa"/>
    {[0,1,2,3].map(i=><rect key={i} x={154+i*14} y="176" width="8" height="76" rx="3" fill={i%2?"#f472b6":"#38bdf8"} opacity=".9"/>)}
    <rect x="144" y="278" width="76" height="34" rx="7" fill="#26303d" stroke="#94a3b8"/><text x="158" y="301" fill="#fbbf24" fontSize="17" fontFamily="monospace">KATA</text>
    <path d="M214 160 C238 220 190 250 220 330" stroke="#fbbf24" strokeWidth="5" fill="none" opacity=".8"/>
    <circle cx="216" cy="392" r="8" fill="none" stroke="#4ade80" strokeWidth="3"/><rect x="62" y="388" width="86" height="7" rx="3.5" fill="#334155"/>
    <rect x="58" y="414" width="42" height="12" rx="5" fill="#0b1220"/><rect x="182" y="414" width="42" height="12" rx="5" fill="#0b1220"/>
  </svg>);
}
export function KeyboardProp() {
  return (<svg className="prop-svg" viewBox="0 0 580 190" aria-hidden="true">
    <defs><linearGradient id="kb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#334155"/><stop offset="1" stopColor="#111827"/></linearGradient></defs>
    <rect x="8" y="18" width="564" height="154" rx="22" fill="url(#kb)" stroke="#64748b" strokeWidth="3"/>
    <rect x="18" y="158" width="544" height="7" rx="3.5" fill="#38bdf8" opacity=".75"/>
    {rows.map((count,r)=>Array.from({length:count},(_,c)=>{
      const w=r===3&&c===4?150:30; const x=r===3&&c>4?34+c*37+118:34+c*37;
      return <g key={`${r}-${c}`}><rect x={x} y={34+r*31} width={w} height="24" rx="6" fill={r===0&&c===0?"#f59e0b":(c===count-1?"#475569":"#e2e8f0")} stroke="#94a3b8"/><rect x={x+4} y={38+r*31} width={w-8} height="5" rx="2.5" fill="#fff" opacity=".55"/></g>;
    }))}
    <circle cx="540" cy="42" r="13" fill="#1f2937" stroke="#fbbf24" strokeWidth="4"/><path d="M540 32 v10" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round"/>
  </svg>);
}
export function MouseProp() {
  return (<svg className="prop-svg" viewBox="0 0 170 120" aria-hidden="true">
    <ellipse cx="86" cy="108" rx="66" ry="9" fill="#000" opacity=".22"/>
    <path d="M28 92 C20 42 48 14 86 14 C126 14 150 44 142 92 C138 108 34 108 28 92Z" fill="#26303d" stroke="#64748b" strokeWidth="3"/>
    <path d="M86 16 V58" stroke="#0b1220" strokeWidth="5"/><path d="M30 58 H140" stroke="#0b1220" strokeWidth="3" opacity=".6"/>
    <rect x="78" y="28" width="16" height="34" rx="8" fill="#111827" stroke="#fbbf24" strokeWidth="3"/>
    <path d="M38 94 C66 104 108 104 134 94" stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round"/>
  </svg>);
}
export function MacbookProp() {
  return (<svg className="prop-svg" viewBox="0 0 380 320" aria-hidden="true">
    <ellipse cx="190" cy="302" rx="164" ry="12" fill="#000" opacity=".2"/>
    <rect x="54" y="24" width="272" height="196" rx="14" fill="#111827" stroke="#94a3b8" strokeWidth="4"/>
    <rect x="68" y="38" width="244" height="168" rx="7" fill="#0f172a"/><circle cx="190" cy="31" r="3" fill="#38bdf8"/>
    <path d="M34 226 L346 226 L372 282 Q190 304 8 282Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="3"/>
    {Array.from({length:10},(_,i)=><rect key={i} x={82+i*22} y="240" width="16" height="10" rx="3" fill="#334155"/>)}
    <rect x="150" y="260" width="80" height="22" rx="6" fill="#94a3b8"/>
  </svg>);
}
export function PhoneProp() {
  return (<svg className="prop-svg" viewBox="0 0 130 270" aria-hidden="true">
    <rect x="10" y="8" width="110" height="248" rx="24" fill="#111827" stroke="#94a3b8" strokeWidth="4"/>
    <rect x="20" y="22" width="90" height="218" rx="15" fill="#0f172a"/>
    <rect x="48" y="16" width="34" height="9" rx="4.5" fill="#020617"/><rect x="48" y="246" width="34" height="5" rx="2.5" fill="#64748b"/>
    <rect x="120" y="66" width="5" height="42" rx="2.5" fill="#64748b"/>
  </svg>);
}
export function ChairProp() {
  return (<svg className="prop-svg" viewBox="0 0 420 560" aria-hidden="true">
    <defs><pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 L12 0 M0 0 L12 12" stroke="#475569" strokeWidth="1.4" opacity=".55"/></pattern></defs>
    <ellipse cx="210" cy="540" rx="164" ry="14" fill="#000" opacity=".22"/>
    <rect x="142" y="18" width="136" height="54" rx="26" fill="#1f2937" stroke="#475569" strokeWidth="3"/>
    <path d="M104 92 Q210 54 316 92 L300 330 Q210 366 120 330Z" fill="#17202c" stroke="#475569" strokeWidth="4"/>
    <path d="M122 108 Q210 76 298 108 L286 314 Q210 342 134 314Z" fill="url(#mesh)"/>
    <path d="M150 286 Q210 262 270 286 L262 330 Q210 350 158 330Z" fill="#26303d"/>
    <path d="M62 300 q-22 62 18 82 h58" fill="none" stroke="#1f2937" strokeWidth="22" strokeLinecap="round"/>
    <path d="M358 300 q22 62-18 82 h-58" fill="none" stroke="#1f2937" strokeWidth="22" strokeLinecap="round"/>
    <rect x="58" y="368" width="92" height="24" rx="12" fill="#111827"/><rect x="270" y="368" width="92" height="24" rx="12" fill="#111827"/>
    <path d="M96 392 Q210 362 324 392 L306 442 Q210 468 114 442Z" fill="#1f2937" stroke="#475569" strokeWidth="3"/>
    <rect x="196" y="448" width="28" height="54" rx="8" fill="#94a3b8"/><rect x="188" y="492" width="44" height="18" rx="7" fill="#334155"/>
    {[0,72,144,216,288].map(a=><g key={a} transform={`rotate(${a} 210 508)`}><path d="M210 508 L210 538" stroke="#26303d" strokeWidth="13" strokeLinecap="round"/><circle cx="210" cy="544" r="13" fill="#111827" stroke="#64748b" strokeWidth="3"/></g>)}
  </svg>);
}
