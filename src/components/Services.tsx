import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, CheckCircle } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { services, type Service } from "../data/content";

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleEnquire = (serviceTitle: string) => {
    localStorage.setItem("preselectedService", serviceTitle);
    window.location.hash = "#/contact";
    setSelectedService(null);
  };

  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Services"
          title="End-to-end capabilities under one senior team."
          description="From first pixel to production infrastructure, everything you need to build, launch, and grow — engineered to a premium standard."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedService(s)}
                className="glow-border group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.045] cursor-pointer"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-electric/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] text-cyan transition-all duration-300 group-hover:border-cyan/40 group-hover:text-white">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{s.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-xs font-medium text-emerald-300/90">→ {s.benefit}</span>
                  <span className="flex items-center gap-1.5 text-xs text-white/30 group-hover:text-cyan transition-colors">
                    <span>Learn More</span>
                    <ArrowRight
                      size={13}
                      className="transition-all duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-ink/40">
            {/* Backdrop close click area */}
            <div className="absolute inset-0 cursor-default" onClick={() => setSelectedService(null)} />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glow-border relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-panel/95 p-6 sm:p-8 shadow-2xl z-10 text-left"
            >
              {/* Corner Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-white/40 hover:bg-white/5 hover:text-white transition-colors cursor-pointer outline-none"
              >
                <X size={16} />
              </button>

              {/* Service Icon & Title */}
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                  <selectedService.icon size={22} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{selectedService.title}</h3>
                  <p className="text-xs text-emerald-400 font-semibold mt-0.5">{selectedService.benefit}</p>
                </div>
              </div>

              {/* Brief Description */}
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {selectedService.description}
              </p>

              {/* Detailed Checklist */}
              <div className="mt-6 border-t border-white/5 pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  What's Included & Deliverables
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {selectedService.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-white/80">
                      <CheckCircle size={14} className="text-cyan shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleEnquire(selectedService.title)}
                  className="flex-1 rounded-xl bg-gradient-to-r from-electric to-cyan px-5 py-3 text-center text-xs font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] cursor-pointer outline-none"
                >
                  Enquire About This Service
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 text-center text-xs font-bold text-white/60 hover:bg-white/5 hover:text-white transition-all cursor-pointer outline-none"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
