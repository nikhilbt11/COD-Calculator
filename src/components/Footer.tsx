import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_NAME, TELEGRAM_DM_URL } from "@/lib/config";

const footerLinks = [
  { label: "Calculator", href: "#calculator" },
  { label: "Winning Products", href: "#vault" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070D1D] px-4 pb-5 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-7 pb-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xs">
            <Link href="/#top" className="inline-flex items-center gap-2.5" aria-label={`${BRAND_NAME} home`}>
              <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
                <path d="M18 3.5C14.1 9 7.5 15.3 7.5 21.7a10.5 10.5 0 0 0 21 0C28.5 15.3 21.9 9 18 3.5Z" fill="rgba(16,185,129,.12)" stroke="#10B981" strokeWidth="1.5" />
                <path d="m12.5 23 4-4 3 2 5-6m-4 0h4v4" fill="none" stroke="#34D399" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
              </svg>
              <span className="text-sm font-semibold tracking-tight text-white">{BRAND_NAME}</span>
            </Link>
            <p className="mt-2 text-xs leading-5 text-slate-500">Practical Indian COD product research, grounded in real RTO math.</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-slate-400 transition hover:text-white">
                {link.label}
              </Link>
            ))}
            <a href={TELEGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-400 transition hover:text-white">
              Telegram <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/[0.07] pt-4 text-[10px] leading-5 text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p className="sm:text-right">Calculator figures are estimates based on user inputs and Indian COD benchmarks, not guaranteed profits.</p>
        </div>
      </div>
    </footer>
  );
}
