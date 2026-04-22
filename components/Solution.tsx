export function Solution() {
  return (
    <section
      id="solution"
      className="relative border-t border-bone/10 bg-gradient-to-b from-ink-950 to-ink-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="kicker">Our process</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-bone sm:text-4xl">
              We don&apos;t just &ldquo;install&rdquo; AI. We re-engineer your
              business for the 2026 economy.
            </h2>

            <blockquote className="mt-8 border-l-2 border-rust-500 pl-5 text-lg italic text-bone/80">
              &ldquo;The secret to AI isn&apos;t the model — it&apos;s the
              architecture.&rdquo;
            </blockquote>
            <p className="mt-3 text-sm text-bone/50">
              — Lone Star AI founding principle
            </p>

            <a href="#audit" className="btn-primary mt-8">
              Start with a workflow audit
            </a>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-5">
              <Step
                n="1"
                title="Workflow Auditing"
                body="We map your human bottlenecks before we write a single line of code. If the process is broken, automating it only breaks it faster."
              />
              <Step
                n="2"
                title="Custom Agent Integration"
                body={
                  <>
                    We build <strong className="text-bone">Human-in-the-loop</strong> systems.
                    AI does 80% of the heavy lifting; your experts provide the
                    final 20% of magic — so your brand voice, your compliance,
                    and your customer trust never slip.
                  </>
                }
              />
              <Step
                n="3"
                title="Ongoing Governance"
                body="AI models drift. APIs change. Prompts decay. We provide managed services so your AI workforce stays accurate, updated, and audit-ready — without you becoming a full-time debugger."
              />
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <li className="flex gap-5 rounded-2xl border border-bone/10 bg-ink-900/70 p-6 transition hover:border-rust-500/40">
      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-rust-500/15 font-display text-lg font-semibold text-rust-500 ring-1 ring-rust-500/40">
        {n}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-bone">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-bone/70">{body}</p>
      </div>
    </li>
  );
}
