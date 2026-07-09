import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";
import { VisualShowcase } from "./VisualShowcase";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const floatCards = [
    { label: "Revenue", value: "+62%", pos: "left-[-4%] top-[18%]", delay: 0.2 },
    { label: "AI Agent", value: "Online", pos: "right-[-3%] top-[10%]", delay: 0.4 },
    { label: "Load time", value: "0.4s", pos: "right-[2%] bottom-[12%]", delay: 0.6 },
  ];

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      {/* Animated aurora background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-electric/25 blur-[130px] animate-aurora" />
        <div className="absolute right-[8%] top-[20%] h-[360px] w-[360px] rounded-full bg-violet/20 blur-[120px] animate-aurora [animation-delay:3s]" />
        <div className="absolute left-[6%] bottom-[6%] h-[320px] w-[320px] rounded-full bg-cyan/15 blur-[120px] animate-aurora [animation-delay:6s]" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70"
          >
            <Sparkles size={13} className="text-cyan" />
            Premium technology agency · AI-first engineering
          </motion.div>

          <h1 className="font-display mt-7 text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
            <LineReveal text="Where Vision" delay={0.15} />
            <br />
            <span className="text-gradient">
              <LineReveal text="Meets Technology." delay={0.32} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            We help ambitious businesses grow with modern websites, custom software, AI,
            and automation. We don't just build software — we solve real business problems
            with technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton href="#/contact">
              Start Your Project <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton href="#/work" variant="ghost">
              <Play size={14} className="fill-white/80" /> View Portfolio
            </MagneticButton>
          </motion.div>
        </div>

        {/* Interactive Visual Console */}
        <motion.div style={{ y: yVisual, opacity }} className="relative mx-auto mt-20 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <VisualShowcase />
          </motion.div>

          {floatCards.map((c) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 + c.delay }}
              className={`glass animate-float-slow absolute ${c.pos} hidden rounded-2xl px-4 py-3 shadow-xl sm:block`}
              style={{ animationDelay: `${c.delay}s` }}
            >
              <div className="text-[10px] uppercase tracking-wider text-white/40">{c.label}</div>
              <div className="font-display text-lg font-bold text-white">{c.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}

function LineReveal({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );
}
