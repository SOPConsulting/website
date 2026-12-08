"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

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
    setError(
      res?.status === 401
        ? "That password isn’t right."
        : res?.status === 503
          ? "The site password hasn’t been set up on the server yet."
          : "Something went wrong. Please try again."
    );
  }

  return (
    <form onSubmit={onSubmit} className="form" style={{ marginTop: 36 }}>
      <div className="field" data-invalid={!!error}>
        <label htmlFor="pw" style={{ color: "var(--ivory)" }}>Password</label>
        <input id="pw" type="password" autoComplete="current-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <span className="err" role="alert" style={{ color: "#f0a39d" }}>{error}</span>}
      </div>
      <div>
        <button className="btn btn-primary" type="submit" disabled={busy || !password}>
          {busy ? "Checking…" : "Enter"} <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
