"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "MedSys cut our patient wait time by 40%. The front desk sees queues in real time, the lab gets orders instantly, and billing happens automatically. We went from paper chaos to a connected system in weeks.",
    name: "Dr. Kwaku Amoah",
    role: "Medical Director",
    clinic: "Tema Community Clinic",
    rating: 5,
  },
  {
    quote:
      "The AI dictation changed everything for me. I speak my notes naturally after each patient, and MedSys structures them into proper SOAP format. I spend evenings with my family now, not typing charts.",
    name: "Dr. Abena Osei",
    role: "General Practitioner",
    clinic: "Osei Family Practice",
    rating: 5,
  },
  {
    quote:
      "Our pharmacy used to lose track of expiring medications constantly. MedSys alerts us weeks in advance, suggests substitutions, and the inventory management alone paid for the system in the first quarter.",
    name: "Emmanuel Darko",
    role: "Head Pharmacist",
    clinic: "Korle Bu Pharmacy Unit",
    rating: 5,
  },
];

export default function Testimonials() {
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
            What Clinics Are Saying
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-slate-50 rounded-2xl p-6 lg:p-8 border border-slate-100 hover:shadow-lg hover:shadow-slate-200/50 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed text-sm mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {testimonial.role} · {testimonial.clinic}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Case study CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            See how Tema Community Clinic reduced patient wait times by 40%
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
