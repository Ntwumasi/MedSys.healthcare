"use client";

import { motion } from "framer-motion";
import {
  FileText,
  HeartPulse,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/30 pt-16">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-teal-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-emerald-200/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] bg-teal-100/30 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              The Complete EMR Platform for{" "}
              <span className="text-teal-600">Modern Clinics</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
              From patient check-in to final invoice — MedSys connects every
              department, every workflow, every data point. Built for how clinics
              actually work.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="https://demo.medsys.healthcare"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-teal-600 rounded-full hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/25 hover:shadow-teal-600/40 hover:-translate-y-0.5"
              >
                Try the Live Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-teal-700 border-2 border-teal-200 rounded-full hover:bg-teal-50 hover:border-teal-300 transition-all"
              >
                Request a Demo
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              No sign-up required —{" "}
              <a
                href="#live-demo"
                className="font-medium text-teal-600 hover:text-teal-700 underline underline-offset-2"
              >
                use the demo credentials below
              </a>
              .
            </p>
          </motion.div>

          {/* Right: Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="relative"
          >
            {/* Main dashboard card */}
            <div className="relative bg-white rounded-2xl shadow-2xl shadow-slate-200/60 border border-slate-200/60 p-6">
              {/* Dashboard header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                    Dashboard
                  </p>
                  <h3 className="text-lg font-bold text-slate-800">
                    Dr. Mensah&apos;s Overview
                  </h3>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: "Patients Today", value: "24", trend: "+3" },
                  { label: "Pending Labs", value: "8", trend: "-2" },
                  { label: "Appointments", value: "12", trend: "+1" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-slate-50 rounded-lg p-3 text-center"
                  >
                    <p className="text-2xl font-bold text-slate-800">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Patient list preview */}
              <div className="space-y-2">
                {[
                  {
                    name: "Kwame Asante",
                    time: "9:30 AM",
                    status: "In Progress",
                    statusColor: "bg-teal-100 text-teal-700",
                  },
                  {
                    name: "Ama Boateng",
                    time: "10:00 AM",
                    status: "Waiting",
                    statusColor: "bg-amber-100 text-amber-700",
                  },
                  {
                    name: "Yaw Mensah",
                    time: "10:30 AM",
                    status: "Scheduled",
                    statusColor: "bg-slate-100 text-slate-600",
                  },
                ].map((patient) => (
                  <div
                    key={patient.name}
                    className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs font-bold">
                        {patient.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {patient.name}
                        </p>
                        <p className="text-xs text-slate-400">{patient.time}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${patient.statusColor}`}
                    >
                      {patient.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -left-4 lg:-left-8 top-12 glass rounded-xl p-3 shadow-lg max-w-[200px]"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Lab Result Ready
                  </p>
                  <p className="text-[10px] text-slate-500">
                    CBC — Kwame Asante
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -right-2 lg:-right-6 top-1/3 glass rounded-xl p-3 shadow-lg max-w-[210px]"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center">
                  <HeartPulse className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Vitals Captured
                  </p>
                  <p className="text-[10px] text-slate-500">
                    BP: 120/80 · HR: 72
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -bottom-4 left-1/4 glass rounded-xl p-3 shadow-lg max-w-[230px]"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Drug Interaction Alert
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Warfarin + Aspirin — Review
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
