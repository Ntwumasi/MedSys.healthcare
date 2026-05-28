"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Stethoscope,
  HeartPulse,
  FlaskConical,
  Pill,
  ScanLine,
  Receipt,
} from "lucide-react";

const departments = [
  {
    id: "frontdesk",
    name: "Front Desk",
    icon: Users,
    color: "bg-teal-100 text-teal-700",
    features: [
      "Patient check-in with duplicate detection",
      "Smart appointment scheduling with double-booking prevention",
      "Walk-in patient routing",
      "Real-time department queue visibility",
    ],
    description:
      "Streamline intake with intelligent scheduling that prevents double-bookings and catches duplicate patient records before they cause downstream issues.",
  },
  {
    id: "doctor",
    name: "Doctor's Office",
    icon: Stethoscope,
    color: "bg-emerald-100 text-emerald-700",
    features: [
      "Structured SOAP notes with 32+ H&P template sections",
      "AI-powered voice dictation that auto-parses into clinical notes",
      "One-click multi-department ordering (lab, imaging, pharmacy)",
      "Drug interaction checking and dosage verification",
      "Follow-up tracking with automatic scheduling",
    ],
    description:
      "Everything a physician needs at their fingertips. Dictate notes naturally, order across departments in one click, and let AI handle the structure.",
  },
  {
    id: "nursing",
    name: "Nursing Station",
    icon: HeartPulse,
    color: "bg-rose-100 text-rose-700",
    features: [
      "Triage with priority color coding (green/yellow/red)",
      "Vital signs capture with trend visualization",
      "Procedure ordering and tracking",
      "Short-stay bed management",
      "Nursing inventory and supply requisitions",
    ],
    description:
      "Nurses see what matters: triaged patients by priority, vital sign trends over time, and a clear view of bed availability and pending procedures.",
  },
  {
    id: "lab",
    name: "Laboratory",
    icon: FlaskConical,
    color: "bg-blue-100 text-blue-700",
    features: [
      "Full lab workflow: order → collect → process → verify → report",
      "Critical value alerts with acknowledgment tracking",
      "Quality control with Levy-Jennings rules",
      "Test catalog management with turnaround time tracking",
      "Lab analytics: volume trends, performance by priority",
    ],
    description:
      "From sample collection to verified results, every step is tracked. Critical values trigger instant alerts that require physician acknowledgment.",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    icon: Pill,
    color: "bg-amber-100 text-amber-700",
    features: [
      "Prescription receipt and dispensing workflow",
      "Batch tracking with lot numbers and expiry dates",
      "Low stock and expiring medication alerts",
      "Revenue analytics by medication and payer type",
      "AI-powered medication substitution suggestions",
    ],
    description:
      "Dispensing is just the start. Track every batch, get alerts before medications expire, and let AI suggest substitutions when stock runs low.",
  },
  {
    id: "imaging",
    name: "Imaging",
    icon: ScanLine,
    color: "bg-purple-100 text-purple-700",
    features: [
      "DICOM integration with Orthanc worklist support",
      "Order management for X-Ray, CT, MRI, Ultrasound, Mammogram",
      "Accession number tracking and study retrieval",
      "Web-based DICOM viewer integration",
    ],
    description:
      "Full DICOM integration means imaging orders flow directly to your modalities, and results come back to the patient chart — no manual uploads.",
  },
  {
    id: "billing",
    name: "Billing & Accounts",
    icon: Receipt,
    color: "bg-orange-100 text-orange-700",
    features: [
      "Automatic invoice generation from encounters",
      "Multi-payer support: cash, insurance, corporate",
      "Insurance claim workflow with doctor review and approval",
      "Aging reports and revenue analysis by department",
      "QuickBooks Desktop sync via Web Connector",
      "Payment reminders via email and SMS",
    ],
    description:
      "Invoices generate automatically from clinical encounters. Support cash, insurance, and corporate payers — then sync everything to QuickBooks.",
  },
];

export default function ProductOverview() {
  const [active, setActive] = useState(0);
  const dept = departments[active];
  const Icon = dept.icon;

  return (
    <section id="features" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            One Platform. Every Department.
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            MedSys doesn&apos;t just digitize paper forms. It connects your
            front desk to your lab to your pharmacy to your billing office — in
            real time.
          </p>
        </motion.div>

        {/* Department tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {departments.map((d, i) => {
            const TabIcon = d.icon;
            return (
              <button
                key={d.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                  active === i
                    ? "bg-teal-600 text-white shadow-md shadow-teal-600/20"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span className="hidden sm:inline">{d.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active department content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid lg:grid-cols-2 gap-10 items-start"
          >
            {/* Left: Description + Features */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${dept.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {dept.name}
                </h3>
              </div>
              <p className="text-slate-600 text-lg mb-6">{dept.description}</p>
              <ul className="space-y-3">
                {dept.features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-teal-600" />
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right: Mock UI */}
            <div className="bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-2xl border border-slate-200/60 p-6 lg:p-8">
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-lg ${dept.color} flex items-center justify-center`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      {dept.name} Module
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                    <div className="w-2 h-2 rounded-full bg-slate-200" />
                  </div>
                </div>
                {/* Simulated content rows */}
                <div className="space-y-3">
                  {dept.features.slice(0, 4).map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          i === 0
                            ? "bg-emerald-400"
                            : i === 1
                            ? "bg-amber-400"
                            : "bg-slate-300"
                        }`}
                      />
                      <div
                        className="h-3 bg-slate-100 rounded-full"
                        style={{ width: `${70 - i * 10}%` }}
                      />
                      <div className="h-3 w-12 bg-slate-50 rounded-full ml-auto" />
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                  <div className="h-8 bg-teal-600 rounded-lg w-24" />
                  <div className="h-8 bg-slate-100 rounded-lg w-20" />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
