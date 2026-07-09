import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Check, Phone } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const services = ["Website", "Web App", "SaaS", "AI Automation", "CRM / ERP", "Mobile App", "Other"];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("Website");

  useEffect(() => {
    const pre = localStorage.getItem("preselectedService");
    if (pre) {
      const lowerPre = pre.toLowerCase();
      let matched = "Website";
      if (lowerPre.includes("web app") || lowerPre.includes("application")) {
        matched = "Web App";
      } else if (lowerPre.includes("saas")) {
        matched = "SaaS";
      } else if (lowerPre.includes("automation") || lowerPre.includes("chatbots") || lowerPre.includes("chatbot") || lowerPre.includes("agent")) {
        matched = "AI Automation";
      } else if (lowerPre.includes("crm") || lowerPre.includes("erp")) {
        matched = "CRM / ERP";
      } else if (lowerPre.includes("mobile") || lowerPre.includes("app dev")) {
        matched = "Mobile App";
      } else if (lowerPre.includes("website") || lowerPre.includes("design") || lowerPre.includes("seo") || lowerPre.includes("security") || lowerPre.includes("maintenance")) {
        matched = "Website";
      } else {
        matched = "Other";
      }
      setService(matched);
      localStorage.removeItem("preselectedService");
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const clientName = formData.get("name") as string;
    const clientEmail = formData.get("email") as string;
    const clientCompany = (formData.get("company") as string) || "N/A";
    const projectDetails = formData.get("message") as string;

    const formattedMessage = 
      `*New Project Enquiry*\n\n` +
      `*Name:* ${clientName}\n` +
      `*Email:* ${clientEmail}\n` +
      `*Company:* ${clientCompany}\n` +
      `*Service:* ${service}\n\n` +
      `*Details:* \n${projectDetails}`;

    const whatsappUrl = `https://wa.me/917058061264?text=${encodeURIComponent(formattedMessage)}`;

    setSent(true);
    setTimeout(() => setSent(false), 4000);

    // Open WhatsApp with form content pre-filled
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/12 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="glow-border overflow-hidden rounded-[2rem] border border-white/10 bg-panel/60">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            {/* Left: pitch + details */}
            <div className="relative border-b border-white/10 p-9 sm:p-11 lg:border-b-0 lg:border-r">
              <div className="pointer-events-none absolute inset-0 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_70%)]" />
              <Reveal>
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-cyan/90">Let's build</span>
                <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Ready to turn your vision into <span className="text-gradient">technology?</span>
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/55">
                  Tell us about your project. Submitting this form opens WhatsApp directly to send your details to our senior team.
                </p>
              </Reveal>

              <div className="mt-9 space-y-3">
                <a
                  href="https://wa.me/917058061264"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 transition-colors hover:bg-emerald-400/[0.1]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <WhatsAppIcon size={19} />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">Chat on WhatsApp</div>
                    <div className="text-xs text-white/45">+91 7058061264 (Fastest response)</div>
                  </div>
                  <ArrowUpRight size={17} className="text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-cyan">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">Call Us</div>
                    <div className="mt-1 flex flex-col gap-1.5 text-xs text-white/55">
                      <a href="tel:+917058061264" className="hover:text-cyan transition-colors">+91 7058061264</a>
                      <a href="tel:+918857884440" className="hover:text-cyan transition-colors">+91 8857884440</a>
                      <a href="tel:+919422358737" className="hover:text-cyan transition-colors">+91 9422358737</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-violet">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">Our Office Address</div>
                    <div className="mt-1 text-xs text-white/55 leading-relaxed">
                      N-4 CIDCO, Jai Bhavani Nagar,<br />
                      Chh. Sambhajinagar - 431001
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: form */}
            <div className="p-9 sm:p-11">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" name="name" placeholder="Jane Doe" />
                  <Field label="Work email" name="email" type="email" placeholder="jane@company.com" />
                </div>
                <Field label="Company" name="company" placeholder="Acme Inc." required={false} />

                <div>
                  <label className="mb-2.5 block text-xs font-medium text-white/60">What do you need?</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setService(s)}
                        className={
                          "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors " +
                          (service === s
                            ? "border-cyan/50 bg-cyan/10 text-white"
                            : "border-white/10 text-white/55 hover:border-white/25")
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-white/60">Project details</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your goals, timeline, and what success looks like…"
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-cyan/50 focus:bg-white/[0.05]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full py-4 text-sm font-semibold text-white"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-electric via-[#3f7bff] to-cyan transition-transform duration-500 group-hover:scale-105" />
                  <span className="relative z-10 flex items-center gap-2">
                    {sent ? (
                      <>
                        <Check size={16} /> Message sent — we'll be in touch
                      </>
                    ) : (
                      <>
                        Start Your Project <ArrowUpRight size={16} />
                      </>
                    )}
                  </span>
                </motion.button>
                <p className="text-center text-[11px] text-white/35">
                  By submitting you agree to be contacted about your enquiry. We never share your data.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-medium text-white/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-cyan/50 focus:bg-white/[0.05]"
      />
    </div>
  );
}
