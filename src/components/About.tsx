"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const team = [
  { name: "Kofi Mensah", role: "CEO & Co-Founder" },
  { name: "Ama Serwaa", role: "CTO & Co-Founder" },
  { name: "Yaw Boateng", role: "Head of Product" },
  { name: "Nana Agyemang", role: "Lead Engineer" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Built by People Who
              <br />
              <span className="text-teal-600">Understand Clinics</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              MedSys wasn&apos;t built from a Silicon Valley whiteboard. It was
              built from inside the clinic — from the receptionist who needs to
              check in 50 patients before lunch, from the pharmacist who tracks
              expiry dates by hand, from the doctor who spends more time typing
              notes than seeing patients.
            </p>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Every feature exists because a real nurse, doctor, pharmacist, or
              receptionist needed it. That&apos;s not a marketing line — it&apos;s
              our development process.
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm font-medium text-teal-700 bg-teal-50 px-4 py-2.5 rounded-full w-fit">
              <MapPin className="w-4 h-4" />
              Based in Accra, Ghana. Built for Africa. Ready for the world.
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="bg-white rounded-xl border border-slate-200/60 p-5 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center mx-auto mb-3 text-teal-700 font-bold text-lg">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
