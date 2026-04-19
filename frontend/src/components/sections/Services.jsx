import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  LineChart,
  Layers,
  Radar,
  Wrench,
  MousePointerClick,
} from "lucide-react";

const services = [
  {
    icon: Target,
    num: "01",
    title: "Account Audit",
    desc: "A 30-point review of your account — structure, tracking, ad copy, budgets. You get a clear, plain-English checklist of what to fix first.",
  },
  {
    icon: Layers,
    num: "02",
    title: "Campaign Setup & Cleanup",
    desc: "We rebuild messy accounts into a simple structure with the right match types, negatives, and budget splits — nothing fancy, just done properly.",
  },
  {
    icon: LineChart,
    num: "03",
    title: "Shopping & Performance Max",
    desc: "For small ecommerce: a clean product feed, realistic asset groups, and bidding guardrails so Google doesn't burn your budget.",
  },
  {
    icon: MousePointerClick,
    num: "04",
    title: "Landing Page Review",
    desc: "We look at the page your ads send people to and give you a short list of fixes — faster load, clearer CTA, fewer distractions.",
  },
  {
    icon: Radar,
    num: "05",
    title: "Conversion Tracking",
    desc: "Proper GA4 + Google Ads conversion tracking so you know which clicks actually make you money — not just which ones get engaged.",
  },
  {
    icon: Wrench,
    num: "06",
    title: "Ongoing Optimization",
    desc: "Weekly check-ins on your account: pausing waste, testing new ads, adjusting bids. Monthly report in plain language.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-20 md:py-32 border-t border-black"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-4">
            <p className="overline">— Services</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
              What we
              <br />actually do.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 flex items-end">
            <p className="text-lg text-gray-700 max-w-xl leading-relaxed">
              Six straightforward plays. No jargon, no vanity metrics. Every
              engagement starts with an honest audit and ends with a small-budget
              Google Ads account that actually works.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-testid={`service-card-${s.num}`}
                className="border-r border-b border-black p-8 md:p-10 bg-white hover:bg-[#fbfbfb] group"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-500">
                    {s.num}
                  </span>
                  <Icon
                    size={28}
                    className="text-black group-hover:text-[#ff3b30] transition-colors"
                  />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-gray-700 text-base leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
