import { CodCalculator } from "@/components/CodCalculator";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { ProductTeasers } from "@/components/ProductTeasers";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-canvas">
      <Navbar />
      <main>
        <section className="hero-glow px-4 pb-5 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[10px] font-medium tracking-wide text-emerald-200 sm:text-xs">
              Free Indian COD Tool <span className="mx-2 text-emerald-500/60">•</span> Real <span className="font-mono tabular-nums">25%</span> RTO Math <span className="mx-2 text-emerald-500/60">•</span> No Login
            </div>
            <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Check If Your Indian COD Product Survives <span className="font-mono tabular-nums">25%</span> RTO
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400 sm:text-[15px]">
              Plug in your sourcing cost, selling price, and Meta Ad CPA to see your true profit after return freight and wasted ad spend.
            </p>
          </div>
        </section>

        <section id="calculator" className="scroll-mt-24 px-4 pb-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <CodCalculator />
          </div>
        </section>

        <ProductTeasers />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
