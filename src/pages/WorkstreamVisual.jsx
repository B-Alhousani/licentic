// Small illustrative visuals drawn in code, one per workstream.
/* ---------- Small illustrative visuals drawn in code ---------- */
export default function Visual({ type, color }) {
  if (type === "usage") {
    const rows = [["Productivity suite", 92, 61], ["Database", 80, 48], ["Design tools", 70, 34], ["CRM", 85, 72]];
    return (
      <div className="ws-mock">
        <div className="ws-mock-head"><span>Entitled vs. Used</span><span className="ws-mock-chip">Illustrative</span></div>
        {rows.map(([n, e, u]) => (
          <div key={n} className="ws-bar-row">
            <span className="ws-bar-label">{n}</span>
            <div className="ws-bar-track">
              <div className="ws-bar-ent" style={{ width: `${e}%` }} />
              <div className="ws-bar-used" style={{ width: `${u}%`, background: color }} />
            </div>
          </div>
        ))}
        <div className="ws-mock-foot"><span className="ws-dot" style={{ background: color }} />Used<span className="ws-dot ws-dot-muted" />Paid for, not used</div>
      </div>
    );
  }
  if (type === "proposals") {
    const rows = [["Vendor A", 100, false], ["Vendor B", 86, false], ["Vendor C", 74, true]];
    return (
      <div className="ws-mock">
        <div className="ws-mock-head"><span>Normalized 5 Year TCO</span><span className="ws-mock-chip">Illustrative</span></div>
        {rows.map(([n, v, best]) => (
          <div key={n} className="ws-bar-row">
            <span className="ws-bar-label">{n}</span>
            <div className="ws-bar-track"><div className="ws-bar-used" style={{ width: `${v}%`, background: best ? color : "rgba(255,255,255,0.28)" }} /></div>
            {best && <span className="ws-best" style={{ color }}>Best value</span>}
          </div>
        ))}
        <div className="ws-mock-foot">Like for like comparison before signature</div>
      </div>
    );
  }
  if (type === "layers") {
    const layers = [["Business", false], ["Application", true], ["Integration", false], ["Data", true], ["Security", true]];
    return (
      <div className="ws-mock">
        <div className="ws-mock-head"><span>Architecture Layers</span><span className="ws-mock-chip">Illustrative</span></div>
        <div className="ws-layers">
          {layers.map(([n, flag], i) => (
            <div key={n} className="ws-layer" style={{ marginLeft: `${i * 10}px`, marginRight: `${(4 - i) * 10}px` }}>
              <span>{n}</span>
              {flag && <span className="ws-flag" style={{ borderColor: color, color }}>Overlap</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (type === "readiness") {
    const items = [["Current state assessed", "done"], ["Gaps identified", "done"], ["Cost implications", "open"], ["Readiness roadmap", "next"]];
    return (
      <div className="ws-mock">
        <div className="ws-mock-head"><span>Readiness Tracker</span><span className="ws-mock-chip">Illustrative</span></div>
        <ul className="ws-checks">
          {items.map(([n, s]) => (
            <li key={n} className={`ws-check ws-check-${s}`}>
              <span className="ws-check-icon" style={s === "done" ? { background: color, borderColor: color } : undefined}>{s === "done" ? "✓" : ""}</span>
              {n}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  // allocation
  const parts = [["Finance", 34], ["Operations", 28], ["Sales", 22], ["HR", 16]];
  let acc = 0;
  const stops = parts.map(([, v], i) => {
    const a = acc; acc += v;
    const alpha = [1, 0.7, 0.45, 0.25][i];
    return `color-mix(in srgb, ${color} ${alpha * 100}%, transparent) ${a}% ${acc}%`;
  }).join(", ");
  return (
    <div className="ws-mock">
      <div className="ws-mock-head"><span>IT Cost Allocated by Unit</span><span className="ws-mock-chip">Illustrative</span></div>
      <div className="ws-alloc">
        <div className="ws-donut" style={{ background: `conic-gradient(${stops})` }}><span>100%</span></div>
        <ul className="ws-legend">
          {parts.map(([n, v], i) => (
            <li key={n}><span className="ws-dot" style={{ background: color, opacity: [1, 0.7, 0.45, 0.25][i] }} />{n}<b>{v}%</b></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
