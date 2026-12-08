import Image from "next/image";
import Link from "next/link";
import { contacts, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Image src="/brand/sop-mark.png" alt="" width={250} height={180} className="footer-mark" unoptimized />
            <p style={{ color: "var(--ivory)", fontFamily: "var(--font-display)", fontSize: 18, marginBottom: 6 }}>
              {site.fullName}
            </p>
            <p>{site.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              {site.nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Speak to a founder</h4>
            <ul>
              {contacts.map((c) => (
                <li key={c.email}>
                  <span style={{ color: "var(--ivory)" }}>{c.name}</span>
                  <br />
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                  <br />
                  <a href={`tel:${c.phoneHref}`}>{c.phoneDisplay}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {site.fullName}</span>
          <span>Hospitality advisory &amp; development management</span>
        </div>
      </div>
    </footer>
  );
}
