"use client";

import { motion } from "framer-motion";

const clinics = [
  "Korle Bu Teaching Hospital",
  "Ridge Hospital",
  "Nyaho Medical Centre",
  "Lister Hospital",
  "Trust Hospital",
  "Euracare Advanced Diagnostics",
];

export default function SocialProof() {
  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-sm font-medium text-slate-400 uppercase tracking-wider mb-8"
        >
          Trusted by healthcare facilities across Ghana
        </motion.p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex animate-marquee">
            {[...clinics, ...clinics].map((clinic, i) => (
              <div
                key={`${clinic}-${i}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
              >
                <div className="px-6 py-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-sm font-medium text-slate-400 whitespace-nowrap">
                    {clinic}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
