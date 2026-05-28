"use client";

import { motion } from "framer-motion";
import {
  Shield,
  KeyRound,
  Lock,
  UserCheck,
  FileSearch,
  Siren,
  MapPin,
  Database,
  ShieldCheck,
} from "lucide-react";

const securityFeatures = [
  {
    icon: UserCheck,
    title: "Role-Based Access Control",
    description: "9 distinct user roles with granular permissions",
  },
  {
    icon: KeyRound,
    title: "JWT Authentication",
    description: "Secure token-based auth with blacklisting",
  },
  {
    icon: Lock,
    title: "Account Lockout",
    description: "Auto-lock after 5 failed attempts, 15-minute cooldown",
  },
  {
    icon: Shield,
    title: "Password Policies",
    description: "90-day expiry, history tracking, complexity enforcement",
  },
  {
    icon: FileSearch,
    title: "Complete Audit Logging",
    description: "Every user action tracked and searchable",
  },
  {
    icon: Siren,
    title: "Breakglass Access",
    description: "Emergency access with full alert tracking",
  },
  {
    icon: MapPin,
    title: "Geolocation Tracking",
    description: "Login distance monitoring from clinic location",
  },
  {
    icon: Database,
    title: "Database Isolation",
    description: "Each clinic's data is completely separate",
  },
  {
    icon: ShieldCheck,
    title: "Encryption Everywhere",
    description: "SSL/TLS in transit, encrypted at rest",
  },
];

export default function Security() {
  return (
    <section id="security" className="py-24 lg:py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Your Patients&apos; Data.
            <br />
            <span className="text-teal-600">Fort Knox Protection.</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Security isn&apos;t a feature checkbox — it&apos;s the foundation.
            Every layer of MedSys is built with healthcare-grade protection.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {securityFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-white rounded-xl border border-slate-200/60 p-5 hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-200 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
