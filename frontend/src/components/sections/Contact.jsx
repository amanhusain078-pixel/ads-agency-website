import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const spendBands = [
  "Not running ads yet",
  "< $500 / mo",
  "$500 – $1,500 / mo",
  "$1,500 – $3,000 / mo",
  "$3,000 – $5,000 / mo",
  "$5,000+ / mo",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    monthly_ad_spend: "",
    goals: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Name and email are required");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/leads`, form);
      toast.success("Audit request received. We'll reply within 1 business day.");
      setDone(true);
      setForm({
        name: "",
        email: "",
        company: "",
        website: "",
        monthly_ad_spend: "",
        goals: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-20 md:py-32 border-t border-black bg-black text-white"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid grid-cols-12 gap-8">
        {/* Left copy */}
        <div className="col-span-12 lg:col-span-5">
          <p className="overline">— Free Audit</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter">
            Book your
            <br />
            <span className="text-[#ff4500]">free audit.</span>
          </h2>
          <p className="mt-8 text-gray-300 leading-relaxed max-w-md">
            Tell us about your account and what you're trying to achieve. If
            you're a fit, we'll send a short, honest audit within 3 business
            days — no pressure, no hard sell.
          </p>

          <dl className="mt-12 space-y-6 font-mono text-sm border-t border-white/20 pt-8">
            <div className="flex items-start gap-4">
              <dt className="text-gray-400 w-24 uppercase tracking-widest text-xs">
                Email
              </dt>
              <dd>hello@foxcommedia.com</dd>
            </div>
            <div className="flex items-start gap-4">
              <dt className="text-gray-400 w-24 uppercase tracking-widest text-xs">
                Reply in
              </dt>
              <dd>&lt; 1 business day</dd>
            </div>
            <div className="flex items-start gap-4">
              <dt className="text-gray-400 w-24 uppercase tracking-widest text-xs">
                Based in
              </dt>
              <dd>Remote · Working across US & EU</dd>
            </div>
          </dl>
        </div>

        {/* Right form */}
        <div className="col-span-12 lg:col-span-7">
          {done ? (
            <div
              data-testid="contact-success"
              className="border border-white/30 p-12 bg-white/5"
            >
              <p className="overline text-[#ff4500]">— Received</p>
              <h3 className="mt-4 font-display text-3xl md:text-4xl font-bold uppercase tracking-tight">
                Thanks — we got it.
              </h3>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Expect an email from a real human at Foxcom Media within one
                business day. In the meantime, you can reach us directly at{" "}
                <span className="text-white">hello@foxcommedia.com</span>.
              </p>
              <button
                onClick={() => setDone(false)}
                data-testid="contact-reset"
                className="mt-8 font-mono text-xs uppercase tracking-widest underline underline-offset-4 hover:text-[#ff4500]"
              >
                Submit another →
              </button>
            </div>
          ) : (
            <form
              data-testid="contact-form"
              onSubmit={onSubmit}
              className="border border-white/30 p-8 md:p-10 bg-white/[0.02] space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                    Your name *
                  </span>
                  <input
                    data-testid="contact-input-name"
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Jane Doe"
                    className="brut-input mt-2 text-white !border-white"
                    style={{ borderBottomColor: "#fff", color: "#fff" }}
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                    Work email *
                  </span>
                  <input
                    data-testid="contact-input-email"
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="jane@company.com"
                    className="brut-input mt-2"
                    style={{ borderBottomColor: "#fff", color: "#fff" }}
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                    Company
                  </span>
                  <input
                    data-testid="contact-input-company"
                    name="company"
                    value={form.company}
                    onChange={onChange}
                    placeholder="Company Inc."
                    className="brut-input mt-2"
                    style={{ borderBottomColor: "#fff", color: "#fff" }}
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                    Website
                  </span>
                  <input
                    data-testid="contact-input-website"
                    name="website"
                    value={form.website}
                    onChange={onChange}
                    placeholder="https://…"
                    className="brut-input mt-2"
                    style={{ borderBottomColor: "#fff", color: "#fff" }}
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                  Monthly Google Ads spend
                </span>
                <Select
                  value={form.monthly_ad_spend}
                  onValueChange={(v) =>
                    setForm({ ...form, monthly_ad_spend: v })
                  }
                >
                  <SelectTrigger
                    data-testid="contact-select-spend"
                    className="mt-2 rounded-none bg-transparent border-0 border-b-2 border-white text-white focus:ring-0 font-mono text-sm h-auto py-3 px-0"
                  >
                    <SelectValue placeholder="Select a band…" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-black">
                    {spendBands.map((b) => (
                      <SelectItem key={b} value={b} className="font-mono text-sm">
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>

              <label className="block">
                <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
                  What's the goal?
                </span>
                <textarea
                  data-testid="contact-input-goals"
                  name="goals"
                  value={form.goals}
                  onChange={onChange}
                  rows={4}
                  placeholder="e.g. Scale from $40k to $120k/mo while holding a 4x ROAS…"
                  className="brut-input mt-2 resize-none"
                  style={{ borderBottomColor: "#fff", color: "#fff" }}
                />
              </label>

              <button
                data-testid="contact-submit"
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-[#ff3b30] hover:bg-white hover:text-black text-white border-2 border-[#ff3b30] hover:border-white px-8 py-4 font-bold uppercase tracking-wide transition-colors disabled:opacity-60"
              >
                {submitting ? "Sending…" : (
                  <>
                    Request free audit <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
