import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Wrench, TrendingUp, ChevronRight } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { industries } from "../data/industries";
import { cn } from "../utils/cn";

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Group({
  title,
  icon,
  items,
  color,
  keyId,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  color: string;
  keyId: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white/80">
        <span className={cn("flex h-6 w-6 items-center justify-center rounded-md", color)}>{icon}</span>
        {title}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <motion.span
            key={keyId + item}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[13px] text-white/75"
          >
            {item}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function Industries() {
  const [active, setActive] = useState(0);
  const ind = industries[active];

  return (
    <section id="industries" className="relative py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-electric/10 blur-[140px]" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Industries We Empower"
          title="Tailored technology for the businesses that move the world."
          description="Select an industry to see the exact problems we solve, the solutions we build, and the impact you can expect."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* Left / slider list */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {industries.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative flex min-w-[220px] items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 lg:min-w-0",
                  active === i
                    ? "border-electric/40 bg-electric/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                {active === i && (
                  <motion.span
                    layoutId="ind-active"
                    className="absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-electric to-cyan"
                  />
                )}
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-cyan shrink-0">
                  <item.icon size={18} strokeWidth={1.8} />
                </span>
                <span
                  className={cn(
                    "flex-1 text-sm font-medium transition-colors",
                    active === i ? "text-white" : "text-white/60 group-hover:text-white/85"
                  )}
                >
                  {item.name}
                </span>
                <ChevronRight
                  size={15}
                  className={cn(
                    "shrink-0 transition-all",
                    active === i ? "text-cyan opacity-100" : "text-white/30 opacity-0 group-hover:opacity-60"
                  )}
                />
              </button>
            ))}
          </div>

          {/* Right / detail panel */}
          <div className="glow-border relative min-h-[440px] overflow-hidden rounded-3xl border border-white/10 bg-panel/50 p-7 sm:p-9">
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                    <ind.icon size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">{ind.name}</h3>
                </div>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/60">{ind.overview}</p>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <Group
                    keyId={ind.id + "p"}
                    title="Common Business Problems"
                    icon={<AlertTriangle size={13} className="text-rose-300" />}
                    color="bg-rose-500/15"
                    items={ind.problems}
                  />
                  <Group
                    keyId={ind.id + "s"}
                    title="Our Solutions"
                    icon={<Wrench size={13} className="text-cyan" />}
                    color="bg-cyan/15"
                    items={ind.solutions}
                  />
                </div>

                <div className="mt-8">
                  <Group
                    keyId={ind.id + "i"}
                    title="Business Impact"
                    icon={<TrendingUp size={13} className="text-emerald-300" />}
                    color="bg-emerald-500/15"
                    items={ind.impact}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-sm text-white/40">
            Don't see your industry? We adapt to any business — <a href="#/contact" className="text-cyan hover:underline">let's talk</a>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
