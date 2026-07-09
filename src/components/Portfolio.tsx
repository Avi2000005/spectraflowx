import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { caseStudies } from "../data/content";
import { cn } from "../utils/cn";

export function Portfolio() {
  return (
    <section id="work" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Portfolio"
          title="Real problems, measurable outcomes."
          description="A selection of platforms we've designed and engineered — and the business impact they delivered."
        />

        <div className="mt-16 space-y-6">
          {caseStudies.map((cs) => (
            <motion.article
              key={cs.client}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glow-border group relative overflow-hidden rounded-3xl border border-white/10 bg-panel/50 p-7 sm:p-10"
            >
              <div
                className={cn(
                  "pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30",
                  cs.accent
                )}
              />
              <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wider text-cyan/90">
                      {cs.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">{cs.client}</h3>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-rose-300/80">The Challenge</div>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/60">{cs.challenge}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-cyan/80">Our Solution</div>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/60">{cs.solution}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {cs.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Device mockup + impact */}
                <div className="flex flex-col gap-5">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink/70 p-1.5 transition-transform duration-500 group-hover:scale-[1.02]">
                    <div className="flex items-center gap-1 px-2 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 p-3">
                      {[...Array(3)].map((_, k) => (
                        <div key={k} className="space-y-2">
                          <div className={cn("h-2 rounded-full bg-gradient-to-r opacity-70", cs.accent)} />
                          <div className="h-10 rounded-lg bg-white/[0.04]" />
                          <div className="h-2 w-2/3 rounded-full bg-white/10" />
                        </div>
                      ))}
                    </div>
                    <div className="mx-3 mb-3 h-16 rounded-lg bg-white/[0.03]">
                      <div className="flex h-full items-end gap-1.5 p-3">
                        {[40, 65, 45, 80, 55, 92, 70].map((h, k) => (
                          <div
                            key={k}
                            className={cn("flex-1 rounded-t bg-gradient-to-t", cs.accent)}
                            style={{ height: `${h}%`, opacity: 0.55 + k * 0.05 }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {cs.impact.map((m) => (
                      <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center">
                        <div className="font-display text-lg font-extrabold text-white">{m.value}</div>
                        <div className="mt-1 text-[10px] leading-tight text-white/45">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
