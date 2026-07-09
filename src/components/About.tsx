import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { motion } from "framer-motion";

const trackRecord = [
  {
    name: "shivcoretech.com",
    type: "IT Solutions Platform",
    status: "Live & Secured",
    link: "#/work",
  },
  {
    name: "Suyog Classes",
    type: "Coaching Institute Portal",
    status: "Live in Production",
    link: "#/work",
  },
  {
    name: "Sneh Sarees",
    type: "Headless E-Commerce Store",
    status: "Ongoing Development",
    link: "#/work",
  },
];

const pillars = [
  { title: "Problem-first thinking", desc: "We start with your business challenge, then engineer the right technology around it." },
  { title: "Senior-only teams", desc: "Every line is written and reviewed by experienced engineers and designers." },
  { title: "Built to scale", desc: "Architecture that performs beautifully at ten users and ten million." },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Who We Are"
          title="A partner obsessed with your outcomes, not just your output."
          description="SpectraFlow X is the best IT company in Chhatrapati Sambhajinagar, Maharashtra, and a leading software development partner in India. We design and build modern websites, custom software, headless e-commerce, AI automation, CRM, ERP, and cloud solutions — always in service of a real business goal."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="glow-border h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:bg-white/[0.04]">
                <div className="font-display text-lg font-semibold text-white">{p.title}</div>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan/70">
              Active Production Deployments
            </h3>
            
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {trackRecord.map((tr) => (
                <a
                  href={tr.link}
                  target={tr.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  key={tr.name}
                  className="glow-border block rounded-xl border border-white/10 bg-panel/40 p-5 text-left transition-all duration-300 hover:border-cyan/30 hover:bg-white/[0.03] hover:scale-[1.01]"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-3">
                    <span className="text-[9px] uppercase font-semibold tracking-wider text-cyan/80">
                      {tr.type}
                    </span>
                    <span className="flex items-center gap-1.5 text-[9px] font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {tr.status}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-white tracking-tight">
                    {tr.name}
                  </h4>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* trust marquee */}
      <div className="relative mt-20 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <motion.div className="flex w-max gap-14 animate-marquee">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-14">
              {["Shivcore Tech", "Suyog Classes", "Sneh Sarees", "Shivcore Tech", "Suyog Classes", "Sneh Sarees"].map(
                (b, idx) => (
                  <span
                    key={b + dup + idx}
                    className="font-display text-xl font-bold tracking-tight text-white/20 transition-colors hover:text-white/50"
                  >
                    {b}
                  </span>
                )
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
