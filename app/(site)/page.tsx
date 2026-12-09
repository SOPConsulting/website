import Image from "next/image";
import Link from "next/link";
import DecisionLine from "@/components/DecisionLine";
import { FeatureCard } from "@/components/ProjectCards";
import Reveal from "@/components/Reveal";
import { featuredProjects, projects } from "@/content/projects";
import { team } from "@/content/team";

const expertise = [
  ["Hospitality requirements", "Brand standards, operator approvals and the specialist inputs a hotel needs — understood before they become late changes."],
  ["Development", "One integrated path from brief and consultant appointment through design, procurement and delivery."],
  ["Construction", "Programme, sequence, resourcing, shop drawings and prototypes — independently checked on the owner’s behalf."],
  ["Cost", "Design decisions tested against the approved budget at every stage, from cost plan to tender award and beyond."],
  ["Programme & sequencing", "One master schedule, with long-lead procurement worked back from the construction programme."],
];

export default function Home() {
  const founders = team.filter((p) => p.tier === "Founder");
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero dark">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Hospitality advisory &amp; development management</span>
            <h1 style={{ marginTop: 26 }}>
              The right decisions, <em>at the right time.</em>
            </h1>
            <p className="lede">
              A hotel’s cost, programme and quality are largely set by decisions taken long before construction
              starts. SOP guides owners and landowners through those decisions — including the difficult ones — so
              design, cost and programme stay aligned from the first brief to handover.
            </p>
            <div className="hero-ctas">
              <Link href="/contact" className="btn btn-primary">
                Discuss your project <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Our two services
              </Link>
            </div>
          </div>
          <DecisionLine />
        </div>
      </section>

      {/* ── Who we work with ─────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Who we work with</span>
              <h2 style={{ marginTop: 18 }}>For owners building a hotel — often for the first time.</h2>
            </div>
            <p className="lede">
              A hotel involves 10–12 specialist consultants, strict brand standards and significant capital. Owners
              rarely have a single authority aligning all of it with their commercial objectives. SOP is that
              authority.
            </p>
          </div>
          <div className="audience">
            <Reveal>
              <span className="k">Land</span>
              <h3>Landowners considering a hotel</h3>
              <p>Before committing, understand what the site could hold, what it is likely to cost and how long it is likely to take.</p>
            </Reveal>
            <Reveal delay={100}>
              <span className="k">New build</span>
              <h3>First-time hotel owners</h3>
              <p>A clear sequence of decisions, an experienced voice at each one, and governance across every consultant and contractor.</p>
            </Reveal>
            <Reveal delay={200}>
              <span className="k">Existing assets</span>
              <h3>Owners of partly built or operating hotels</h3>
              <p>Know what it takes to complete a stalled project, or to reposition, rebrand or prepare a hotel for an operator.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Expertise ────────────────────────────────────── */}
      <section className="section ivory">
        <div className="container two-col wide-left">
          <div>
            <span className="eyebrow">Hospitality expertise</span>
            <h2 style={{ margin: "18px 0 24px" }}>We don’t produce the design or build the hotel. We make sure the right things get decided.</h2>
            <p className="muted" style={{ maxWidth: "52ch" }}>
              Projects rarely underperform for lack of creativity. They fail when teams don’t talk to each other, brands
              aren’t understood, and what’s designed doesn’t match what’s budgeted for — or what can actually be built.
            </p>
            <Link href="/about" className="text-link mt-m">
              Our approach <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="num-list">
            {expertise.map(([t, d]) => (
              <li key={t}>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Two ways to engage SOP</span>
            <h2>Advisory to decide. Development management to deliver.</h2>
          </div>
          <div className="service-pair">
            <div className="service-panel">
              <span className="idx">01</span>
              <h3>Advisory</h3>
              <p>Studies and feasibility advice that show what a proposed development or change would involve, so you decide with the facts in front of you.</p>
              <ul>
                <li>Undeveloped land — likely scale, development cost and timeline</li>
                <li>Partially built project — what it would take to complete</li>
                <li>Existing hotel — what repositioning, rebranding or a change of category would require</li>
              </ul>
              <Link href="/services#advisory" className="text-link mt-s">
                About Advisory <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="service-panel">
              <span className="idx">02</span>
              <h3>Development Management</h3>
              <p>More than construction project management: SOP guides the development as a whole, combining project management with hospitality-specific decision-making.</p>
              <ul>
                <li>Design, cost, tender and programme management — led and owned by SOP</li>
                <li>Technical audit and governance through construction</li>
                <li>Cost and programme discipline carried across both phases</li>
              </ul>
              <Link href="/services#development-management" className="text-link mt-s">
                About Development Management <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects ─────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Current projects</span>
              <h2 style={{ marginTop: 18 }}>Now in development.</h2>
            </div>
            <p className="lede">
              SOP is Development Manager on Westin Nagpur, now under construction, and on JW Marriott Dharamshala, now in
              design.
            </p>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <FeatureCard p={p} />
              </Reveal>
            ))}
          </div>
          <div className="mt-l">
            <Link href="/projects" className="text-link">
              All {projects.length} projects <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Background / team ────────────────────────────── */}
      <section className="section dark">
        <div className="container">
          <div className="two-col">
            <div>
              <span className="eyebrow">Founders’ experience</span>
              <h2 style={{ margin: "18px 0 24px" }}>Every engagement led by a founder.</h2>
              <p className="lede">
                Anisha or Manish Sachdeva acts as Project Director on every SOP engagement — hands-on, not delegated —
                supported by senior specialists in MEP engineering, cost and procurement, and design management.
              </p>
              <div style={{ display: "flex", gap: 18, marginTop: 36 }}>
                {founders.map((f) => (
                  <Link key={f.slug} href="/team" style={{ textDecoration: "none", flex: "0 1 180px" }}>
                    <div className="person">
                      <div className="portrait">
                        {f.photo && <Image src={f.photo} alt={f.name} fill sizes="180px" />}
                      </div>
                      <div>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: 17 }}>{f.name}</div>
                        <div style={{ fontSize: 13, color: "var(--muted-on-dark)" }}>Co-Founder</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href="/team" className="text-link mt-m">
                Meet the team <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <div>
              <div className="stats" style={{ gridTemplateColumns: "1fr" }}>
                {[
                  ["20+ yrs", "Combined hospitality experience"],
                  ["₹1,600 Cr+", "Total project mandates"],
                  ["25+", "Projects — new builds, renovations and conversions"],
                ].map(([v, l]) => (
                  <div className="stat" key={l} style={{ padding: "28px 0", borderLeft: 0, borderBottom: "1px solid var(--line-dark)" }}>
                    <div className="v">{v}</div>
                    <div className="l">{l}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "var(--muted-on-dark)", marginTop: 16 }}>Founders’ experience and expertise, across international and domestic hospitality brands.</p>
              <div className="certs">
                <div className="cert"><b>PMP®</b><span>Project Management Professional</span></div>
                <div className="cert"><b>PMOCP</b><span>PMO Certified Practitioner</span></div>
                <div className="cert"><b>FIDIC</b><span>Contracts trained</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section cta-band ivory">
        <div className="container">
          <div>
            <span className="eyebrow">Start with a conversation</span>
            <h2 style={{ marginTop: 18 }}>Have land, a half-built hotel or an asset to reposition? Tell us where it stands.</h2>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Contact SOP <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
