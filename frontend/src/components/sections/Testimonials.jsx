import React from "react";
import { Quote } from "lucide-react";

const quotes = [
  {
    q: "Foxcom trimmed the obvious waste out of our account in the first month. Our cost-per-lead dropped by about a third — and they explain everything in plain English.",
    a: "Maya Okafor",
    r: "Owner, Okafor Dental",
  },
  {
    q: "They're the first agency to actually treat a $1k/month budget seriously. No pushy upsell, just steady, honest work.",
    a: "Ben Sørensen",
    r: "Founder, Northline Outdoor",
  },
  {
    q: "We'd tried running ads ourselves for a year and mostly burned money. Three months in with Foxcom and we're finally getting real enquiries, not tyre kickers.",
    a: "Priya Ramaswamy",
    r: "Freelance Consultant",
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
