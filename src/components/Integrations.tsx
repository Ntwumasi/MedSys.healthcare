"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  ScanLine,
  Mail,
  MessageSquare,
  Brain,
  Link2,
} from "lucide-react";

const integrations = [
  {
    icon: BookOpen,
    name: "QuickBooks Desktop",
    description: "Sync invoices, payments, and customers via Web Connector",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: ScanLine,
    name: "DICOM / Orthanc",
    description: "Full imaging integration with worklist support",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Mail,
    name: "SMTP Email",
    description: "Automated receipts, reminders, and notifications",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: MessageSquare,
    name: "SMS Gateway",
    description: "Patient appointment and payment reminders via SMS",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Brain,
    name: "OpenAI",
    description: "Powers clinical intelligence features across the platform",
    color: "bg-teal-50 text-teal-600",
  },
  {
    icon: Link2,
    name: "REST API",
    description: "Open API for custom integrations and third-party tools",
    color: "bg-rose-50 text-rose-600",
  },
];

export default function Integrations() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Plays Well With Your
            <br />
            <span className="text-teal-600">Existing Tools</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            MedSys integrates with the systems you already depend on — no rip
            and replace required.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, i) => {
            const Icon = integration.icon;
            return (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-xl border border-slate-200/60 p-6 hover:shadow-lg hover:shadow-slate-200/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${integration.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 text-lg">
                  {integration.name}
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  {integration.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
