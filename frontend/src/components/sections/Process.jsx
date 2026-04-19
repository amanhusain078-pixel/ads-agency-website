import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Audit",
    time: "Week 1",
    desc: "30-point review of your account, tracking, ad copy, and landing pages. You get a prioritised checklist and a 30-min walkthrough call.",
  },
  {
    num: "02",
    title: "Plan",
    time: "Week 2",
    desc: "We agree a realistic monthly target and a simple roadmap. No fantasy forecasts — just what's achievable at your current spend.",
  },
  {
    num: "03",
    title: "Rebuild",
    time: "Week 3",
    desc: "Fresh, clean campaign structure. Fixed tracking. Tightened keywords and ad copy. Launched under your existing budget.",
  },
  {
    num: "04",
    title: "Optimize",
    time: "Ongoing",
    desc: "Weekly tweaks, monthly plain-English report. No lock-in — cancel any month with 14 days notice.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      data-testid="process-section"
      className="py-20 md:py-32 bg-[#0a0a0a] text-white border-t border-black"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="mb-16">
          <p className="overline">— Process</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
            Four weeks.
            <br />
            <span className="text-[#ff4500]">Four moves.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-l border-white/20">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-testid={`process-step-${s.num}`}
              className="border-r border-t border-b border-white/20 p-8 md:p-10 hover:bg-white hover:text-black transition-colors duration-200 group"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs uppercase tracking-widest opacity-60">
                  {s.time}
                </span>
                <span className="font-mono text-4xl font-bold text-[#ff4500] group-hover:text-[#ff3b30]">
                  {s.num}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold uppercase">
                {s.title}
              </h3>
              <p className="mt-4 text-sm opacity-80 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
