import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { testimonials } from "../data/content";

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-electric/10 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by leaders who don't settle."
          description="The partnership doesn't end at launch — and our clients feel the difference."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glow-border relative rounded-3xl border border-white/10 bg-panel/50 p-8"
            >
              <Quote size={34} className="absolute right-7 top-7 text-white/[0.06]" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, k) => (
                  <Star key={k} size={15} className="fill-cyan text-cyan" />
                ))}
              </div>
              <blockquote className="mt-5 text-[15px] leading-relaxed text-white/75">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet font-display text-sm font-bold text-white">
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  {t.role || t.company ? (
                    <div className="text-xs text-white/45">
                      {t.role}{t.role && t.company ? " · " : ""}{t.company}
                    </div>
                  ) : null}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
