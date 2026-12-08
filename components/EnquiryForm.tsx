"use client";

import { useEffect, useRef, useState } from "react";
import { LIMITS, normalise, validate, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { contacts } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const EMPTY: EnquiryInput = { name: "", email: "", phone: "", message: "" };

export default function EnquiryForm() {
  const [values, setValues] = useState<EnquiryInput>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;

    const input = normalise(values);
    const found = validate(input);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    const website = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus({ kind: "sent" });
        setValues(EMPTY);
      } else if (res.status === 400 && data.fields) {
        setErrors(data.fields);
        setStatus({ kind: "idle" });
      } else if (data.error === "not_configured") {
        setStatus({
          kind: "error",
          message: "Online enquiries aren’t connected yet. Your message has not been sent — please email or call us directly.",
        });
      } else {
        setStatus({
          kind: "error",
          message: data.message ?? "Sorry — your message could not be sent. Please try again, or email or call us directly.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn’t reach the server. Please check your connection and try again, or email us directly.",
      });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const field = (k: keyof EnquiryInput) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `f-${k}-err` : undefined,
  });

  if (status.kind === "sent") {
    return (
      <div className="form-status ok" role="status" tabIndex={-1} ref={statusRef}>
        <strong>Thank you — your enquiry has been sent.</strong>
        <br />
        A member of the SOP team will be in touch.{" "}
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus({ kind: "idle" });
          }}
          style={{ background: "none", border: 0, padding: 0, color: "inherit", textDecoration: "underline", cursor: "pointer", font: "inherit" }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-describedby="form-note">
      <div className="form-row">
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor="f-name">Name</label>
          <input {...field("name")} type="text" autoComplete="name" maxLength={LIMITS.name} required />
          {errors.name && <span className="err" id="f-name-err">{errors.name}</span>}
        </div>
        <div className="field" data-invalid={!!errors.phone}>
          <label htmlFor="f-phone">Phone</label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} required />
          {errors.phone && <span className="err" id="f-phone-err">{errors.phone}</span>}
        </div>
      </div>
      <div className="field" data-invalid={!!errors.email}>
        <label htmlFor="f-email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={LIMITS.email} required />
        {errors.email && <span className="err" id="f-email-err">{errors.email}</span>}
      </div>
      <div className="field" data-invalid={!!errors.message}>
        <label htmlFor="f-message">Your project or enquiry</label>
        <textarea
          {...field("message")}
          maxLength={LIMITS.message}
          required
          placeholder="For example: the site or hotel, its location, and the question you are facing."
        />
        {errors.message ? (
          <span className="err" id="f-message-err">{errors.message}</span>
        ) : (
          <span className="hint">{values.message.length} / {LIMITS.message}</span>
        )}
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "error" && (
        <div className="form-status err" role="alert" tabIndex={-1} ref={statusRef}>
          {status.message}{" "}
          {contacts.map((c, i) => (
            <span key={c.email}>
              {i > 0 && " · "}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </span>
          ))}
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center" }}>
        <button className="btn btn-primary" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send enquiry"} <span className="arrow" aria-hidden="true">→</span>
        </button>
        <span id="form-note" className="form-note">All fields are required. Your details are used only to respond to your enquiry.</span>
      </div>
    </form>
  );
}
