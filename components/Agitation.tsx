export function Agitation() {
  return (
    <section id="problem" className="relative border-t border-bone/10 bg-ink-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="kicker">The diagnosis</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-bone sm:text-4xl">
            Is your AI a tool — or a toy?
          </h2>
          <p className="mt-4 text-lg text-bone/70">
            If any of these sound familiar, you&apos;re not alone. You&apos;re
            also not integrated. Every week you wait, a faster competitor in
            Austin, Dallas, or Houston pulls further ahead.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <PainCard
            number="01"
            title="The Tool Trap"
            body="You're paying for 10+ AI subscriptions, but your team is still manually moving data between them. The invoice grows. The hours don't shrink."
          />
          <PainCard
            number="02"
            title="The Fragility Factor"
            body="You built a Zap or a prompt that worked yesterday — and broke today. You don't have time to be a full-time debugger."
          />
          <PainCard
            number="03"
            title="The Quality Gap"
            body="AI-generated output sounds like a robot. Your humans spend more time fixing the AI than doing their actual jobs."
          />
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm text-bone/60">
          <span className="font-semibold text-bone/80">The cost of waiting:</span>{" "}
          A 15-person SMB leaking 20 hours a week to manual work is burning
          roughly <span className="text-rust-500">$78,000/year</span> in payroll
          on tasks a well-built agent handles in minutes.
        </p>
      </div>
    </section>
  );
}

function PainCard({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <div className="group relative rounded-2xl border border-bone/10 bg-ink-900/60 p-7 transition hover:border-rust-500/50 hover:bg-ink-900">
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl font-semibold text-rust-500">
          {number}
        </span>
        <span className="h-px flex-1 ml-4 bg-bone/10" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-bone">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-bone/70">{body}</p>
    </div>
  );
}
