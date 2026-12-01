"use client";

import type { MouseEvent, ReactNode } from "react";

function scrollToPricing(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const pricing = document.getElementById("pricing");
  if (!pricing) return;

  event.preventDefault();
  if (window.location.hash !== "#pricing") {
    window.history.pushState(null, "", "#pricing");
  }
  pricing.focus({ preventScroll: true });
  pricing.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
}

export function PricingLink({ children, className }: { children: ReactNode; className: string }) {
  return <a href="#pricing" onClick={scrollToPricing} className={className}>{children}</a>;
}
