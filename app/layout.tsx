import type { Metadata, Viewport } from "next";
import { Inter, Jost } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { isDraft, site } from "@/content/site";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-jost", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.fullName} (SOP) — Hospitality Development Management`, template: `%s — SOP` },
  description: site.description,
  // Keep the draft out of search engines until launch.
  robots: isDraft ? { index: false, follow: false } : { index: true, follow: true },
  icons: { icon: "/brand/sop-mark.png" },
};

export const viewport: Viewport = { themeColor: "#faf8f4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jost.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {isDraft && (
          <div className="draft-banner">
            Draft for review — amber notes mark items awaiting confirmation. <Link href="/review">See the full review list</Link>
          </div>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
