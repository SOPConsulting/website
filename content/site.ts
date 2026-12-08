export const site = {
  name: "SOP",
  fullName: "Strategic Oversight Partners",
  tagline: "Development Management Consultants for Hospitality Projects",
  description:
    "SOP (Strategic Oversight Partners) is a hospitality development manager and advisor. We guide hotel owners and landowners through the decisions that set a project’s cost, time and delivery.",
  nav: [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/team", label: "Team" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact Us" },
  ],
};

/**
 * Contact details as printed on the presentation's closing slide:
 * "Anisha@sopconsulting.in ; manish@sopconsulting.in | [+91 98101 00243; +91 9811271823]"
 * The phone numbers are listed in the same order as the emails; the pairing
 * below assumes that order. CONFIRM BEFORE LAUNCH.
 */
export const contacts = [
  {
    name: "Manish Sachdeva",
    role: "Co-Founder",
    email: "manish@sopconsulting.in",
    phoneDisplay: "+91 98112 71823",
    phoneHref: "+919811271823",
  },
  {
    name: "Anisha Sachdeva",
    role: "Co-Founder",
    email: "anisha@sopconsulting.in",
    phoneDisplay: "+91 98101 00243",
    phoneHref: "+919810100243",
  },
];

export const isDraft = process.env.NEXT_PUBLIC_DRAFT !== "false";
