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
    a: "Small businesses, local services, and solo founders spending roughly $500 – $5,000 per month on Google Ads. If you're bigger than that, we're happy to recommend a partner who's a better fit.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No. Everything is month-to-month with 14 days notice. We'd rather earn the renewal every month than lock you into something you don't want.",
  },
  {
    q: "How is Foxcom different from other Google Ads agencies?",
    a: "We actually focus on small budgets. Most agencies have a $3,000/mo minimum spend or take a 10–15% cut of your ad spend. We charge a flat, honest fee and treat a $600 account with the same care as a $6,000 one.",
  },
  {
    q: "What does the starter audit include?",
    a: "A 30-point review of your account — structure, keywords, conversion tracking, budget allocation, ad copy — plus a 30-minute call walking you through what to fix first. You keep the checklist whether or not we work together.",
  },
  {
    q: "Do you manage Meta, TikTok, or LinkedIn ads?",
    a: "No. Google Ads is the only thing we do. Specialisation is the reason we can keep fees low and results reliable.",
  },
  {
    q: "How soon should I expect to see results?",
    a: "Most accounts see a meaningful drop in wasted spend within the first 2–3 weeks. Real ROAS or CPA gains typically show up around month two. We're honest — small-budget accounts take a little longer because there's less data to learn from.",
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
