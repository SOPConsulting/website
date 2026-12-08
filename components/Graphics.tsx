/** Small line drawings used across the site. Pure SVG, inherit currentColor. */

export function GlyphLand() {
  return (
    <svg className="glyph" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M6 54 L36 40 L66 54 L36 68 Z" />
      <path d="M22 50 L36 44 L50 50 L36 56 Z" strokeDasharray="2 3" />
      <path d="M36 44 V18" strokeDasharray="2 3" />
      <path d="M36 18 l6 3 -6 3" />
    </svg>
  );
}

export function GlyphPartial() {
  return (
    <svg className="glyph" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M14 64 V30 H42 V64" />
      <path d="M42 30 H58 V64" strokeDasharray="2 3" />
      <path d="M14 42 H58 M14 53 H58" strokeDasharray="2 3" />
      <path d="M22 36 h6 M32 36 h6 M22 47 h6 M32 47 h6" />
      <path d="M8 64 H64" />
      <path d="M50 30 V10 H64 M50 14 L60 10" />
    </svg>
  );
}

export function GlyphExisting() {
  return (
    <svg className="glyph" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M16 64 V18 H48 V64" />
      <path d="M8 64 H64" />
      <path d="M23 26 h6 M35 26 h6 M23 36 h6 M35 36 h6 M23 46 h6 M35 46 h6" />
      <path d="M28 64 V56 H36 V64" />
      <path d="M54 22 a10 10 0 0 1 8 10" />
      <path d="M62 32 l-3 -2 M62 32 l2 -3" />
      <path d="M62 44 a10 10 0 0 1 -8 10" strokeDasharray="2 3" />
    </svg>
  );
}

/** Elevation sketch shown where a project photograph is still to be supplied. */
export function PendingElevation({ label = "Photograph to follow" }: { label?: string }) {
  return (
    <div className="pending-visual" aria-label={label} role="img">
      <svg viewBox="0 0 320 200" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M20 180 H300" />
        <path d="M70 180 V48 H250 V180" />
        <path d="M60 48 H260 L250 38 H70 Z" />
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 9 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={82 + c * 18.6} y={58 + r * 13} width="9" height="7" />
          ))
        )}
        <path d="M130 180 V160 H190 V180" />
        <path d="M110 160 H210 L200 152 H120 Z" />
        <path d="M30 180 c4 -20 14 -20 18 0 M272 180 c4 -24 16 -24 20 0" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

export function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 6 l9 7 9 -7" />
    </svg>
  );
}

export function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 3 h4 l2 5 -2.5 1.5 a11 11 0 0 0 6 6 L16 13 l5 2 v4 a2 2 0 0 1 -2 2 A16 16 0 0 1 3 5 a2 2 0 0 1 2 -2 Z" />
    </svg>
  );
}

/** "Where SOP sits" — SOP at the centre of the project's stakeholders. */
export function Orbit() {
  const nodes = [
    "Owner",
    "Operator / brand",
    "Architect & ID",
    "Cost consultants",
    "Contractors",
    "Specialist consultants",
  ];
  const cx = 280;
  const cy = 250;
  const r = 180;
  return (
    <svg className="orbit" viewBox="0 0 560 500" role="img" aria-labelledby="orbit-t">
      <title id="orbit-t">
        SOP at the centre of owners, operators, designers, cost consultants, contractors and specialist consultants
      </title>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(17,19,22,0.14)" strokeDasharray="2 6" />
      <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke="rgba(17,19,22,0.08)" />
      {nodes.map((n, i) => {
        const a = (-90 + i * (360 / nodes.length)) * (Math.PI / 180);
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        return (
          <g key={n}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#c9a03a" strokeWidth="1" opacity="0.55" />
            <circle cx={x} cy={y} r="6" fill="#faf8f4" stroke="#8a6a18" />
            <text
              x={x}
              y={y + (Math.sin(a) > 0.3 ? 28 : -16)}
              textAnchor="middle"
              fontSize="14"
              fill="#1d1f22"
              letterSpacing="0.5"
            >
              {n}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="58" fill="#111316" />
      <text x={cx} y={cy + 2} textAnchor="middle" fill="#e2b845" fontSize="22" letterSpacing="6">
        S·O·P
      </text>
      <text x={cx} y={cy + 22} textAnchor="middle" fill="rgba(243,238,229,0.7)" fontSize="9" letterSpacing="2">
        ONE AUTHORITY
      </text>
    </svg>
  );
}
