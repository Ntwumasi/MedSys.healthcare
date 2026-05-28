"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Calendar,
  FlaskConical,
  MessageCircle,
  Smartphone,
} from "lucide-react";

const portalFeatures = [
  {
    icon: FileText,
    title: "Medical Records Access",
    description: "Patients view their complete health history securely",
  },
  {
    icon: Calendar,
    title: "Appointment History",
    description: "Past and upcoming visits at a glance",
  },
  {
    icon: FlaskConical,
    title: "Test Results & Lab Reports",
    description: "Results delivered directly when ready",
  },
  {
    icon: MessageCircle,
    title: "Secure Messaging",
    description: "HIPAA-grade communication with providers",
    badge: "Coming Soon",
  },
];

export default function PatientPortal() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Patients Stay
              <br />
              <span className="text-teal-600">Connected</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-lg">
              Give patients a window into their own care. Secure access to
              records, results, and communication — right from their phone.
            </p>

            <div className="mt-8 space-y-4">
              {portalFeatures.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {feature.title}
                        </h3>
                        {feature.badge && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 uppercase tracking-wider">
                            {feature.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="w-[280px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl shadow-slate-300/50">
                <div className="bg-white rounded-[2.3rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="bg-teal-600 px-6 pt-10 pb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Smartphone className="w-4 h-4 text-teal-200" />
                      <span className="text-xs font-medium text-teal-100">
                        MedSys Patient Portal
                      </span>
                    </div>
                    <h4 className="text-white font-bold text-lg">
                      Welcome, Ama
                    </h4>
                    <p className="text-teal-200 text-xs mt-0.5">
                      Your health, in your hands
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                        Next Appointment
                      </p>
                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        Dr. Mensah — General
                      </p>
                      <p className="text-xs text-slate-500">
                        Mon, Jun 3 · 10:00 AM
                      </p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                          <FlaskConical className="w-3 h-3 text-emerald-600" />
                        </div>
                        <p className="text-xs font-semibold text-emerald-700">
                          New Lab Results
                        </p>
                      </div>
                      <p className="text-xs text-emerald-600 mt-1">
                        CBC panel — Results available
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                        Recent Visits
                      </p>
                      <div className="mt-2 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-600">
                            May 15 — Follow-up
                          </span>
                          <span className="text-xs text-teal-600 font-medium">
                            View
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-600">
                            Apr 28 — Lab Work
                          </span>
                          <span className="text-xs text-teal-600 font-medium">
                            View
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
