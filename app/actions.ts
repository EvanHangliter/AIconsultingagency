"use server";

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitLead(
  _prev: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const employees = String(formData.get("employees") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();

  if (!name || !email || !company) {
    return {
      status: "error",
      message: "Name, work email, and company are required.",
    };
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return { status: "error", message: "Please enter a valid work email." };
  }

  // In production, forward to CRM / email / Slack webhook via env vars.
  // Keeping this dependency-free so it deploys cleanly on Vercel out of the box.
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const payload = {
    source: "lonestar-ai.com",
    submittedAt: new Date().toISOString(),
    name,
    email,
    company,
    phone,
    employees,
    details,
  };

  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Lead webhook failed", err);
    }
  } else {
    console.log("[lead]", payload);
  }

  return {
    status: "success",
    message:
      "You're on the list. A Lone Star AI strategist will reach out within one business day to schedule your audit.",
  };
}
