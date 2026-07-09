import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { techStack } from "../data/content";

export function TechStack() {
  const [expanded, setExpanded] = useState(false);

  const visibleStack = expanded ? techStack : techStack.slice(0, 16);

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Modern tools, chosen with intent."
          description="We work with a carefully curated stack — the same technologies powering the world's fastest-moving companies."
        />

        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          <AnimatePresence>
            {visibleStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 4) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                  style={{ backgroundColor: tech.color, boxShadow: `0 0 12px ${tech.color}70` }}
                />
                <span className="font-medium text-white/75 transition-colors group-hover:text-white">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {techStack.length > 16 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setExpanded(!expanded)}
              className="rounded-full border border-white/10 bg-panel/60 px-6 py-2.5 text-xs font-semibold text-white/70 hover:border-cyan/40 hover:bg-cyan/[0.05] hover:text-cyan transition-all duration-300 shadow-lg active:scale-95 cursor-pointer outline-none"
            >
              {expanded ? "Show Less" : "Load More Technologies"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
