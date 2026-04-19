import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden grain"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid grid-cols-12 gap-6">
        {/* Left: copy */}
        <div className="col-span-12 lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="overline mb-6"
          >
            — Google Ads Optimization • Est. 2019
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-5xl md:text-7xl lg:text-[8.5rem] font-black uppercase leading-[0.9] tracking-tighter"
          >
            Google Ads,
            <br />
            done right for
            <br />
            <span className="text-[#ff3b30]">small budgets.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 max-w-xl text-lg text-gray-700 leading-relaxed"
          >
            Foxcom Media helps small businesses and local operators get more
            out of every dollar they put into Google. We specialise in
            accounts spending{" "}
            <span className="font-semibold text-black">$500 – $5,000/month</span>{" "}
            — the range most agencies won't even pick up the phone for.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#contact" data-testid="hero-cta-primary" className="btn-primary">
              Get a free audit <ArrowRight size={18} />
            </a>
            <a href="#results" data-testid="hero-cta-secondary" className="btn-secondary">
              See case studies
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-12 flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-gray-600"
          >
            <span>★ Google Ads certified</span>
            <span className="w-1 h-1 bg-gray-400" />
            <span>60+ small businesses helped</span>
            <span className="w-1 h-1 bg-gray-400" />
            <span>Transparent reporting</span>
          </motion.div>
        </div>

        {/* Right: metric card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-12 lg:col-span-4 lg:mt-8"
        >
          <div className="brut-card-dark p-8 relative">
            <div className="flex items-start justify-between">
              <span className="tag-dark">Typical result</span>
              <TrendingUp className="text-[#ff4500]" size={22} />
            </div>
            <p className="font-mono text-6xl md:text-7xl font-bold mt-6 tracking-tight">
              2.8<span className="text-[#ff4500]">x</span>
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-400 mt-2">
              avg ROAS lift, first 90 days
            </p>
            <div className="mt-8 border-t border-white/20 pt-6 space-y-3">
              <div className="flex justify-between font-mono text-sm">
                <span className="text-gray-400">CPA reduced</span>
                <span className="font-bold">−28%</span>
              </div>
              <div className="flex justify-between font-mono text-sm">
                <span className="text-gray-400">Wasted clicks cut</span>
                <span className="font-bold">−35%</span>
              </div>
              <div className="flex justify-between font-mono text-sm">
                <span className="text-gray-400">Monthly spend</span>
                <span className="font-bold">$500–$5k</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
