import { useState, useEffect } from "react";
import { Terminal, Shield, Zap, Sparkles, Cpu, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

const CODE_LINES = [
  { text: ">> npm run dev:spectraflow", color: "text-white/40" },
  { text: "[sys] Initializing SpectraFlow X engine...", color: "text-cyan" },
  { text: "[sys] Loading AI models & agent integrations...", color: "text-white/60" },
  { text: "[ai] Agent Core: Status OK (Gemini Pro/Claude)", color: "text-emerald-400" },
  { text: "[sys] Connecting DB pool (Supabase PostgreSQL)...", color: "text-white/60" },
  { text: "[sys] Running database migrations... done.", color: "text-emerald-400" },
  { text: "[dev] SEO Optimizations: Pre-rendering static pages...", color: "text-violet" },
  { text: "[dev] Dev Server listening on port 3000.", color: "text-white/80" },
  { text: "[metrics] Performance Audit: Page load speed 0.4s", color: "text-cyan" },
  { text: "[security] Firewall active (Cloudflare WAF).", color: "text-emerald-400" },
  { text: "[ai] Automation Agent: Running task queue...", color: "text-violet" },
  { text: ">> pipeline status: ACTIVE & SECURED", color: "text-cyan font-bold" },
];

const METRICS_DIAGNOSTICS = {
  ai: [
    { text: ">> Initializing AI workflow telemetry...", color: "text-white/40" },
    { text: "[AI-Agent] Monitoring webhook events on trigger: inbound_customer_lead", color: "text-white/60" },
    { text: "[AI-Agent] Intent detected: Requesting API Integration details", color: "text-cyan" },
    { text: "[AI-Agent] Executed node: Semantic_Search_Docs (Score: 0.96)", color: "text-violet" },
    { text: "[AI-Agent] Response drafted and email sent in 1.4s (Automated)", color: "text-emerald-400" },
    { text: "[AI-Agent] Webhook callback payload verified: status 200 OK", color: "text-emerald-400" },
  ],
  health: [
    { text: ">> Pinging active edge CDN cache nodes...", color: "text-white/40" },
    { text: "[DNS-Ping] us-east-1 (N. Virginia)  :: 18ms (Online)", color: "text-emerald-400" },
    { text: "[DNS-Ping] ap-south-1 (Mumbai)      :: 6ms (Online)", color: "text-emerald-400" },
    { text: "[DNS-Ping] eu-central-1 (Frankfurt)  :: 34ms (Online)", color: "text-emerald-400" },
    { text: "[CPU-Load] Core-0: 8.5% | Core-1: 11.2% (Healthy limits)", color: "text-white/60" },
    { text: "[Memory]   Active allocation: 4.88 GB / 16.00 GB", color: "text-white/60" },
    { text: "[Status]   All servers operational. SLA compliance 99.99%", color: "text-cyan font-bold" },
  ],
  security: [
    { text: ">> Starting real-time firewall threat audit...", color: "text-white/40" },
    { text: "[WAF] Scanned 187 HTTP packets from Edge network...", color: "text-white/60" },
    { text: "[Firewall] Blocked SQLi probe attempt from IP 185.190.140.23", color: "text-rose-400" },
    { text: "[Audit] SSL Certificate verified: valid for 264 days", color: "text-emerald-400" },
    { text: "[CORS] Request policies updated. Origin authorization checked", color: "text-white/60" },
    { text: "[Integrity] File checksum comparison matching master branch: verified", color: "text-cyan" },
  ],
  speed: [
    { text: ">> Auditing Lighthouse Core Web Vitals...", color: "text-white/40" },
    { text: "[Lighthouse] Running mobile compilation performance audit", color: "text-white/60" },
    { text: "[Metric] Largest Contentful Paint (LCP)  :: 0.3s (Passed)", color: "text-emerald-400" },
    { text: "[Metric] First Input Delay (FID)          :: 12ms (Passed)", color: "text-emerald-400" },
    { text: "[Metric] Cumulative Layout Shift (CLS)    :: 0.01 (Passed)", color: "text-emerald-400" },
    { text: "[Score] Performance: 99% | Accessibility: 100% | SEO: 100%", color: "text-cyan font-bold" },
  ],
};

function TypewriterLine({ text, color, delay = 8 }: { text: string; color: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);

  return <span className={color}>{displayed}</span>;
}

export function VisualShowcase() {
  const [activeTab, setActiveTab] = useState<"terminal" | "stats">("terminal");
  const [visibleLines, setVisibleLines] = useState<number>(3);
  const [selectedMetric, setSelectedMetric] = useState<"ai" | "health" | "security" | "speed">("ai");
  const [metricLines, setMetricLines] = useState<number>(2);

  // Animate terminal lines typing
  useEffect(() => {
    if (activeTab !== "terminal") return;
    const interval = setInterval(() => {
      setVisibleLines((prev) => (prev < CODE_LINES.length ? prev + 1 : 3));
    }, 2200);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Animate metric diagnostics typing when metric changes
  useEffect(() => {
    if (activeTab !== "stats") return;
    const maxLines = METRICS_DIAGNOSTICS[selectedMetric].length;
    setMetricLines(2); // reset typing lines
    const interval = setInterval(() => {
      setMetricLines((prev) => (prev < maxLines ? prev + 1 : prev));
    }, 600);
    return () => clearInterval(interval);
  }, [activeTab, selectedMetric]);

  return (
    <div className="glow-border relative w-full rounded-2xl border border-white/10 bg-panel/60 p-2 shadow-[0_40px_120px_-30px_rgba(47,107,255,0.4)]">
      {/* Window Header */}
      <div className="flex flex-col gap-2 border-b border-white/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-3 font-mono text-[10px] text-white/35">console.spectraflowx.com</span>
        </div>

        {/* Custom tabs */}
        <div className="flex gap-1.5 rounded-lg bg-white/5 p-1 select-none w-fit">
          <button
            onClick={() => setActiveTab("terminal")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all ${
              activeTab === "terminal" ? "bg-white/10 text-cyan" : "text-white/50 hover:text-white"
            }`}
          >
            <Terminal size={12} />
            Live Pipeline
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-all ${
              activeTab === "stats" ? "bg-white/10 text-cyan" : "text-white/50 hover:text-white"
            }`}
          >
            <Zap size={12} />
            System Metrics
          </button>
        </div>
      </div>

      {/* Showcase area */}
      <div className="relative min-h-[320px] overflow-hidden rounded-b-xl bg-ink/75 p-5 font-mono text-sm sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-15" />

        {activeTab === "terminal" ? (
          /* Terminal Tab */
          <div className="space-y-2 text-left">
            {CODE_LINES.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={line.text}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs leading-relaxed flex items-start gap-2.5"
              >
                <span className="text-white/20 select-none w-4">{i + 1}</span>
                <TypewriterLine text={line.text} color={line.color} delay={10} />
              </motion.div>
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block h-3.5 w-1.5 bg-cyan ml-1 align-middle"
            />
          </div>
        ) : (
          /* System metrics Tab */
          <div className="grid gap-5 text-left sm:grid-cols-2">
            {/* Left Col: KPI Cards */}
            <div className="space-y-3.5">
              <div
                onClick={() => setSelectedMetric("ai")}
                className={cn(
                  "rounded-xl border p-4 flex items-center gap-3 cursor-pointer select-none transition-all duration-300 hover:scale-[1.01]",
                  selectedMetric === "ai"
                    ? "border-cyan bg-cyan/[0.04] shadow-[0_0_15px_rgba(34,211,238,0.12)]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                  <Cpu size={16} />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/35 font-semibold">AI Automation Rate</div>
                  <div className="font-display text-base font-bold text-white mt-0.5">98.6% Efficiency</div>
                </div>
              </div>

              <div
                onClick={() => setSelectedMetric("health")}
                className={cn(
                  "rounded-xl border p-4 flex items-center gap-3 cursor-pointer select-none transition-all duration-300 hover:scale-[1.01]",
                  selectedMetric === "health"
                    ? "border-cyan bg-cyan/[0.04] shadow-[0_0_15px_rgba(34,211,238,0.12)]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 size={16} />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/35 font-semibold">Global Server Health</div>
                  <div className="font-display text-base font-bold text-white mt-0.5">100% Operational</div>
                </div>
              </div>

              <div
                onClick={() => setSelectedMetric("security")}
                className={cn(
                  "rounded-xl border p-4 flex items-center gap-3 cursor-pointer select-none transition-all duration-300 hover:scale-[1.01]",
                  selectedMetric === "security"
                    ? "border-cyan bg-cyan/[0.04] shadow-[0_0_15px_rgba(34,211,238,0.12)]"
                    : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet/10 text-violet">
                  <Shield size={16} />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/35 font-semibold">Security Rating</div>
                  <div className="font-display text-base font-bold text-white mt-0.5">SSL Secured (A+)</div>
                </div>
              </div>
            </div>

            {/* Right Col: Graphic Chart */}
            <div
              onClick={() => setSelectedMetric("speed")}
              className={cn(
                "flex flex-col justify-between rounded-xl border p-5 cursor-pointer select-none transition-all duration-300 hover:scale-[1.01]",
                selectedMetric === "speed"
                  ? "border-cyan bg-cyan/[0.04] shadow-[0_0_15px_rgba(34,211,238,0.12)]"
                  : "border-white/5 bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.035]"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">Load speed optimization</span>
                  <span className="flex items-center gap-1 text-[10px] text-cyan font-bold">
                    <Sparkles size={10} /> Fast
                  </span>
                </div>
                <div className="font-display mt-2 text-2xl font-bold text-white">0.4s Load Time</div>
                <p className="mt-1 text-[11px] text-white/45 leading-relaxed font-sans">
                  Engineered with code splitting, edge middleware, and compressed layouts.
                </p>
              </div>

              {/* Animated graph */}
              <div className="relative mt-6 h-20 w-full">
                <svg className="h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Graph path background */}
                  <path
                    d="M0,35 C20,20 30,30 45,20 C60,10 75,30 100,10 L100,40 L0,40 Z"
                    fill="url(#chart-grad)"
                  />
                  {/* Graph Line */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    d="M0,35 C20,20 30,30 45,20 C60,10 75,30 100,10"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                  />
                  {/* Pulsing indicator */}
                  <circle cx="100" cy="10" r="2.5" fill="#22d3ee" className="animate-ping" />
                  <circle cx="100" cy="10" r="1.5" fill="#22d3ee" />
                </svg>
              </div>
            </div>

            {/* Bottom Col: Diagnostics Stream */}
            <div className="sm:col-span-2 rounded-xl border border-white/5 bg-ink/90 p-4 select-text">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                <span className="text-[10px] uppercase tracking-wider text-cyan flex items-center gap-1.5">
                  <Terminal size={11} />
                  Live Metric Diagnostics: {selectedMetric.toUpperCase()}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
              </div>
              <div className="space-y-1.5 min-h-[90px] font-mono text-[11px] leading-relaxed text-left">
                {METRICS_DIAGNOSTICS[selectedMetric].slice(0, metricLines).map((line, i) => (
                  <motion.div
                    key={selectedMetric + i + line.text}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-2.5"
                  >
                    <span className="text-white/20 select-none w-4">{i + 1}</span>
                    <TypewriterLine text={line.text} color={line.color} delay={8} />
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block h-3 w-1 bg-cyan ml-1 align-middle"
                />
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
