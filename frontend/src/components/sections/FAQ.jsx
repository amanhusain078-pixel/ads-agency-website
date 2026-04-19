import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    q: "What kind of businesses do you work with?",
    a: "Ecommerce and lead-gen brands spending between $5k and $500k per month on Google Ads. We specialize in performance accounts where revenue (not vanity metrics) is the north star.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No. Month-to-month after the first 90 days. We earn the renewal. If you're not seeing compounding ROAS improvements by month three, you should leave.",
  },
  {
    q: "How is Foxcom different from other Google Ads agencies?",
    a: "Three things: (1) we charge flat fees, not a percentage of spend; (2) every account is run by a senior strategist — no junior handoffs; (3) we rebuild the landing pages too, because the click is only half the battle.",
  },
  {
    q: "What does the free audit include?",
    a: "A 45-minute walkthrough of our 74-point account review: structure, tracking, creative, landing pages, competitive gaps, and a 90-day roadmap. It's yours whether or not we work together.",
  },
  {
    q: "Do you manage Meta, TikTok, or LinkedIn ads?",
    a: "No — Google is the only platform we claim expertise on. When you pay for a specialist, you should get a specialist. We'll happily recommend partners for the rest.",
  },
  {
    q: "How soon can we start seeing results?",
    a: "Week 1–2 is the audit and planning phase. Most clients see their first meaningful CPA reduction within the first 30 days post-restructure. Compounding gains show up from month three onward.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-20 md:py-32 border-t border-black bg-[#fbfbfb]"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-4">
          <p className="overline">— FAQ</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-black uppercase leading-none tracking-tighter">
            Questions,
            <br />answered.
          </h2>
          <p className="mt-6 text-gray-700 leading-relaxed">
            If we didn't cover it, drop it in the contact form — we reply in
            under one business day.
          </p>
        </div>

        <div className="col-span-12 md:col-span-8">
          <Accordion
            type="single"
            collapsible
            className="border-t border-black"
            data-testid="faq-accordion"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-black"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="font-display text-lg md:text-xl font-bold uppercase tracking-tight text-left py-6 hover:no-underline hover:text-[#ff3b30] data-[state=open]:text-[#ff3b30]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base text-gray-700 leading-relaxed pb-8">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
