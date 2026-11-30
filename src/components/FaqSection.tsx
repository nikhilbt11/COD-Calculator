"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: <>How do I get access after paying <span className="font-mono tabular-nums">₹499</span>?</>,
    answer: <>After your Razorpay payment, you’ll be redirected to the confirmation page. Send your payment screenshot to us on Telegram using the link provided there, and we’ll send you a single-use invite to the private Margin Drops channel.</>,
  },
  {
    question: "Why pay for human-verified dossiers instead of AI spy tools?",
    answer: <>Global spy tools tend to surface US or AliExpress products, while AI tools can only estimate margins and supplier details. We manually check active <span className="font-mono tabular-nums">10+ day</span> Indian Meta ads, IndiaMART TrustSEAL suppliers, and unit economics at <span className="font-mono tabular-nums">25%</span> RTO.</>,
  },
  {
    question: "What is included inside each 1-page PDF dossier?",
    answer: <>Each dossier includes active ad proof, primary and backup IndiaMART suppliers, post-RTO unit economics, quality and defect checks based on Amazon <span className="font-mono tabular-nums">1-star</span> reviews, and ready-to-shoot <span className="font-mono tabular-nums">3-second</span> Hinglish video hooks.</>,
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes. There are no lock-in contracts. Stop before your next billing cycle or message us on Telegram if you need help.",
  },
  {
    question: "Is the COD & RTO Profit Calculator free to use?",
    answer: "Yes. The calculator is free, needs no login, and lets you share calculation links with your team or groups.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/[0.07] bg-[#080F20]/70 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">Clear answers</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Frequently Asked Questions</h2>
        </div>

        <div className="mt-7 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-surface px-4 sm:px-6">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index + 1}`;
            return (
              <div key={answerId}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium leading-6 text-slate-200 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    <span>{item.question}</span>
                    <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${isOpen ? "rotate-180 text-emerald-300" : ""}`} />
                  </button>
                </h3>
                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden pr-7 text-sm leading-6 text-slate-400">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
