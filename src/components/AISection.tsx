"use client";

import { motion } from "framer-motion";
import {
  Mic,
  ShieldAlert,
  Scale,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Smart Voice Dictation",
    description:
      "Doctors speak naturally. MedSys transcribes, then AI automatically parses the dictation into structured H&P sections — history, review of systems, assessment, plan — formatted and ready for the chart.",
  },
  {
    icon: ShieldAlert,
    title: "Drug Interaction Alerts",
    description:
      "Before a prescription is signed, MedSys checks for interactions against the patient's current medications, allergies, age, and conditions. Severity-rated alerts with clinical explanations, not just warnings.",
  },
  {
    icon: Scale,
    title: "Dosage Verification",
    description:
      "AI validates dosages against patient-specific factors — age, weight, renal function, hepatic function — and flags anything outside safe ranges with evidence-based reasoning.",
  },
  {
    icon: MessageSquareHeart,
    title: "Medication Counseling",
    description:
      "Generate patient-friendly medication counseling automatically — what to take, when, what to avoid, and what side effects to watch for.",
  },
  {
    icon: Sparkles,
    title: "Clinical Note Polishing",
    description:
      "AI refines dictated notes section by section — expanding abbreviations, formatting consistently, preserving clinical voice.",
  },
];

export default function AISection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-medium text-teal-300">
              AI-Powered
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Intelligence Built Into
            <br />
            Every Workflow
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Not AI bolted on as an afterthought. Clinical intelligence woven
            into the moments where it actually matters — dictation, prescribing,
            documentation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/[0.08] hover:border-teal-500/30 transition-all duration-300 ${
                  i === 4 ? "md:col-start-1 lg:col-start-2" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mb-4 group-hover:bg-teal-500/20 transition-colors">
                  <Icon className="w-6 h-6 text-teal-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
