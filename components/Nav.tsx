import Link from "next/link";

export function Nav() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="#top" className="flex items-center gap-2">
          <LoneStarMark />
          <span className="text-lg font-semibold tracking-tight text-bone">
            Lone Star <span className="text-rust-500">AI</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#problem" className="text-sm text-bone/70 hover:text-bone">
            The Problem
          </a>
          <a href="#solution" className="text-sm text-bone/70 hover:text-bone">
            Our Process
          </a>
          <a href="#results" className="text-sm text-bone/70 hover:text-bone">
            Results
          </a>
          <a href="#book" className="text-sm text-bone/70 hover:text-bone">
            Book a Call
          </a>
        </nav>
        <a href="#audit" className="btn-primary hidden md:inline-flex">
          Free AI Audit
        </a>
      </div>
    </header>
  );
}

function LoneStarMark() {
  return (
    <span
      aria-hidden
      className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-rust-500 text-bone shadow-md shadow-rust-700/40"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2l2.39 6.95H22l-6.2 4.5L18.2 22 12 17.5 5.8 22l2.4-8.55L2 8.95h7.61L12 2z" />
      </svg>
    </span>
  );
}
