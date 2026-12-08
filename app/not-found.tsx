import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero dark" data-index="404">
      <div className="container">
        <span className="eyebrow">Page not found</span>
        <h1>This page isn’t part of the plan.</h1>
        <div className="hero-ctas">
          <Link href="/" className="btn btn-primary">Return home <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
