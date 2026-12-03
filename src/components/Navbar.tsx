import { PricingLink } from "@/components/PricingLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BRAND_NAME } from "@/lib/config";

const navLinks = [
  { label: "Calculator", href: "#calculator" },
  { label: "Winning Products", href: "#vault" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-[#090D16]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={`${BRAND_NAME} home`}>
          <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
            <path
              d="M18 3.5C14.1 9 7.5 15.3 7.5 21.7a10.5 10.5 0 0 0 21 0C28.5 15.3 21.9 9 18 3.5Z"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <path d="m12.5 23 4-4 3 2 5-6m-4 0h4v4" fill="none" stroke="var(--accent-ink)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          </svg>
          <span className="text-sm font-semibold tracking-tight text-foreground sm:text-base">{BRAND_NAME}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <PricingLink
            className="primary-action inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Join VIP · <span className="font-mono tabular-nums">₹499</span></span>
            <span className="hidden sm:inline">Join VIP — <span className="font-mono tabular-nums">₹499/mo</span></span>
          </PricingLink>
        </div>
      </div>
    </header>
  );
}
