import Link from "next/link";

// Kept deliberately plain: Next.js embeds the root not-found boundary in every
// page's payload, including the password page, so it must carry no site content.
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "24px 20px",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      <div>
        <p style={{ margin: 0, fontSize: 18 }}>Page not found.</p>
        <p style={{ margin: "16px 0 0", fontSize: 14 }}>
          <Link href="/">Return home</Link>
        </p>
      </div>
    </main>
  );
}
