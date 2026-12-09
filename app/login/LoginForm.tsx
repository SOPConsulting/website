"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import styles from "./login.module.css";

export default function LoginForm() {
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res?.ok) {
      const next = params.get("next") ?? "/";
      // Only allow same-site relative paths.
      window.location.assign(next.startsWith("/") && !next.startsWith("//") ? next : "/");
      return;
    }
    setBusy(false);
    setError(res?.status === 401 ? "Incorrect password." : "Something went wrong. Please try again.");
  }

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <input
        className={styles.input}
        type="password"
        aria-label="Password"
        placeholder="Password"
        autoComplete="current-password"
        autoFocus
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button className={styles.button} type="submit" disabled={busy}>
        {busy ? "Checking…" : "Enter"}
      </button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
