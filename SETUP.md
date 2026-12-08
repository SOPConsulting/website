# SOP website: setup

Next.js 15 (App Router). Run `npm install`, then `npm run dev` and open http://localhost:3000.

## Environment variables

| Variable | Where | Value |
|---|---|---|
| `RESEND_API_KEY` | Server only | Resend API key with "Sending access" |
| `ENQUIRY_TO` | Server only | Inbox(es) for enquiries, comma-separated. **Confirm before launch.** |
| `ENQUIRY_FROM` | Server only | e.g. `SOP Website <enquiries@sopconsulting.in>`. Must be on a domain verified in Resend. Optional: defaults to `enquiries@$RESEND_EMAIL_DOMAIN`, which the Vercel Resend integration sets. |
| `SITE_PASSWORD` | Server only | Password for the private preview. The site stays locked if this is unset. |
| `NEXT_PUBLIC_DRAFT` | Public | `true` shows review notes and blocks indexing. Set `false` at launch. |

Until all three Resend variables are set, the form returns an error and sends nothing. It never shows a false "sent" message.

## 1. Resend (enquiry email)

1. Sign up at resend.com with an SOP-controlled email (not a personal one).
2. Read and accept the **Terms of Service**, **Privacy Policy** and **Acceptable Use Policy** at sign-up. They govern sending from your domain. Only you can accept them, on SOP's behalf.
3. Go to **Domains → Add domain** and enter `sopconsulting.in`. A subdomain such as `mail.sopconsulting.in` keeps the website's email separate from your main mailbox reputation.
4. Add the DNS records Resend shows (an SPF TXT/MX pair and a DKIM TXT) at your domain's DNS provider. Wait for **Verified**.
5. Go to **API Keys → Create**, choose permission "Sending access", and limit it to that domain. Copy the key once, straight into Vercel. Don't email or commit it.
6. Free plan: roughly 3,000 emails a month and 100 a day at the time of writing. Check resend.com/pricing.

## 2. Vercel (hosting)

1. Sign in to vercel.com with GitHub as **SOPConsulting**, and accept Vercel's Terms of Service.
2. **Plan:** Vercel's Hobby plan is for personal, non-commercial use only. A business website should use **Pro**. Netlify and Cloudflare are alternatives.
3. Go to **Add New → Project**, import `SOPConsulting/website`, and keep the detected Next.js settings.
4. Under **Settings → Environment Variables**, add the four variables above. `RESEND_*` and `ENQUIRY_*` should not be exposed to the browser.
5. Deploy. Test the form on the preview URL.
6. **Don't attach the live domain** until SOP says so. Then set `NEXT_PUBLIC_DRAFT=false` and redeploy.

## Spam protection in place

Spam protection uses a hidden honeypot field, a minimum fill time, a same-origin check and a per-instance rate limit. If spam becomes a problem, add Cloudflare Turnstile.

## Content

Editable content lives in `content/` (`projects.ts`, `team.ts`, `site.ts`). Outstanding items are listed at `/review` while in draft mode.
