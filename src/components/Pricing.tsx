"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    subtitle: "For small clinics",
    monthlyPrice: 299,
    annualPrice: 249,
    features: [
      "Up to 3 departments",
      "10 user accounts",
      "Basic reporting",
      "Email support",
      "Patient records management",
      "Appointment scheduling",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Professional",
    subtitle: "For growing facilities",
    monthlyPrice: 799,
    annualPrice: 649,
    features: [
      "All departments",
      "Unlimited users",
      "AI features included",
      "QuickBooks integration",
      "Priority support",
      "Advanced analytics",
      "Patient portal",
      "SMS reminders",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    subtitle: "For hospital groups",
    monthlyPrice: null,
    annualPrice: null,
    features: [
      "Multi-clinic management",
      "Custom integrations",
      "Dedicated support engineer",
      "SLA guarantees",
      "On-premise option",
      "Custom training",
      "DICOM integration",
      "API access",
    ],
    cta: "Contact Us",
    featured: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Choose the plan that fits your facility. No hidden fees, no surprise
            charges.
          </p>

          {/* Toggle */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${
                !annual ? "text-slate-900" : "text-slate-400"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                annual ? "bg-teal-600" : "bg-slate-300"
              }`}
              aria-label="Toggle annual pricing"
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  annual ? "left-8" : "left-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                annual ? "text-slate-900" : "text-slate-400"
              }`}
            >
              Annual
            </span>
            {annual && (
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
                Save 20%
              </span>
            )}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                tier.featured
                  ? "bg-slate-900 text-white shadow-2xl shadow-slate-900/20 scale-105 z-10 border border-slate-800"
                  : "bg-white border border-slate-200/60 hover:shadow-lg transition-shadow"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-teal-500 text-white text-xs font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3
                className={`text-xl font-bold ${
                  tier.featured ? "text-white" : "text-slate-900"
                }`}
              >
                {tier.name}
              </h3>
              <p
                className={`text-sm mt-1 ${
                  tier.featured ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {tier.subtitle}
              </p>

              <div className="mt-6 mb-8">
                {tier.monthlyPrice ? (
                  <>
                    <span
                      className={`text-4xl font-bold ${
                        tier.featured ? "text-white" : "text-slate-900"
                      }`}
                    >
                      ${annual ? tier.annualPrice : tier.monthlyPrice}
                    </span>
                    <span
                      className={`text-sm ${
                        tier.featured ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      /month
                    </span>
                  </>
                ) : (
                  <span
                    className={`text-2xl font-bold ${
                      tier.featured ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Custom Pricing
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        tier.featured ? "text-teal-400" : "text-teal-600"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        tier.featured ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`block w-full text-center py-3 px-6 rounded-full font-semibold text-sm transition-all ${
                  tier.featured
                    ? "bg-teal-500 text-white hover:bg-teal-400 shadow-lg shadow-teal-500/25"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
