import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { isDraft } from "@/content/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      {isDraft && (
        <div className="draft-banner">
          Draft for review — amber notes mark items awaiting confirmation. <Link href="/review">See the full review list</Link>
        </div>
      )}
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
