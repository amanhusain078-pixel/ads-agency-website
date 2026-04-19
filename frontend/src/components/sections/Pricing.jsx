import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Audit",
    price: "$1,500",
    cadence: "one-time",
    desc: "For teams running Google Ads in-house who want a senior outside eye.",
    features: [
      "74-point account teardown",
      "Tracking & GA4 review",
      "Competitive landscape",
      "90-day action roadmap",
      "60-min strategy call",
    ],
    highlight: false,
    cta: "Start with an audit",
  },
  {
    name: "Scale",
    price: "$4,500",
    cadence: "/ month",
    desc: "Full-service management for brands spending $20k–$150k/month on Google.",
    features: [
      "Everything in Audit",
      "Weekly optimization",
      "Campaign restructure & PMax",
      "Landing page iteration",
      "Conversion tracking overhaul",
      "Weekly reporting dashboard",
    ],
    highlight: true,
    cta: "Book discovery call",
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    desc: "For accounts spending $150k+/month or multi-market, multi-account setups.",
    features: [
      "Dedicated strategist + ops",
      "Multi-account governance",
      "Offline conversion imports",
      "Custom attribution model",
      "Quarterly BOD-style reviews",
      "SLA + Slack channel",
    ],
    highlight: false,
    cta: "Talk to sales",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="py-20 md:py-32 border-t border-black bg-[#f3f4f6]"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="mb-16 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-7">
            <p className="overline">— Pricing</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
              Flat fees.
              <br />No revenue share.
            </h2>
          </div>
          <p className="col-span-12 md:col-span-5 text-gray-700 leading-relaxed md:self-end">
            We charge a fixed monthly fee, not a % of your ad spend. Our
            incentive is to make your account more efficient — not bigger.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-testid={`pricing-tier-${t.name.toLowerCase()}`}
              className={`p-8 md:p-10 border border-black flex flex-col ${
                t.highlight
                  ? "bg-[#0a0a0a] text-white shadow-[8px_8px_0_#ff3b30]"
                  : "bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold uppercase">
                  {t.name}
                </h3>
                {t.highlight && (
                  <span className="tag-dark bg-[#ff3b30] border-[#ff3b30]">
                    Most popular
                  </span>
                )}
              </div>
              <p
                className={`mt-5 text-sm ${
                  t.highlight ? "text-gray-300" : "text-gray-600"
                } leading-relaxed`}
              >
                {t.desc}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl md:text-6xl font-black tracking-tighter">
                  {t.price}
                </span>
                <span
                  className={`font-mono text-xs uppercase tracking-widest ${
                    t.highlight ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {t.cadence}
                </span>
              </div>
              <ul
                className={`mt-8 space-y-3 text-sm flex-1 ${
                  t.highlight ? "text-gray-200" : "text-gray-800"
                }`}
              >
                {t.features.map((f) => (
                  <li key={f} className="flex gap-3 items-start">
                    <Check
                      size={16}
                      className={
                        t.highlight ? "text-[#ff4500]" : "text-[#ff3b30]"
                      }
                      strokeWidth={3}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                data-testid={`pricing-cta-${t.name.toLowerCase()}`}
                className={`mt-10 inline-flex items-center justify-center gap-2 px-6 py-3 font-bold uppercase tracking-wide border-2 transition-colors ${
                  t.highlight
                    ? "border-white text-white hover:bg-white hover:text-black"
                    : "border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                {t.cta} <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
