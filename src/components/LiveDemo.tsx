"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Check,
  LayoutDashboard,
  Database,
  UserCog,
  KeyRound,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Users,
} from "lucide-react";

const DEMO_URL = "https://demo.medsys.healthcare";
const SHARED_PASSWORD = "MedSys2026!";

const credentials = [
  {
    username: "ntwumasi",
    role: "Super Admin",
    note: "Can switch to any role",
    icon: ShieldCheck,
    color: "bg-teal-100 text-teal-700",
    highlight: true,
  },
  {
    username: "jsmith",
    role: "Doctor",
    note: "SOAP notes, orders, dictation",
    icon: Stethoscope,
    color: "bg-emerald-100 text-emerald-700",
    highlight: false,
  },
  {
    username: "sjohnson",
    role: "Nurse",
    note: "Triage, vitals, procedures",
    icon: HeartPulse,
    color: "bg-rose-100 text-rose-700",
    highlight: false,
  },
  {
    username: "mdavis",
    role: "Receptionist",
    note: "Check-in, scheduling, queue",
    icon: Users,
    color: "bg-amber-100 text-amber-700",
    highlight: false,
  },
];

const includes = [
  {
    icon: LayoutDashboard,
    title: "Full EMR, every department",
    description:
      "Receptionist, nurse, doctor, lab, pharmacy, and imaging dashboards — the complete clinic workflow, end to end.",
  },
  {
    icon: Database,
    title: "Pre-loaded with real-world data",
    description:
      "Sample patients, encounters, lab orders, and prescriptions are already in place, so you can explore live workflows immediately.",
  },
  {
    icon: UserCog,
    title: "Switch between any role",
    description:
      "Log in as the Super Admin and jump between Doctor, Nurse, Receptionist, Lab, Pharmacy, and Imaging to see every perspective.",
  },
  {
    icon: KeyRound,
    title: "No sign-up required",
    description:
      "Use the shared credentials below and start clicking around in seconds — nothing to install, no forms to fill in.",
  },
];

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable — silently ignore, value is still visible.
    }
  };

  return (
    <button
      onClick={onCopy}
      aria-label={`Copy ${label}`}
      className="p-1.5 rounded-md text-slate-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-emerald-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

export default function LiveDemo() {
  return (
    <section
      id="live-demo"
      className="py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 relative overflow-hidden scroll-mt-16"
    >
      {/* Decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 right-0 w-[400px] h-[400px] bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-[350px] h-[350px] bg-emerald-200/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100 text-teal-700 text-sm font-semibold mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
            </span>
            Live Demo — Open Now
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Try the full system. No sign-up.
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            This isn&apos;t a video or a sandbox with the good parts hidden.
            It&apos;s the real MedSys platform, pre-loaded with sample data and
            open for you to explore right now.
          </p>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center justify-center gap-2 px-10 py-4 text-base font-semibold text-white bg-teal-600 rounded-full hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/25 hover:shadow-teal-600/40 hover:-translate-y-0.5"
          >
            Launch the Live Demo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <p className="mt-3 text-sm text-slate-400">
            Opens demo.medsys.healthcare in a new tab
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: What's included */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              What&apos;s inside the demo
            </h3>
            <ul className="space-y-5">
              {includes.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-teal-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Right: Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/60 p-6 lg:p-8"
          >
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xl font-bold text-slate-900">
                Sign-in credentials
              </h3>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                Ready to use
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Every account uses the same password. Click any field to copy it.
            </p>

            {/* Shared password */}
            <div className="flex items-center justify-between gap-3 bg-slate-900 rounded-xl px-4 py-3 mb-5">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Password (all accounts)
                </p>
                <code className="text-base font-mono font-semibold text-white">
                  {SHARED_PASSWORD}
                </code>
              </div>
              <div className="text-slate-300">
                <CopyButton value={SHARED_PASSWORD} label="password" />
              </div>
            </div>

            {/* Accounts */}
            <div className="space-y-3">
              {credentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.username}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 border transition-colors ${
                      cred.highlight
                        ? "border-teal-300 bg-teal-50/60"
                        : "border-slate-200 bg-slate-50/60"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg ${cred.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono font-semibold text-slate-800">
                          {cred.username}
                        </code>
                        <CopyButton
                          value={cred.username}
                          label={`${cred.role} username`}
                        />
                      </div>
                      <p className="text-xs text-slate-500">
                        <span className="font-medium text-slate-600">
                          {cred.role}
                        </span>{" "}
                        · {cred.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-600 rounded-full hover:bg-teal-700 transition-all shadow-sm"
            >
              Open demo.medsys.healthcare
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
