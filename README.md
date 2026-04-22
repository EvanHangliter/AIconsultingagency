# Lone Star AI

High-conversion landing page for a Texas AI consulting agency serving SMBs. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Optimized for Vercel.

## Copy framework

- **Attention** → Hero with loss-aversion headline and above-the-fold contact form.
- **Agitation** → Three-card "Tool Trap / Fragility / Quality Gap" with a cost-of-waiting dollar figure.
- **Solution** → Workflow audit → Custom agents (human-in-the-loop) → Ongoing governance.
- **Desire** → Testimonials plus hard metrics (hours saved, payroll redirected).
- **Action** → Final CTA with scarcity ("4 spots this month") and a second form instance.

## Local development

```bash
npm install
npm run dev
```

The app runs on http://localhost:3000.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New → Project** and import the repo.
3. Keep the defaults — Vercel detects Next.js automatically.
4. (Optional) Add an environment variable `LEAD_WEBHOOK_URL` pointing to your CRM / Slack / Zapier intake endpoint. If unset, form submissions log to the Vercel function logs.
5. Click **Deploy**.

### One-line CLI alternative

```bash
npm i -g vercel
vercel
```

## Wiring the contact form to a real CRM

The form posts to a Server Action in [`app/actions.ts`](app/actions.ts). If `LEAD_WEBHOOK_URL` is set, each submission is forwarded as JSON:

```json
{
  "source": "lonestar-ai.com",
  "submittedAt": "2026-04-22T15:04:05.000Z",
  "name": "Jane Rodriguez",
  "email": "jane@company.com",
  "company": "Rodriguez Roofing, LLC",
  "phone": "(512) 555-0142",
  "employees": "11–50",
  "details": "Sales team copying quotes between QuickBooks and CRM…"
}
```

Point `LEAD_WEBHOOK_URL` at a Zapier/Make webhook, a HubSpot forms endpoint, or a Slack Incoming Webhook — no code changes required.

## Structure

```
app/
  layout.tsx       # Metadata + global styles
  page.tsx         # Composes the sections
  actions.ts       # Server Action — lead submission
  globals.css      # Tailwind + design tokens
components/
  Nav.tsx
  Hero.tsx         # Above-the-fold hero + contact form
  ContactForm.tsx  # Reusable lead form (two instances on the page)
  Agitation.tsx    # PAS — Problem
  Solution.tsx     # PAS — Solution / Process
  SocialProof.tsx  # Testimonials + metrics
  FinalCTA.tsx     # Scarcity + second form
  Footer.tsx
```
