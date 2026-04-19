import React from "react";
import { motion } from "framer-motion";

const cases = [
  {
    client: "Local Dental Practice",
    industry: "Local Services",
    metric: "2.6x",
    metricLabel: "more calls",
    sub: "$800/mo budget, 4 months",
    copy: "Tight keyword list, call-only campaigns, and clean location targeting. Killed 40% of unqualified clicks.",
    accent: "bg-[#ff3b30]",
  },
  {
    client: "Independent Coffee Roaster",
    industry: "Small Ecommerce",
    metric: "−34%",
    metricLabel: "CPA",
    sub: "$1,200/mo spend",
    copy: "Shopping feed cleaned up, search intent sorted by margin, and landing page simplified to one clear CTA.",
    accent: "bg-black",
  },
  {
    client: "Freelance Consultant",
    industry: "Lead Generation",
    metric: "+48%",
    metricLabel: "leads",
    sub: "At same $600/mo budget",
    copy: "Rewrote ad copy around problems (not services), added proper conversion tracking, and trimmed wasted match types.",
    accent: "bg-[#ff4500]",
  },
];

const stats = [
  { k: "60+", v: "Small businesses helped" },
  { k: "$500", v: "Starting monthly spend" },
  { k: "2.8x", v: "Avg ROAS lift" },
  { k: "0", v: "Long-term contracts" },
];

export default function Results() {
  return (
    <section
      id="results"
      data-testid="results-section"
      className="py-20 md:py-32 border-t border-black"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-8">
            <p className="overline">— Results</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
              Receipts over
              <br />
              <span className="italic font-light">opinions.</span>
            </h2>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-black mb-16">
          {stats.map((s) => (
            <div
              key={s.v}
              data-testid={`result-stat-${s.v.toLowerCase().replace(/\s+/g, "-")}`}
              className="border-r border-b border-black p-6 md:p-8 bg-white"
            >
              <p className="font-mono text-4xl md:text-6xl font-bold tracking-tighter text-black">
                {s.k}
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-gray-500">
                {s.v}
              </p>
            </div>
          ))}
        </div>

        {/* Case studies */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.article
              key={c.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              data-testid={`case-study-${i}`}
              className="brut-card p-0 overflow-hidden"
            >
              <div className={`${c.accent} p-8 text-white`}>
                <p className="font-mono text-xs uppercase tracking-widest opacity-90">
                  {c.industry}
                </p>
                <p className="mt-1 font-display text-xl font-bold uppercase">
                  {c.client}
                </p>
              </div>
              <div className="p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-6xl md:text-7xl font-bold tracking-tighter">
                    {c.metric}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-500">
                    {c.metricLabel}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-gray-500">
                  {c.sub}
                </p>
                <p className="mt-6 text-gray-700 leading-relaxed">{c.copy}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
