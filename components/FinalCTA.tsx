import { ContactForm } from "./ContactForm";

export function FinalCTA() {
  return (
    <section
      id="book"
      className="relative overflow-hidden border-t border-bone/10 bg-gradient-to-b from-ink-900 to-ink-950 py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(191,87,0,0.2),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="kicker">Last call</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
              The Efficiency Gap is widening. Don&apos;t get left on the wrong
              side.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-bone/80">
              The companies winning in 2026 aren&apos;t the ones with the most
              employees — they&apos;re the ones with the best systems. Let a
              Texas team build yours.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-bone/80">
              <Check>Free 30-minute strategy call with a senior architect</Check>
              <Check>Pre-call workflow map delivered before we talk</Check>
              <Check>No decks, no fluff — walk away with a plan either way</Check>
            </ul>

            <div className="mt-10 rounded-xl border border-rust-500/30 bg-rust-500/5 p-5">
              <p className="text-sm text-bone">
                <span className="font-semibold text-rust-500">Heads up:</span>{" "}
                Only <span className="font-semibold">4 spots</span> available
                for new implementations this month. We cap new engagements to
                guarantee high-touch delivery — once they&apos;re gone, the next
                opening is in the following quarter.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactForm id="book-form" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sage/20 text-sage">
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
          <path
            fillRule="evenodd"
            d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}
