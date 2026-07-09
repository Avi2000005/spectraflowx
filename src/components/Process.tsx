import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { processSteps } from "../data/content";

export function Process() {
  return (
    <section id="process" className="relative py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[300px] w-[900px] -translate-x-1/2 rounded-full bg-violet/10 blur-[130px]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Process"
          title="A proven path from idea to impact."
          description="Eight deliberate stages that keep your project on time, on budget, and aligned with the outcome you care about."
        />

        <div className="mt-16">
          {/* Timeline */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="glow-border group relative h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.045]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                      <step.icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="font-display text-sm font-bold text-white/20 transition-colors group-hover:text-cyan/60">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/50">{step.desc}</p>
                </motion.div>

                {/* Animated connector arrow */}
                {i < processSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (i % 4) * 0.1 + 0.25 }}
                    className="absolute right-[-14px] top-1/2 z-10 hidden origin-left -translate-y-1/2 items-center lg:flex"
                    style={{ display: (i + 1) % 4 === 0 ? "none" : undefined }}
                  >
                    <div className="h-px w-4 bg-gradient-to-r from-cyan/60 to-transparent" />
                    <svg width="10" height="10" viewBox="0 0 10 10" className="text-cyan/70">
                      <path d="M2 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
