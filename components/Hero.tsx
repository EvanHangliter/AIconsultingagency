import { ContactForm } from "./ContactForm";

export function Hero() {
  return (
    <section id="top" className="hero-bg relative overflow-hidden">
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-20 pt-8 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-12">
        <div className="lg:col-span-7 xl:col-span-7">
          <span className="kicker">
            <span className="h-1.5 w-1.5 rounded-full bg-rust-500" />
            Austin · Dallas · Houston · San Antonio
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-bone sm:text-5xl lg:text-6xl">
            Stop hiring for grunt work.{" "}
            <span className="text-rust-500">
              Build an AI workforce that doesn&apos;t sleep.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-bone/80">
            Most Texas SMBs are <em>using</em> AI. Few are{" "}
            <span className="font-semibold text-bone">integrated</span>. We
            bridge the gap between fragmented tools and automated
            profitability — we audit your workflows, build your agents, and
            manage the systems so you can focus on high-level strategy.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#audit" className="btn-primary">
              Get My Free AI Efficiency Audit
            </a>
            <a href="#results" className="btn-secondary">
              See the 20-Hour Case Study
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-bone/10 pt-6">
            <Stat value="20+ hrs" label="Saved per week, per team" />
            <Stat value="< 30 days" label="From audit to first agent live" />
            <Stat value="100%" label="Human-in-the-loop review" />
          </dl>
        </div>

        <div className="lg:col-span-5 xl:col-span-5">
          <ContactForm />
          <p className="mt-3 text-center text-xs text-bone/50">
            Privacy-first. Your data is never sold, trained on, or leaked to a
            vendor.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="text-2xl font-semibold text-bone">{value}</dt>
      <dd className="mt-1 text-xs leading-snug text-bone/60">{label}</dd>
    </div>
  );
}
