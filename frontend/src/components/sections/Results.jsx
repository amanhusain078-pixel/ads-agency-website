import React from "react";
import { motion } from "framer-motion";

const cases = [
  {
    client: "DTC Skincare Brand",
    industry: "Ecommerce",
    metric: "7.4x",
    metricLabel: "ROAS",
    sub: "Up from 2.1x in 92 days",
    copy: "Restructured PMax into asset groups by margin tier. Killed 38% of wasted spend in first 3 weeks.",
    accent: "bg-[#ff3b30]",
  },
  {
    client: "B2B SaaS Platform",
    industry: "Lead Generation",
    metric: "−62%",
    metricLabel: "CPA",
    sub: "From $412 to $158 per SQL",
    copy: "Search overhaul + offline conversion imports let Google bid on revenue, not form fills.",
    accent: "bg-black",
  },
  {
    client: "Premium Furniture",
    industry: "Ecommerce",
    metric: "+310%",
    metricLabel: "Revenue",
    sub: "At same ad budget, 6 months",
    copy: "Shopping feed rebuilt from the ground up. 4k SKUs categorized, GTINs fixed, merch prioritized by margin.",
    accent: "bg-[#ff4500]",
  },
];

const stats = [
  { k: "$42M+", v: "Ad spend managed" },
  { k: "180+", v: "Accounts optimized" },
  { k: "4.1x", v: "Avg ROAS lift" },
  { k: "94%", v: "Client retention" },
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
