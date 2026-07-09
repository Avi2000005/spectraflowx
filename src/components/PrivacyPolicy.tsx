import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { ShieldCheck, Eye, Lock, FileText } from "lucide-react";

export function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Information We Collect",
      icon: Eye,
      text: "We collect information you provide directly to us, such as when you submit a project enquiry, fill out our contact form, or communicate with our team via email/WhatsApp. This includes your name, company name, email address, phone number, and project details.",
    },
    {
      title: "2. How We Use Information",
      icon: Lock,
      text: "We use the collected information strictly to process your project enquiries, deliver customer support, improve our services, and communicate updates. We do not sell or lease your personal information to third parties.",
    },
    {
      title: "3. Data Security",
      icon: ShieldCheck,
      text: "We implement advanced industry-standard technical and organizational security measures to safeguard your personal data from unauthorized access, alteration, disclosure, or destruction.",
    },
    {
      title: "4. Your Rights & Contacts",
      icon: FileText,
      text: "You have the right to request access to, correction of, or deletion of your personal data. For any privacy queries or data removal requests, please contact hello@spectraflowx.com or call +91 7058061264.",
    },
  ];

  return (
    <section className="relative py-16">
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-electric/10 blur-[130px]" />
      
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Privacy Policy"
          title="Data integrity and your peace of mind."
          description="Last updated: July 2026. This policy outlines how SpectraFlow X collects, uses, and safeguards your information."
        />

        <div className="mt-14 space-y-6">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glow-border rounded-2xl border border-white/10 bg-panel/60 p-6 sm:p-8 text-left transition-colors hover:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                    <s.icon size={16} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">{s.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/55 whitespace-pre-line">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
