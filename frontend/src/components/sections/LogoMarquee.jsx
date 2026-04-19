import React from "react";
import Marquee from "react-fast-marquee";

const items = [
  "BETTER ROAS",
  "GOOGLE ADS CERTIFIED",
  "LOWER CPA",
  "SEARCH · PMAX · LOCAL",
  "SMALL BUSINESS FOCUSED",
  "LEAD GEN & ECOMMERCE",
  "HONEST REPORTING",
  "NO LONG CONTRACTS",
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
