import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import LoginForm from "./LoginForm";
import styles from "./login.module.css";

export const metadata: Metadata = {
  title: { absolute: "SOP Consulting" },
  description: "Private preview.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function Login() {
  return (
    <main className={styles.screen}>
      <div className={styles.box}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/sop-mark.png" alt="" className={styles.mark} />
        <p className={styles.name}>SOP Consulting</p>
        <p className={styles.note}>
          We are still working on the website right now.
          <br />
          If you have early access, please enter the password below.
        </p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
