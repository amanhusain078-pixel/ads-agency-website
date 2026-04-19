import React from "react";
import Marquee from "react-fast-marquee";

const items = [
  "+240% ROAS",
  "GOOGLE PARTNER",
  "DECREASED CPA",
  "SEARCH · PMAX · SHOPPING",
  "CONVERSION TRACKING",
  "B2B LEAD GEN",
  "ECOMMERCE SCALE",
  "FULL-FUNNEL ATTRIBUTION",
];

export default function LogoMarquee() {
  return (
    <section
      data-testid="marquee-section"
      className="bg-black text-white border-y border-black py-5 overflow-hidden"
    >
      <Marquee gradient={false} speed={50}>
        {items.concat(items).map((it, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display text-3xl md:text-5xl font-black uppercase tracking-tighter px-8">
              {it}
            </span>
            <span className="text-[#ff4500] font-display text-3xl md:text-5xl font-black px-2">•</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
