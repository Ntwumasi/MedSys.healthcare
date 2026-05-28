"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Clock,
  Users,
} from "lucide-react";

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  {
    label: "Database Tables",
    value: 60,
    suffix: "+",
    icon: BarChart3,
  },
  {
    label: "API Controllers",
    value: 33,
    suffix: "",
    icon: TrendingUp,
  },
  {
    label: "User Roles",
    value: 9,
    suffix: "",
    icon: Users,
  },
  {
    label: "UI Components",
    value: 40,
    suffix: "+",
    icon: Clock,
  },
];

const dashboardItems = [
  "Revenue trends by department and payer",
  "Lab turnaround time analytics",
  "Appointment volume and no-show rates",
  "Pharmacy dispensing analytics",
  "Aging reports for outstanding invoices",
  "Provider performance metrics",
];

export default function Analytics() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
            Data That Drives
            <br />
            <span className="text-teal-600">Better Decisions</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Real-time dashboards give administrators and department heads the
            visibility they need — without waiting for manual reports.
          </p>
        </motion.div>

        {/* Animated counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center bg-white rounded-2xl border border-slate-200/60 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-teal-600" />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-slate-900">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl border border-slate-200/60 shadow-xl shadow-slate-200/30 overflow-hidden"
        >
          <div className="bg-slate-50 border-b border-slate-200/60 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-teal-600" />
              <span className="font-semibold text-slate-800">
                Analytics Dashboard
              </span>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-medium">
                Live
              </div>
            </div>
          </div>
          <div className="p-6 lg:p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Chart placeholder */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                <h4 className="text-sm font-semibold text-slate-700 mb-4">
                  Revenue by Department
                </h4>
                <div className="flex items-end gap-3 h-40">
                  {[65, 80, 45, 90, 55, 70].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className="flex-1 bg-gradient-to-t from-teal-600 to-teal-400 rounded-t-md"
                    />
                  ))}
                </div>
                <div className="flex gap-3 mt-2 text-[10px] text-slate-400">
                  {["Lab", "Pharm", "Img", "Consult", "Proc", "Other"].map(
                    (l) => (
                      <span key={l} className="flex-1 text-center">
                        {l}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Metrics list */}
              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-4">
                  Available Reports
                </h4>
                <div className="space-y-3">
                  {dashboardItems.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.08 }}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-teal-50 transition-colors group"
                    >
                      <div className="w-2 h-2 rounded-full bg-teal-400 group-hover:bg-teal-600 transition-colors" />
                      <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
