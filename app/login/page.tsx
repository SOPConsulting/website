import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Private preview", robots: { index: false, follow: false } };

export default function Login() {
  return (
    <section className="page-hero dark" style={{ minHeight: "70vh" }}>
      <div className="container" style={{ maxWidth: 520 }}>
        <span className="eyebrow">Private preview</span>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.2rem)", maxWidth: "none" }}>Enter the password to continue.</h1>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
