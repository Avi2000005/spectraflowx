import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "../utils/cn";

const links = [
  { label: "Home", href: "#/" },
  { label: "About", href: "#/about" },
  { label: "Industries", href: "#/industries" },
  { label: "Services", href: "#/services" },
  { label: "Work", href: "#/work" },
  { label: "Process", href: "#/process" },
  { label: "FAQ", href: "#/faq" },
  { label: "Contact", href: "#/contact" },
];

export function Navbar({ currentHash = "#/" }: { currentHash?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
          scrolled ? "glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]" : "border border-transparent"
        )}
      >
        <a href="#/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-cyan">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-electric to-cyan blur-md opacity-60 transition-opacity group-hover:opacity-90" />
            <span className="relative font-display text-sm font-extrabold text-white">S</span>
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-white">
            SpectraFlow<span className="text-cyan"> X</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = l.href === "#/" 
              ? (currentHash === "#/" || currentHash === "#/home" || currentHash === "")
              : currentHash === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-all duration-300 border",
                  isActive
                    ? "text-cyan bg-white/[0.04] border-white/10 shadow-[0_0_12px_rgba(34,211,238,0.1)]"
                    : "text-white/60 border-transparent hover:text-white"
                )}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        <div className="hidden md:block">
          <a
            href="#/contact"
            className={cn(
              "group relative inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03] select-none",
              currentHash === "#/contact"
                ? "bg-gradient-to-r from-electric to-cyan text-white shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                : "bg-white text-ink hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            )}
          >
            Start Your Project
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden hover:bg-white/5 active:scale-95 transition-transform"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass absolute inset-x-4 top-20 z-40 rounded-3xl p-4 md:hidden"
          >
            <div className="flex flex-col">
              {links.map((l) => {
                const isActive = l.href === "#/" 
                  ? (currentHash === "#/" || currentHash === "#/home" || currentHash === "")
                  : currentHash === l.href;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm transition-colors",
                      isActive
                        ? "bg-white/10 text-cyan font-semibold border border-white/5"
                        : "text-white/80 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {l.label}
                  </a>
                );
              })}
              <a
                href="#/contact"
                onClick={() => setOpen(false)}
                className={cn(
                  "mt-2 rounded-xl px-4 py-3 text-center font-semibold text-sm transition-all duration-300",
                  currentHash === "#/contact"
                    ? "bg-gradient-to-r from-electric to-cyan text-white shadow-lg"
                    : "bg-white text-ink"
                )}
              >
                Start Your Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
