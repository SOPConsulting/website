import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { IconMail, IconPhone } from "@/components/Graphics";
import ReviewNote from "@/components/ReviewNote";
import { contacts } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Speak to SOP’s founders about your hotel site, project or existing asset.",
};

export default function Contact() {
  return (
    <>
      <section className="page-hero dark" data-index="05">
        <div className="container">
          <span className="eyebrow">Contact us</span>
          <h1>Tell us where your project stands.</h1>
          <p className="lede">
            Land you are considering, a project already under way, or a hotel you want to reposition: start with a short
            description and a founder will respond.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Speak to a founder</span>
            <h2 style={{ margin: "18px 0 32px", fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>Direct lines</h2>
            <div className="contact-cards">
              {contacts.map((c) => (
                <div className="contact-card" key={c.email}>
                  <h3>{c.name}</h3>
                  <span className="role">{c.role}</span>
                  <a href={`mailto:${c.email}`}><IconMail /> {c.email}</a>
                  <a href={`tel:${c.phoneHref}`}><IconPhone /> {c.phoneDisplay}</a>
                </div>
              ))}
            </div>
            <ReviewNote
              items={[
                "Emails and phone numbers are from the presentation’s closing slide, where the numbers are listed in the same order as the emails. Confirm which number belongs to Manish and which to Anisha, and that both are approved for public display.",
              ]}
            />
            <div className="mt-l">
              <h3 style={{ fontSize: "1.2rem", fontWeight: 500, marginBottom: 14 }}>Useful to include</h3>
              <ul className="muted" style={{ paddingLeft: 18, display: "grid", gap: 6, fontSize: 15.5 }}>
                <li>Where the site or hotel is</li>
                <li>Its current stage: land, design, partly built, or operating</li>
                <li>Any brand or operator already in discussion</li>
                <li>The decision or question you are facing</li>
              </ul>
            </div>
          </div>

          <div style={{ background: "var(--ivory)", padding: "clamp(24px,4vw,48px)" }}>
            <span className="eyebrow">Enquiry</span>
            <h2 style={{ margin: "18px 0 28px", fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>Send an enquiry</h2>
            <EnquiryForm />
            <ReviewNote
              items={[
                "Delivery requires RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM on the server (see SETUP.md). Until then the form shows an error and sends nothing.",
                "Confirm the inbox(es) that should receive enquiries.",
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
