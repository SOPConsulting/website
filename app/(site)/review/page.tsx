import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { isDraft } from "@/content/site";
import { team } from "@/content/team";

export const metadata: Metadata = { title: "Review checklist", robots: { index: false, follow: false } };

const general: [string, string[]][] = [
  [
    "Content & facts",
    [
      "Project areas: none supplied for any project. Provide each area with its unit (sq m / sq ft / acres).",
      "Westin Nagpur: photograph, area, architect and interior designer.",
      "JW Marriott Dharamshala: additional photographs; area.",
      "Confirm the completed projects (Downtown Resort Dharuhera, Open-Tap Bars Gurgaon, Hyatt Centric Kathmandu) were SOP engagements, not principals’ previous roles.",
      "Confirm owners, architects and interior designers may be named publicly.",
      "Confirm image rights for all project images taken from the presentation.",
      "‘ADD’ in the Marriott Bangalore / Westin Hyderabad scope: confirm the wording for public use.",
      "Homepage statistics (20+ years, ₹1,600 Cr+, 25+ projects) are labelled in the deck as founders’ experience; they are presented that way on the site. Confirm.",
    ],
  ],
  [
    "Team",
    [
      "Devendra: surname, title, biography and photograph.",
      "Somnath and Rajinder: the deck says ‘Senior Advisor’; the brief says ‘senior associate’. Confirm the public title.",
      "Confirm all biographies and photographs are approved for publication.",
    ],
  ],
  [
    "Contact & email",
    [
      "Confirm the phone number for each founder (the deck lists numbers in the same order as the emails).",
      "Confirm the inbox(es) for enquiries (ENQUIRY_TO).",
      "Create the Resend account, verify the sending domain and set the environment variables (see SETUP.md).",
    ],
  ],
  [
    "Launch",
    [
      "Hosting account and domain access.",
      "Set NEXT_PUBLIC_DRAFT=false for production. This removes these notes and allows search indexing.",
      "Brand: a vector (SVG) or higher-resolution logo would render more sharply than the 310×250 PNG from the deck.",
    ],
  ],
];

export default function Review() {
  if (!isDraft) notFound();
  const projectItems = projects.filter((p) => p.review?.length);
  const teamItems = team.filter((p) => p.review?.length);
  return (
    <section className="section">
      <div className="container narrow">
        <span className="eyebrow">Draft only — hidden at launch</span>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", margin: "18px 0 24px" }}>Review checklist</h1>
        <p className="lede">Everything we need confirmed or supplied before launch. Nothing on this list has been filled in with assumed facts.</p>

        {general.map(([h, items]) => (
          <div key={h} className="mt-l">
            <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: 14 }}>{h}</h2>
            <ul style={{ paddingLeft: 20, display: "grid", gap: 8 }}>
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}

        <div className="mt-l">
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: 14 }}>Flags by project</h2>
          <ul style={{ paddingLeft: 20, display: "grid", gap: 8 }}>
            {projectItems.map((p) => (
              <li key={p.slug}><b>{p.name}, {p.location}:</b> {p.review!.join(" ")}</li>
            ))}
          </ul>
        </div>
        <div className="mt-l">
          <h2 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: 14 }}>Flags by person</h2>
          <ul style={{ paddingLeft: 20, display: "grid", gap: 8 }}>
            {teamItems.map((p) => (
              <li key={p.slug}><b>{p.name}:</b> {p.review!.join(" ")}</li>
            ))}
          </ul>
        </div>
        <p className="mt-l"><Link href="/" className="text-link">Back to the site</Link></p>
      </div>
    </section>
  );
}
