import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReviewNote from "@/components/ReviewNote";
import Reveal from "@/components/Reveal";
import { team, type Person } from "@/content/team";

export const metadata: Metadata = {
  title: "Team",
  description: "SOP engagements are led directly by the founders, supported by senior specialists in MEP, cost and procurement, and design management.",
};

function PersonCard({ p }: { p: Person }) {
  const initials = p.name.split(" ").map((s) => s[0]).join("").slice(0, 2);
  return (
    <Reveal as="article" className="person row">
      <div className="portrait" style={p.photo ? undefined : { display: "grid", placeItems: "center" }}>
        {p.photo ? (
          <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width: 1000px) 300px, 100vw" />
        ) : (
          <div className="portrait pending" style={{ position: "absolute", inset: 0 }} aria-label="Photograph to follow" role="img">
            <span className="mono">{initials}</span>
          </div>
        )}
      </div>
      <div>
        <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>{p.name}</h2>
        <div className="role">{p.role}</div>
        {p.credentials && <p className="cred">{p.credentials}</p>}
        <div className="bio" style={p.credentials ? undefined : { marginTop: 18 }}>
          {p.bio.map((b) => <p key={b}>{b}</p>)}
        </div>
        <ReviewNote items={p.review} />
      </div>
    </Reveal>
  );
}

export default function Team() {
  const tiers: { label: string; people: Person[] }[] = [
    { label: "Founders", people: team.filter((p) => p.tier === "Founder") },
    { label: "Senior team", people: team.filter((p) => p.tier === "Senior team") },
    { label: "Design Management", people: team.filter((p) => p.tier === "Design Management") },
  ];
  return (
    <>
      <section className="page-hero dark" data-index="03">
        <div className="container">
          <span className="eyebrow">Team</span>
          <h1>Led by a founder. Every time.</h1>
          <p className="lede">
            Every SOP engagement is led directly by Anisha or Manish as Project Director — hands-on, not delegated to
            junior teams. Senior specialists oversee MEP engineering and cost and procurement on every project.
          </p>
        </div>
      </section>

      {tiers.map((tier, i) => (
        <section key={tier.label} className={`section-tight ${i % 2 ? "ivory" : ""}`}>
          <div className="container">
            <div className="tier-label">
              <span className="eyebrow">{tier.label}</span>
            </div>
            <div className="team-grid" style={{ gap: "clamp(48px,6vw,80px)" }}>
              {tier.people.map((p) => <PersonCard key={p.slug} p={p} />)}
            </div>
          </div>
        </section>
      ))}

      <section className="section-tight dark">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontWeight: 300, fontSize: "clamp(1.5rem,2.6vw,2rem)", maxWidth: "26ch" }}>Speak directly with a founder about your project.</h3>
          <Link href="/contact" className="btn btn-primary">Contact SOP <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
