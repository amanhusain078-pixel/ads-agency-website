import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-black text-white border-t border-white/20"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-5">
          <p className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter">
            Foxcom<span className="text-[#ff3b30]">/</span>Media
          </p>
          <p className="mt-4 text-gray-400 max-w-sm leading-relaxed">
            An independent Google Ads performance firm. We work with
            ambitious operators who measure marketing in P&L, not impressions.
          </p>
        </div>

        <div className="col-span-6 md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">
            Navigate
          </p>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-[#ff4500]">Services</a></li>
            <li><a href="#process" className="hover:text-[#ff4500]">Process</a></li>
            <li><a href="#results" className="hover:text-[#ff4500]">Results</a></li>
            <li><a href="#pricing" className="hover:text-[#ff4500]">Pricing</a></li>
            <li><a href="#faq" className="hover:text-[#ff4500]">FAQ</a></li>
          </ul>
        </div>

        <div className="col-span-6 md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">
            Get in touch
          </p>
          <ul className="space-y-2 text-sm">
            <li>hello@foxcommedia.com</li>
            <li className="text-gray-400">Remote · US & EU</li>
            <li>
              <a
                href="#contact"
                data-testid="footer-cta"
                className="inline-block mt-3 border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors font-mono text-xs uppercase tracking-widest"
              >
                Free audit →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-gray-500">
          <span>© {year} Foxcom Media — All rights reserved</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <Link to="/admin" data-testid="footer-admin-link" className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
