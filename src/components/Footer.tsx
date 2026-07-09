const cols = [
  {
    title: "Services",
    links: [
      { name: "Website Development", href: "#/services" },
      { name: "SaaS Development", href: "#/services" },
      { name: "AI Automation", href: "#/services" },
      { name: "Mobile Apps", href: "#/services" },
      { name: "Cloud & DevOps", href: "#/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#/about" },
      { name: "Portfolio", href: "#/work" },
      { name: "Process", href: "#/process" },
      { name: "FAQ", href: "#/faq" },
      { name: "Contact", href: "#/contact" },
    ],
  },
  {
    title: "Industries",
    links: [
      { name: "Hospitality", href: "#/industries" },
      { name: "Healthcare", href: "#/industries" },
      { name: "E-commerce", href: "#/industries" },
      { name: "Real Estate", href: "#/industries" },
      { name: "SaaS", href: "#/industries" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-electric/5 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-cyan font-display text-sm font-extrabold text-white">
                S
              </span>
              <span className="font-display text-[15px] font-bold text-white">
                SpectraFlow<span className="text-cyan"> X</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              Where vision meets technology. We solve real business problems with modern software, AI, and design.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/40">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="text-sm text-white/55 transition-colors hover:text-cyan">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} SpectraFlow X. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="#/privacy" className="transition-colors hover:text-white/70">Privacy</a>
            <a href="#/terms" className="transition-colors hover:text-white/70">Terms</a>
            <a href="#/contact" className="transition-colors hover:text-white/70">Contact</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
