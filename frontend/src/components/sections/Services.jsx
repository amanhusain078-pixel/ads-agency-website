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
    title: "Account Audits",
    desc: "A forensic 74-point teardown of your account, tracking, and funnel. You keep the document whether or not we work together.",
  },
  {
    icon: Layers,
    num: "02",
    title: "Campaign Restructure",
    desc: "Clean SKAG-free structure — ASC/PMax, tight Search themes, and negative strategy that starves garbage traffic.",
  },
  {
    icon: LineChart,
    num: "03",
    title: "Performance Max & Shopping",
    desc: "Feed optimization, asset groups tuned per margin, and audience signals that actually feed the algorithm what it needs.",
  },
  {
    icon: MousePointerClick,
    num: "04",
    title: "Landing Page & CRO",
    desc: "We rebuild the pages your ads point at. Faster LCP, sharper offer, better forms — CVR wins stack with CPC wins.",
  },
  {
    icon: Radar,
    num: "05",
    title: "Conversion Tracking",
    desc: "Server-side GA4, enhanced conversions, offline imports. Clean data in, confident bidding out.",
  },
  {
    icon: Wrench,
    num: "06",
    title: "Ongoing Optimization",
    desc: "Weekly testing cadence: bidding, creatives, audiences, landing pages. Reported in a dashboard your CFO can read.",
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
              Six plays. Zero fluff. Every engagement starts with an audit and
              ends with a profitable, compounding Google Ads program you could
              take in-house tomorrow.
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
