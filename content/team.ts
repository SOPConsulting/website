/**
 * Team — source: presentation slides 15–17. Order set by SOP:
 * founders, senior associates, then Devendra (Design Management).
 */

export type Person = {
  slug: string;
  name: string;
  role: string;
  tier: "Founder" | "Senior team" | "Design Management";
  photo?: string;
  credentials?: string;
  bio: string[];
  review?: string[];
};

export const team: Person[] = [
  {
    slug: "manish-sachdeva",
    name: "Manish Sachdeva",
    role: "Co-Founder · Hospitality Design & Cost Strategy",
    tier: "Founder",
    photo: "/images/team/manish-sachdeva.jpg",
    credentials: "29+ years across design strategy, pre-construction and asset advisory",
    bio: [
      "Manish brings a rare dual vantage point: he has been both a hospitality asset owner and a seasoned project and design manager.",
      "He directed the full renovation and repositioning of a 5-acre urban resort, from concept to a profitable operational launch, and led the strategic repositioning, rebranding and financial turnaround of a loss-making property.",
      "His career spans Archetype Group and Vatika Group.",
    ],
  },
  {
    slug: "anisha-sachdeva",
    name: "Anisha Sachdeva",
    role: "Co-Founder · Design Management & Project Strategy",
    tier: "Founder",
    photo: "/images/team/anisha-sachdeva.jpg",
    credentials: "PMP-certified · FIDIC trained · 25+ years’ experience · 17 years in hospitality development",
    bio: [
      "Anisha’s expertise lies in process formulation, design governance, cost control and procurement strategy.",
      "She is Independent Strategic Advisor to DS Group across its entire hospitality portfolio, managing design and cost, and established SOP as an approved Technical Services Partner for Hilton Garden Inn projects.",
      "She previously led the Ascentis-360 vertical as Business Head, leading multiple projects and advisories worth ₹1,500 Cr.",
    ],
  },
  {
    slug: "somnath-chakravarty",
    name: "Somnath Chakravarty",
    role: "Senior Advisor · MEP Engineering",
    tier: "Senior team",
    photo: "/images/team/somnath-chakravarty.jpg",
    credentials: "40+ years in electro-mechanical engineering for high-end hospitality projects",
    bio: [
      "Somnath spent 28 years with Indian Hotels Company Ltd (Taj), as General Manager, Technical, followed by 10 years heading the Technical Department at Ascentis, a construction consultancy.",
      "He specialises in MEP systems from design through commissioning, and in full project lifecycle management from schematics to handover. At SOP he oversees MEP coordination and technical compliance on every project.",
    ],
    review: ["Presentation title is “Senior Advisor”; brief calls this role “senior associate”. Confirm the public title."],
  },
  {
    slug: "rajinder-malhotra",
    name: "Rajinder Malhotra",
    role: "Senior Advisor · Cost & Procurement",
    tier: "Senior team",
    photo: "/images/team/rajinder-malhotra.jpg",
    credentials: "38+ years in cost planning, tendering, procurement and financial closure",
    bio: [
      "Rajinder has deep expertise in FIDIC and GCC contracts across hotels, residential, commercial and large-format projects. He delivered the CWG Village (₹1,100 Cr, 29 towers, 1,148 apartments) at 95% financial closure.",
      "His select experience includes JW Marriott, Hyatt Place Gurgaon, Novotel Kolkata, Westin Rishikesh and Regenta Hyderabad. At SOP he oversees cost planning, procurement and QS discipline on every project.",
    ],
    review: ["Presentation title is “Senior Advisor”; brief calls this role “senior associate”. Confirm the public title."],
  },
  {
    slug: "devendra",
    name: "Devendra",
    role: "Head of Design Management",
    tier: "Design Management",
    bio: ["Devendra heads Design Management at SOP."],
    review: [
      "Surname, exact title, biography and photograph to be supplied.",
    ],
  },
];
