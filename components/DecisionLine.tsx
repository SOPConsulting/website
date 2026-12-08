/**
 * Signature graphic: key decisions per design stage (from SOP's decision-management
 * framework: Concept 10, Schematic 40+, Design Development 50+) set against an
 * indicative curve of project cost being committed.
 *
 * The curve is qualitative — it carries no numbers — and reflects the presentation's
 * point that cost is committed during pre-construction, before works contracts are signed.
 */
const X0 = 40;
const X1 = 620;
const BASE = 320;
const stages = ["Concept", "Schematic", "Design Dev.", "Tender", "Construction", "Handover"];
const col = (X1 - X0) / stages.length;
const bars: Record<number, { h: number; label: string }> = {
  0: { h: 40, label: "10" },
  1: { h: 160, label: "40+" },
  2: { h: 200, label: "50+" },
};
const split = X0 + col * 4;

export default function DecisionLine() {
  return (
    <figure className="decision-line" style={{ margin: 0 }}>
      <svg viewBox="0 0 660 380" role="img" aria-labelledby="dl-title dl-desc">
        <title id="dl-title">Where hotel project decisions are made</title>
        <desc id="dl-desc">
          Key decisions per design stage: about 10 at concept, more than 40 at schematic and more than 50 at design
          development. An indicative curve shows most project cost being committed before construction begins.
        </desc>

        {/* phase bands */}
        <rect x={X0} y={28} width={split - X0} height={BASE - 28} fill="rgba(226,184,69,0.06)" />
        <line x1={split} y1={20} x2={split} y2={BASE} stroke="rgba(243,238,229,0.35)" strokeDasharray="3 5" />
        <text x={X0 + 10} y={48} fill="#e2b845" fontSize="12.5" letterSpacing="2.2">PRE-CONSTRUCTION</text>
        <text x={X0 + 10} y={64} fill="rgba(243,238,229,0.65)" fontSize="13.5">SOP leads &amp; owns</text>
        <text x={split + 10} y={48} fill="rgba(243,238,229,0.75)" fontSize="12.5" letterSpacing="2.2">CONSTRUCTION</text>
        <text x={split + 10} y={64} fill="rgba(243,238,229,0.65)" fontSize="13.5">SOP audits &amp; governs</text>

        {/* gridlines */}
        {[80, 140, 200, 260].map((y) => (
          <line key={y} x1={X0} x2={X1} y1={y} y2={y} stroke="rgba(243,238,229,0.06)" />
        ))}

        {/* decision bars */}
        {stages.map((s, i) => {
          const cx = X0 + col * i + col / 2;
          const b = bars[i];
          return (
            <g key={s}>
              {b ? (
                <>
                  <rect
                    className="dl-bar"
                    style={{ animationDelay: `${0.2 + i * 0.18}s` }}
                    x={cx - 15}
                    y={BASE - b.h}
                    width={30}
                    height={b.h}
                    fill="rgba(243,238,229,0.78)"
                  />
                  <text
                    className="dl-fade"
                    style={{ animationDelay: `${0.9 + i * 0.18}s` }}
                    x={cx}
                    y={BASE - b.h - 12}
                    textAnchor="middle"
                    fill="#f3eee5"
                    fontSize="22"
                    fontWeight="300"
                  >
                    {b.label}
                  </text>
                </>
              ) : (
                <line x1={cx} x2={cx} y1={BASE - 6} y2={BASE} stroke="rgba(243,238,229,0.4)" />
              )}
              <text x={cx} y={BASE + 24} textAnchor="middle" fill="rgba(243,238,229,0.7)" fontSize="13.5">
                {s}
              </text>
            </g>
          );
        })}

        {/* baseline */}
        <line x1={X0} x2={X1} y1={BASE} y2={BASE} stroke="rgba(243,238,229,0.4)" />

        {/* indicative cost-commitment curve */}
        <path
          className="dl-curve"
          d={`M${X0} ${BASE - 4} C 150 300, 250 150, 360 100 S ${split + 40} 72, ${X1} 66`}
          fill="none"
          stroke="#e2b845"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle className="dl-fade" style={{ animationDelay: "2.6s" }} cx={X1} cy={66} r="4" fill="#e2b845" />
        <text
          className="dl-fade"
          style={{ animationDelay: "2.6s" }}
          x={X1}
          y={92}
          textAnchor="end"
          fill="#e2b845"
          fontSize="13.5"
        >
          Cost committed (indicative)
        </text>
      </svg>
      <figcaption>
        <span className="legend">
          <span><i className="swatch bar" /> Key decisions to lock, by design stage</span>
          <span><i className="swatch" /> Project cost committed</span>
        </span>
      </figcaption>
    </figure>
  );
}
