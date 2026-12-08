"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo-link" aria-label="SOP — Strategic Oversight Partners, home">
          {/* Logo used at its native 310×250 proportions */}
          <Image src="/brand/sop-logo.png" alt="SOP" width={310} height={250} priority unoptimized style={{ height: 54, width: "auto" }} />
          <span className="logo-word">
            Strategic Oversight Partners
            <br />
            Hospitality Development
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={item.href === "/contact" ? "nav-cta" : undefined}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Main">
          <ul>
            <li>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
                Home <span aria-hidden="true">→</span>
              </Link>
            </li>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <small>{site.fullName} · {site.tagline}</small>
        </nav>
      )}
    </header>
  );
}
