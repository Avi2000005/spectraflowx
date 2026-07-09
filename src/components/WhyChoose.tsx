import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { whyChoose } from "../data/content";

export function WhyChoose() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why SpectraFlow X"
          title="The advantages that separate good from unforgettable."
          description="Every project is built on principles that protect your investment and accelerate your growth."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glow-border group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.045]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/20 to-cyan/10 text-cyan transition-colors group-hover:text-white">
                  <Icon size={19} strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-white">{f.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/50">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
