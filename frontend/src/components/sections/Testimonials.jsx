import React from "react";
import { Quote } from "lucide-react";

const quotes = [
  {
    q: "Foxcom cut our Google CPA nearly in half in the first 60 days. It was the first time in two years our CFO smiled at a marketing invoice.",
    a: "Maya Okafor",
    r: "VP Growth, Lumen DTC",
  },
  {
    q: "They don't pitch tactics, they pitch a P&L. That's rare. Their audit alone paid for the entire first year of retainer.",
    a: "Ben Sørensen",
    r: "Founder, Northline Outdoor",
  },
  {
    q: "We'd been through three agencies. Foxcom was the first to actually care about what happened after the click.",
    a: "Priya Ramaswamy",
    r: "Head of Marketing, Finley SaaS",
  },
];

export default function Testimonials() {
  return (
    <section
      data-testid="testimonials-section"
      className="py-20 md:py-32 border-t border-black"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="mb-16">
          <p className="overline">— Testimonials</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
            Operators talk.
            <br />
            <span className="text-[#ff3b30]">We listen.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-black">
          {quotes.map((t, i) => (
            <article
              key={i}
              data-testid={`testimonial-${i}`}
              className="border-r border-b border-black p-8 md:p-10 bg-white flex flex-col justify-between min-h-[340px]"
            >
              <Quote size={28} className="text-[#ff3b30]" />
              <p className="mt-6 text-lg leading-snug text-black">
                “{t.q}”
              </p>
              <div className="mt-8 pt-6 border-t border-black">
                <p className="font-display text-base font-bold uppercase tracking-tight">
                  {t.a}
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mt-1">
                  {t.r}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
