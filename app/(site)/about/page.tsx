import type { Metadata } from "next";
import Link from "next/link";
import { Orbit } from "@/components/Graphics";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "SOP is a development manager built for hospitality: an unconflicted authority between owners, operators, designers, cost consultants and contractors.",
};

const expertise = [
  {
    t: "Understanding hospitality projects and their requirements",
    d: "A hotel answers to its owner, its operator and its brand at once. We read brand and operator standards early, map every required operator approval — from architecture and interior concepts to back-of-house equipment sign-offs — and build them into the programme, so approvals are driven rather than chased.",
  },
  {
    t: "Hospitality project development",
    d: "Development is an integrated path, not a sequence of hand-offs. We develop the brief, support consultant appointment, set the coordination framework and run structured design reviews, keeping design aligned with business objectives, operator requirements and budget.",
  },
  {
    t: "Hospitality project construction",
    d: "During construction, a local on-ground team gives the owner direct site control. We sit above it, reviewing programme and sequence, resourcing and logistics, and shop drawings and prototypes, and flagging delays, non-compliances and risks early.",
  },
  {
    t: "Hospitality project costs",
    d: "Cost is integrated with design from the earliest stage: a budgetary cost plan, validation at schematic level, BOQs and a pre-tender estimate, value engineering where required, and monitoring of overruns after award. Each design decision is tested against the approved CAPEX and the asset’s lifecycle value.",
  },
  {
    t: "Overall project management, programme planning and sequencing",
    d: "One master schedule covering design, procurement and construction. Procurement of long-lead items is worked back from the construction programme, the critical path is tracked, and risks are identified early so mitigation is part of the plan rather than a reaction.",
  },
];

const stages = [
  {
    k: "Foundational",
    t: "Concept stage",
    n: "10",
    w: 20,
    items: [
      "Massing and block location on site",
      "Area statement vs FSI / FCS comparison",
      "Vehicular and guest circulation concept",
      "Design direction — look and feel approval",
    ],
  },
  {
    k: "Cross-discipline",
    t: "Schematic stage",
    n: "40+",
    w: 75,
    items: [
      "Back-of-house clear heights and circulation",
      "Plant room sizing and MEP circulation",
      "Traffic analysis and lift matrix",
      "Room matrix and guest toilet layout",
      "Structural framing and grid",
    ],
  },
  {
    k: "Technical lock",
    t: "Design development",
    n: "50+",
    w: 100,
    items: [
      "Masonry plans and fire ratings of doors and walls",
      "Shaft sizes, MEP cut-outs, TOS / FFL",
      "Wall sections, lintel and sill levels",
      "Foundation size and retaining wall cut-outs",
      "Waterproofing and expansion joint details",
    ],
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero dark" data-index="01">
        <div className="container">
          <span className="eyebrow">About SOP</span>
          <h1>A development manager, built for hospitality.</h1>
          <p className="lede">
            Strategic Oversight Partners works as a Development Manager for hospitality projects — not a traditional
            PMC. We bring specialist hospitality knowledge across design, cost, procurement, timelines and execution
            strategy, combined with structured project management and delivery oversight.
          </p>
        </div>
      </section>

      {/* Where SOP sits */}
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Where we sit</span>
            <h2 style={{ margin: "18px 0 24px" }}>One unconflicted authority between every party.</h2>
            <p>
              SOP sits between owners, operators, designers, cost consultants and contractors — interpreting the owner’s
              intent and challenging assumptions. Our mandate is to keep design intent, constructability and cost aligned
              before design is frozen.
            </p>
            <p className="muted">
              We translate the owner’s vision into clear design parameters, then govern how every consultant and
              stakeholder interprets them.
            </p>
            <div className="not-list">
              <div><b>We don’t produce design.</b>Your architects and designers do. We govern it.</div>
              <div><b>We don’t build.</b>Means, methods and site safety stay with the contractor.</div>
              <div><b>We don’t certify bills.</b>We keep cost aligned with the approved budget.</div>
            </div>
          </div>
          <Reveal>
            <Orbit />
          </Reveal>
        </div>
      </section>

      {/* Expertise */}
      <section className="section ivory" id="expertise">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our expertise</span>
            <h2>Five areas of knowledge, applied as one.</h2>
            <p className="lede">
              Each area depends on the others. A room layout changes shafts, which change structure, which changes cost
              and programme. Our value is in seeing those dependencies before they become rework.
            </p>
          </div>
          <ol className="num-list wide">
            {expertise.map((e) => (
              <li key={e.t}>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Decision management */}
      <section className="section dark">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Decision management</span>
              <h2 style={{ marginTop: 18 }}>We govern decisions, not just drawings.</h2>
            </div>
            <p className="lede">
              Every design stage carries dozens of cross-discipline decisions that must be locked. Left untracked, they get
              remade later — driving rework, cost overrun and schedule slip. We identify, sequence and close them stage by
              stage, with every specialist consultant.
            </p>
          </div>
          <div className="stages">
            {stages.map((s, i) => (
              <Reveal key={s.t} className="stage" delay={i * 120}>
                <div className="k">{s.k}</div>
                <div className="n">{s.n}</div>
                <div className="meter"><i style={{ width: `${s.w}%` }} /></div>
                <h3 style={{ marginTop: 14 }}>{s.t} <span style={{ color: "var(--muted-on-dark)", fontSize: 14 }}>· key decisions</span></h3>
                <ul>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 24, fontSize: 14, color: "var(--muted-on-dark)" }}>
            Coordinated across architecture, structure, MEP, interior design, landscape, façade and fire &amp; life safety at
            every stage. Each decision is logged, owned and tracked to closure in a live decision register.
          </p>
        </div>
      </section>

      {/* Pillars + quote */}
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">What we manage</span>
            <h2 style={{ margin: "18px 0 28px" }}>Four pillars, on every project.</h2>
            <div className="pillars">
              <div>Time</div>
              <div>Cost</div>
              <div>Quality</div>
              <div>Scope</div>
            </div>
            <p className="muted mt-m">
              A risk-first mindset — delays and bottlenecks identified early, with mitigation built into the programme —
              and a regular reporting cadence covering design, cost, schedule, risk and key decisions.
            </p>
          </div>
          <div style={{ background: "var(--ink)", color: "var(--ivory)", padding: "clamp(32px,5vw,56px)" }}>
            <p className="quote">Once vision, design, cost and planning are aligned, execution becomes predictable.</p>
            <div className="quote-src">SOP</div>
          </div>
        </div>
      </section>

      <section className="section-tight ivory">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontWeight: 300, fontSize: "clamp(1.5rem,2.6vw,2rem)", maxWidth: "28ch" }}>
            See how clients engage SOP, and who leads the work.
          </h3>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/services" className="btn btn-primary">Services <span className="arrow" aria-hidden="true">→</span></Link>
            <Link href="/team" className="btn btn-ghost">Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
