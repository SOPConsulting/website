/** Site-wide password gate. The password lives only in the SITE_PASSWORD env var. */

export const GATE_COOKIE = "sop_gate";

/** Cookie value derived from the password, so changing the password logs everyone out. */
export async function gateToken(password: string) {
  const data = new TextEncoder().encode(`sop-gate:v1:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
