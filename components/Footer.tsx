export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 text-sm text-bone/60 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="text-bone">
            Lone Star <span className="text-rust-500">AI</span>
          </p>
          <p className="mt-1">
            Built in Austin, TX. Serving SMBs across the Lone Star State.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <a href="#audit" className="hover:text-bone">
            Free audit
          </a>
          <a href="#solution" className="hover:text-bone">
            Process
          </a>
          <a href="#results" className="hover:text-bone">
            Results
          </a>
          <a
            href="mailto:hello@lonestar-ai.com"
            className="hover:text-bone"
          >
            hello@lonestar-ai.com
          </a>
        </div>
        <p className="text-xs text-bone/40">
          © {new Date().getFullYear()} Lone Star AI, LLC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
