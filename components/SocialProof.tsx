export function SocialProof() {
  return (
    <section
      id="results"
      className="relative border-t border-bone/10 bg-ink-950 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="kicker">The receipts</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-bone sm:text-4xl">
            From 40 hours of manual data entry to{" "}
            <span className="text-rust-500">4 minutes of AI verification.</span>
          </h2>
          <p className="mt-4 text-lg text-bone/70">
            We measure ourselves the way Texas SMBs do: hours saved, dollars
            kept, and deals closed — not tokens spent.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Testimonial
            quote="We saved 25 hours a week in our marketing department alone. The ROI was immediate."
            who="COO"
            where="Mid-Market Tech"
          />
          <Testimonial
            quote="Finally, an agency that understands that AI has to actually move the bottom line — not just look cool."
            who="Founder"
            where="E-commerce Group"
          />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-bone/10 bg-ink-900/60 p-8 md:grid-cols-4">
          <Metric value="2,400+" label="Human hours reclaimed" />
          <Metric value="$1.8M" label="Annualized payroll redirected" />
          <Metric value="42" label="Agents in production" />
          <Metric value="99.2%" label="Uptime on managed systems" />
        </div>
      </div>
    </section>
  );
}

function Testimonial({
  quote,
  who,
  where,
}: {
  quote: string;
  who: string;
  where: string;
}) {
  return (
    <figure className="rounded-2xl border border-bone/10 bg-ink-900/70 p-7">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="h-6 w-6 text-rust-500"
        fill="currentColor"
      >
        <path d="M7.17 6A5.17 5.17 0 002 11.17V18h6.83V11.17H5.41A1.76 1.76 0 017.17 9.4V6zm9 0a5.17 5.17 0 00-5.17 5.17V18h6.83V11.17h-3.42A1.76 1.76 0 0116.17 9.4V6z" />
      </svg>
      <blockquote className="mt-4 text-lg leading-relaxed text-bone">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 text-sm">
        <span className="font-semibold text-bone">{who}</span>
        <span className="text-bone/60"> · {where}</span>
      </figcaption>
    </figure>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold text-rust-500">
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-bone/60">
        {label}
      </div>
    </div>
  );
}
