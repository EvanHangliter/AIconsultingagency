"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitLead, type LeadFormState } from "@/app/actions";

const initialState: LeadFormState = { status: "idle", message: "" };

export function ContactForm({ id = "audit" }: { id?: string }) {
  const [state, formAction] = useActionState(submitLead, initialState);

  if (state.status === "success") {
    return (
      <div
        id={id}
        className="rounded-2xl border border-rust-500/40 bg-ink-900/80 p-7 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <div className="flex items-start gap-3">
          <div className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-sage" />
          <div>
            <h3 className="text-lg font-semibold text-bone">
              Request received.
            </h3>
            <p className="mt-2 text-sm text-bone/80">{state.message}</p>
            <p className="mt-4 text-xs text-bone/50">
              Prefer to book directly? Reply to our confirmation email with your
              preferred 30-minute window.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      action={formAction}
      className="rounded-2xl border border-bone/10 bg-ink-900/80 p-6 shadow-2xl shadow-black/40 backdrop-blur sm:p-7"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="kicker">Free AI Efficiency Audit</span>
        <span className="text-xs text-bone/50">~30 min · No pitch deck</span>
      </div>
      <h2 className="text-xl font-semibold text-bone">
        See the 20+ hours a week your team is leaking.
      </h2>
      <p className="mt-1 text-sm text-bone/70">
        Tell us about your business. A Texas-based strategist will map your top
        three automation opportunities before the call even starts.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            Your name<span className="text-rust-500"> *</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="input"
            placeholder="Jane Rodriguez"
          />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Work email<span className="text-rust-500"> *</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="input"
            placeholder="jane@company.com"
          />
        </div>
        <div>
          <label htmlFor="company" className="label">
            Company<span className="text-rust-500"> *</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            className="input"
            placeholder="Rodriguez Roofing, LLC"
          />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="input"
            placeholder="(512) 555-0142"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="employees" className="label">
            Team size
          </label>
          <select id="employees" name="employees" className="input" defaultValue="">
            <option value="" disabled>
              Select range
            </option>
            <option>1–10</option>
            <option>11–50</option>
            <option>51–200</option>
            <option>201–500</option>
            <option>500+</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className="label">
            Where is the bottleneck?
          </label>
          <textarea
            id="details"
            name="details"
            rows={3}
            className="input"
            placeholder="Ex: Sales team is spending 15+ hrs/week copying quotes between QuickBooks and our CRM."
          />
        </div>
      </div>

      {state.status === "error" && (
        <p className="mt-4 text-sm text-rust-500" role="alert">
          {state.message}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <p className="text-xs text-bone/50">
          Only <span className="font-semibold text-bone/80">4 audits</span> left
          this month.
        </p>
      </div>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-primary disabled:opacity-70"
    >
      {pending ? "Sending…" : "Get My Free AI Efficiency Audit →"}
    </button>
  );
}
