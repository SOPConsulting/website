/**
 * SOP project list.
 *
 * Source: SOP_Client_Presentation-4.pptx, slides 18–22 ("Consultant to DS Group"
 * and "Broader Portfolio — Development Management Projects"), plus Westin Nagpur
 * as instructed by SOP.
 *
 * EXCLUDED on purpose: slide 23 "Prior Project Experience" (projects handled by
 * the principals with previous organisations). Those are not SOP engagements.
 *
 * Rules: only facts given in the source. No areas, room counts, costs or dates
 * have been supplied, so none are shown. `area` stays undefined until supplied
 * (include the unit, e.g. "18,500 sq m" or "2.1 lakh sq ft").
 */

export type Engagement = "Development Management" | "Design Management & Cost Control";

export type Project = {
  slug: string;
  name: string;
  location: string;
  status: string;
  /** Simplified status bucket used for filtering */
  phase: "Design" | "Construction" | "Renovation" | "Completed";
  engagement: Engagement;
  /** SOP's role / scope as stated in the source */
  scope: string;
  description?: string;
  area?: string;
  owner?: string;
  architect?: string;
  interiorDesigner?: string;
  image?: { src: string; alt: string; kind: "rendering" | "drawing" | "photograph" | "image" };
  group?: "DS Group portfolio";
  featured?: boolean;
  /** Items the reviewer must confirm before launch */
  review?: string[];
};

const DS_SCOPE =
  "Design Management & Cost Control; Tender & Procurement support; Design supervision during construction.";

export const projects: Project[] = [
  {
    slug: "westin-nagpur",
    name: "Westin Nagpur",
    location: "Nagpur",
    status: "Under construction",
    phase: "Construction",
    engagement: "Development Management",
    scope: "Development Manager — full development management.",
    description:
      "SOP is the Development Manager for Westin Nagpur, guiding the development as a whole through construction.",
    featured: true,
    review: [
      "Photograph to be supplied by SOP.",
      "Area (with unit), architect and interior designer not yet supplied.",
    ],
  },
  {
    slug: "jw-marriott-dharamshala",
    name: "JW Marriott Dharamshala",
    location: "Dharamshala",
    status: "Design ongoing",
    phase: "Design",
    engagement: "Development Management",
    scope: "Development Management.",
    description:
      "A hillside hotel in design, with SOP engaged for development management. The site section shows the building stepping down the slope from the drop-off level.",
    owner: "Confidential",
    architect: "VIA Design, New Delhi",
    interiorDesigner: "To be appointed",
    image: {
      src: "/images/projects/jw-marriott-dharamshala.jpg",
      alt: "Section drawing of the JW Marriott Dharamshala hotel stepping down a hillside",
      kind: "drawing",
    },
    featured: true,
    review: [
      "Additional photographs to be supplied by SOP.",
      "Area (with unit) not yet supplied.",
    ],
  },

  // ── DS Group portfolio (slides 18–19) ────────────────────────────
  {
    slug: "radisson-blu-kolkata",
    name: "Radisson Blu",
    location: "Kolkata",
    status: "Construction ongoing",
    phase: "Construction",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "AEON, New Delhi",
    interiorDesigner: "Reza Kabul Architects",
    image: { src: "/images/projects/radisson-blu-kolkata.jpg", alt: "Rendering of Radisson Blu Kolkata", kind: "rendering" },
    group: "DS Group portfolio",
  },
  {
    slug: "radisson-blu-guwahati",
    name: "Radisson Blu",
    location: "Guwahati",
    status: "Expansion ongoing",
    phase: "Construction",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "RK Associates, New Delhi",
    interiorDesigner: "Reza Kabul Architects",
    image: { src: "/images/projects/radisson-blu-guwahati.jpg", alt: "Rendering of the Radisson Blu Guwahati expansion", kind: "rendering" },
    group: "DS Group portfolio",
  },
  {
    slug: "radisson-individuals-nainital",
    name: "Radisson Individuals",
    location: "Nainital",
    status: "Renovation ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "Tekton Architects, New Delhi",
    interiorDesigner: "Tekton Architects, New Delhi",
    image: { src: "/images/projects/radisson-individuals-nainital.jpg", alt: "Radisson Individuals Nainital", kind: "image" },
    group: "DS Group portfolio",
  },
  {
    slug: "jim-corbett-rooms",
    name: "Radisson Individuals — Rooms",
    location: "Jim Corbett",
    status: "Renovation ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "Tekton Architects, New Delhi",
    interiorDesigner: "Tekton Architects, New Delhi",
    image: { src: "/images/projects/jim-corbett-rooms.jpg", alt: "Guest room, Radisson Individuals Jim Corbett", kind: "image" },
    group: "DS Group portfolio",
  },
  {
    slug: "jim-corbett-spa",
    name: "Radisson Individuals — Spa",
    location: "Jim Corbett",
    status: "Renovation ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "Tekton Architects, New Delhi",
    interiorDesigner: "Tekton Architects, New Delhi",
    image: { src: "/images/projects/jim-corbett-spa.jpg", alt: "Spa, Radisson Individuals Jim Corbett", kind: "image" },
    group: "DS Group portfolio",
  },
  {
    slug: "jim-corbett-restaurant",
    name: "Radisson Individuals — Restaurant",
    location: "Jim Corbett",
    status: "Renovation ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: DS_SCOPE,
    owner: "DS Group, Noida",
    architect: "Tekton Architects, New Delhi",
    interiorDesigner: "Tekton Architects, New Delhi",
    image: { src: "/images/projects/jim-corbett-restaurant.jpg", alt: "Restaurant, Radisson Individuals Jim Corbett", kind: "image" },
    group: "DS Group portfolio",
  },

  // ── Broader portfolio (slides 20–22) ─────────────────────────────
  {
    slug: "nagrota-retail-hotel",
    name: "Retail-cum-Hotel Complex",
    location: "Nagrota",
    status: "Design ongoing",
    phase: "Design",
    engagement: "Development Management",
    scope: "Development Management.",
    owner: "Confidential",
    architect: "DYAR Architects, Dharamshala",
    interiorDesigner: "DYAR Architects, Dharamshala",
    image: { src: "/images/projects/nagrota-retail-hotel.jpg", alt: "Rendering of the retail-cum-hotel complex at Nagrota", kind: "rendering" },
  },
  {
    slug: "taj-gateway-mohali",
    name: "Taj Gateway",
    location: "Mohali",
    status: "Design ongoing",
    phase: "Design",
    engagement: "Design Management & Cost Control",
    scope: "Design Management & Cost Control.",
    owner: "DB Precision, Chandigarh",
    architect: "Habitat Architects, Ludhiana",
    interiorDesigner: "House of Elm, Mumbai",
    image: { src: "/images/projects/taj-gateway-mohali.jpg", alt: "Rendering of Taj Gateway Mohali", kind: "rendering" },
  },
  {
    slug: "10-boulevard-gurgaon",
    name: "10 Boulevard",
    location: "Gurgaon",
    status: "Construction ongoing",
    phase: "Construction",
    engagement: "Development Management",
    scope: "Development Management.",
    owner: "Moppers & Tiara, Gurgaon",
    architect: "City Scape, New Delhi",
    interiorDesigner: "Nexus Architects (façade & interiors)",
    image: { src: "/images/projects/10-boulevard-gurgaon.jpg", alt: "Rendering of 10 Boulevard, Gurgaon", kind: "rendering" },
  },
  {
    slug: "downtown-resort-dharuhera",
    name: "Downtown Resort",
    location: "Dharuhera",
    status: "Completed",
    phase: "Completed",
    engagement: "Development Management",
    scope: "Development Management.",
    owner: "K. R. Motels, Gurgaon",
    architect: "Nexus Architects, New Delhi",
    interiorDesigner: "Nexus Architects, New Delhi",
    image: { src: "/images/projects/downtown-resort-dharuhera.jpg", alt: "Downtown Resort, Dharuhera", kind: "image" },
    review: ["Completed project — confirm it was delivered as an SOP engagement (not a principal's prior role)."],
  },
  {
    slug: "open-tap-bars-gurgaon",
    name: "Open-Tap Bars",
    location: "Gurgaon",
    status: "Completed",
    phase: "Completed",
    engagement: "Development Management",
    scope: "Development Management.",
    owner: "Open Tap Group, Gurgaon",
    architect: "Nexus Architects, New Delhi",
    interiorDesigner: "Nexus Architects, New Delhi",
    image: { src: "/images/projects/open-tap-bars-gurgaon.jpg", alt: "Open-Tap bar interior, Gurgaon", kind: "image" },
    review: ["Completed project — confirm it was delivered as an SOP engagement (not a principal's prior role)."],
  },
  {
    slug: "marriott-bangalore",
    name: "Marriott",
    location: "Bangalore",
    status: "Renovation design ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: "Design Management & Cost Control; design supervision during construction for ADD.",
    owner: "Chalet Hotels, Mumbai",
    interiorDesigner: "KWIC",
    image: { src: "/images/projects/marriott-bangalore.jpg", alt: "Marriott Bangalore", kind: "image" },
    review: ["Scope says 'ADD' — confirm the meaning of the abbreviation for public use."],
  },
  {
    slug: "westin-hyderabad",
    name: "Westin",
    location: "Hyderabad",
    status: "Renovation design ongoing",
    phase: "Renovation",
    engagement: "Design Management & Cost Control",
    scope: "Design Management & Cost Control; design supervision during construction for ADD.",
    owner: "Chalet Hotels, Mumbai",
    interiorDesigner: "P-49, Bangkok",
    image: { src: "/images/projects/westin-hyderabad.jpg", alt: "Westin Hyderabad", kind: "image" },
    review: ["Scope says 'ADD' — confirm the meaning of the abbreviation for public use."],
  },
  {
    slug: "hyatt-centric-kathmandu",
    name: "Hyatt Centric",
    location: "Kathmandu",
    status: "Completed",
    phase: "Completed",
    engagement: "Development Management",
    scope: "Development Management.",
    owner: "City Hotel, Kathmandu",
    architect: "ASA, New Delhi",
    interiorDesigner: "MMAC, Dubai",
    image: { src: "/images/projects/hyatt-centric-kathmandu.jpg", alt: "Guest room rendering, Hyatt Centric Kathmandu", kind: "rendering" },
    review: ["Completed project — confirm it was delivered as an SOP engagement (not a principal's prior role)."],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const portfolioProjects = projects.filter((p) => !p.featured);
