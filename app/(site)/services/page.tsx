import type { Metadata } from "next";
import Link from "next/link";
import { GlyphExisting, GlyphLand, GlyphPartial } from "@/components/Graphics";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Two services: Advisory, to understand what a hotel development or change would involve; and Development Management, to guide the development as a whole.",
};

const situations = [
  {
    Glyph: GlyphLand,
    t: "Undeveloped land",
    q: "What could this site become, and what would it take?",
    items: ["The potential scale of a hotel on the site", "The likely development cost", "The likely timeline"],
  },
  {
    Glyph: GlyphPartial,
    t: "Partially built project",
    q: "What would it take to finish what has been started?",
    items: ["What is required to complete the project", "Design and cost implications of completing it"],
  },
  {
    Glyph: GlyphExisting,
    t: "Existing hotel",
    q: "What would a change of brand, category or operator require?",
    items: [
      "Repositioning or rebranding the hotel",
      "Changing its category",
      "Preparing it for a hotel operator",
    ],
  },
];

const preCon = [
  {
    t: "Design Management",
    items: [
      "Brief development and consultant appointment",
      "Multidisciplinary coordination framework",
      "Structured design reviews and approvals",
      "Operator / brand technical interface",
    ],
  },
  {
    t: "Cost Management",
    items: [
      "Integrated with design, stage by stage",
      "Budgetary cost plan and schematic validation",
      "BOQ preparation and pre-tender estimate",
      "Value engineering where required",
    ],
  },
  {
    t: "Tender Management",
    items: [
      "Tender strategy and procurement packaging",
      "Tender documentation and BOQs",
      "Technical evaluation and bid alignment",
      "Contractor recommendation and award support",
    ],
  },
  {
    t: "Programme Management",
    items: [
      "Master project schedule",
      "Ownership of the design, procurement and construction schedule",
      "Long-lead procurement worked back from the construction programme",
      "Critical path and early risk identification",
    ],
  },
];

const construction = [
  {
    t: "Programme & sequencing",
    items: ["Construction programme and sequence", "Work carried out per Line of Balance, in a defined sequence"],
  },
  {
    t: "Resourcing & logistics",
    items: ["Proposed manpower deployment", "Site logistics planning, reviewed against the programme"],
  },
  {
    t: "Shop drawings & prototypes",
    items: [
      "Status of shop drawing approvals",
      "Prototypes developed and signed off with designers",
      "Stepping in where needed for production and installation quality",
    ],
  },
  {
    t: "Risk & compliance",
    items: ["Early warning on delays, non-compliances and risks", "A consistent, structured approach to construction"],
  },
];

const reports = [
  { cad: "Fortnightly", t: "Design report", d: "Design meeting agendas, RFIs, design change requests and sign-offs, open technical issues and document status — discipline by discipline." },
  { cad: "Monthly", t: "Monthly report", d: "Executive summary, design, statutory approvals, tenders, procurement, schedule, cost dashboard, construction milestones, risk register, key decisions and site photographs." },
  { cad: "Continuous", t: "Master project schedule", d: "Gantt-level tracking from design to tender, procurement, construction and fit-out, with resourcing." },
  { cad: "Every meeting", t: "Decision register", d: "Every key decision logged, owned and tracked to closure, reviewed at each design coordination meeting." },
];

export default function Services() {
  return (
    <>
      <section className="page-hero dark" data-index="02">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Two services. One question at their heart: what should be decided, and when?</h1>
          <p className="lede">
            Advisory helps you understand what a development or change would involve before you commit. Development
            Management guides the whole development once you do.
          </p>
          <div className="hero-ctas">
            <a href="#advisory" className="btn btn-ghost">01 · Advisory</a>
            <a href="#development-management" className="btn btn-ghost">02 · Development Management</a>
          </div>
        </div>
      </section>

      {/* ── Advisory ─────────────────────────────────────── */}
      <section className="section" id="advisory">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">01 · Advisory</span>
              <h2 style={{ marginTop: 18 }}>Understand what it would involve — then decide.</h2>
            </div>
            <p className="lede">
              Advisory studies and feasibility-related advice, covering early-stage design and cost, for greenfield,
              partially built and existing assets. Particularly useful where a brand conversion is being considered.
            </p>
          </div>
          <div className="situations">
            {situations.map(({ Glyph, t, q, items }, i) => (
              <Reveal key={t} className="situation" delay={i * 100}>
                <Glyph />
                <h3>{t}</h3>
                <p className="q">{q}</p>
                <ul>
                  {items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Development Management ───────────────────────── */}
      <section className="section ivory" id="development-management">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">02 · Development Management</span>
              <h2 style={{ marginTop: 18 }}>Guiding the development as a whole.</h2>
            </div>
            <div>
              <p className="lede">
                Development Management is broader than construction project management. It combines project management
                with hospitality-specific decision-making — including the decisions that shape construction, cost,
                programme and sequencing.
              </p>
            </div>
          </div>

          <div className="phases">
            <div className="phase">
              <span className="badge">Pre-construction · We lead &amp; own</span>
              <h3>Where cost is committed</h3>
              <p>
                Every key design, cost and procurement decision is made here — before a single works contract is signed.
                SOP leads these four workstreams directly, through our in-house team.
              </p>
              <div className="workstreams">
                {preCon.map((w) => (
                  <div className="workstream" key={w.t}>
                    <h4>{w.t}</h4>
                    <ul>{w.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="phase">
              <span className="badge">Construction · We audit, guide &amp; govern</span>
              <h3>The owner’s technical auditor</h3>
              <p>
                A local on-ground construction team gives the owner direct site control. SOP sits above it with
                fortnightly reviews, keeping construction disciplined, on sequence and governed.
              </p>
              <div className="workstreams">
                {construction.map((w) => (
                  <div className="workstream" key={w.t}>
                    <h4>{w.t}</h4>
                    <ul>{w.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  </div>
                ))}
              </div>
              <p className="muted mt-m" style={{ fontSize: 14 }}>
                Day-to-day execution, means, methods and site safety remain the responsibility of the appointed
                contractor and construction team.
              </p>
            </div>
          </div>
          <div className="thread">
            <span className="badge">Integrated across both phases</span>
            <p><b>Cost management</b>Stage-wise cost discipline from design through tender award, then monitoring of cost overruns after award.</p>
            <p><b>Programme management</b>One master schedule — owned and adhered to in pre-construction, audited through construction.</p>
          </div>
        </div>
      </section>

      {/* ── PMC vs DM ────────────────────────────────────── */}
      <section className="section dark">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Why a development manager</span>
            <h2 style={{ margin: "18px 0 24px" }}>Not just a PMC.</h2>
            <p className="lede">
              PMCs coordinate and supervise. SOP integrates hospitality expertise — operator standards, engineering
              systems, procurement strategy and cost alignment — into one accountable function.
            </p>
          </div>
          <table className="compare">
            <thead>
              <tr><th scope="col">What it gives the owner</th><th scope="col">Development management</th></tr>
            </thead>
            <tbody>
              <tr><td>Timelines</td><td>Decisions taken at the right stage, with less rework</td></tr>
              <tr><td>Cost</td><td>Stronger cost control and reduced scope creep</td></tr>
              <tr><td>Stakeholders</td><td>Governed coordination across every party</td></tr>
              <tr><td>Process</td><td>A structured, quality-driven process from concept to handover</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Reporting ────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What the client sees</span>
            <h2>Structured, recurring reporting.</h2>
            <p className="lede">Issued in SOP’s own reporting formats, so owners always know where design, cost, programme and risk stand.</p>
          </div>
          <div className="reports">
            {reports.map((r) => (
              <div className="report" key={r.t}>
                <span className="cad">{r.cad}</span>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-l" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-primary">Discuss your project <span className="arrow" aria-hidden="true">→</span></Link>
            <Link href="/projects" className="btn btn-ghost">See our projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
