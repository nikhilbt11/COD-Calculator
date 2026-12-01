import { PricingLink } from "@/components/PricingLink";
import { BRAND_NAME } from "@/lib/config";

const navLinks = [
  { label: "Calculator", href: "#calculator" },
  { label: "Winning Products", href: "#vault" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070D1D]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={`${BRAND_NAME} home`}>
          <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
            <path
              d="M18 3.5C14.1 9 7.5 15.3 7.5 21.7a10.5 10.5 0 0 0 21 0C28.5 15.3 21.9 9 18 3.5Z"
              fill="rgba(16,185,129,.12)"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <path d="m12.5 23 4-4 3 2 5-6m-4 0h4v4" fill="none" stroke="#34D399" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          </svg>
          <span className="text-sm font-semibold tracking-tight text-white sm:text-base">{BRAND_NAME}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <PricingLink
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 sm:px-4 sm:text-sm"
        >
          <span className="sm:hidden">Join VIP · <span className="font-mono tabular-nums">₹499</span></span>
          <span className="hidden sm:inline">Join VIP — <span className="font-mono tabular-nums">₹499/mo</span></span>
        </PricingLink>
      </div>
    </header>
  );
}
