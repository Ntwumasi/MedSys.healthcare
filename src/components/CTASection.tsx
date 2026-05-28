"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section
      id="demo"
      className="py-24 lg:py-32 bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-teal-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-emerald-500/20 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Ready to modernize
            <br />
            your clinic?
          </h2>
          <p className="mt-6 text-lg text-teal-100 max-w-xl mx-auto">
            See MedSys in action with a personalized demo. We&apos;ll walk
            through your specific workflows and show you exactly how MedSys
            fits.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:demo@medsys.healthcare"
              className="inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-teal-700 bg-white rounded-full hover:bg-teal-50 transition-all shadow-lg shadow-teal-900/20 hover:-translate-y-0.5"
            >
              Request Demo
            </a>
            <a
              href="https://demo.medsys.healthcare"
              className="inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-white border-2 border-teal-400/40 rounded-full hover:bg-teal-600 hover:border-teal-400/60 transition-all"
            >
              Explore the Demo Yourself
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
