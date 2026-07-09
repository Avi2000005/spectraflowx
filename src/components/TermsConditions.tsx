import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Scale, Briefcase, FileSignature, AlertCircle } from "lucide-react";

export function TermsConditions() {
  const sections = [
    {
      title: "1. Engagement & Enquiries",
      icon: Briefcase,
      text: "Submitting an enquiry via our website or WhatsApp does not establish a binding contract. Binding agreements are subject to separate formal work contracts (Statement of Work) signed by both parties.",
    },
    {
      title: "2. Intellectual Property",
      icon: FileSignature,
      text: "All source files, codebases, designs, custom graphics, and assets produced during an active project remain the property of SpectraFlow X until final invoice clearances are completed. Upon full payment receipt, all rights transfer to the client.",
    },
    {
      title: "3. Disclaimers & Liability",
      icon: AlertCircle,
      text: "We host, deploy, and configure assets on world-class infrastructures (such as AWS and Cloudflare). While we configure high-level security monitors, we are not liable for third-party hosting service drops, cloud routing disruptions, or client-side code modifications.",
    },
    {
      title: "4. Governing Jurisdiction",
      icon: Scale,
      text: "These terms and conditions are governed by and construed in accordance with the laws of Sambhajinagar, India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts of Sambhajinagar.",
    },
  ];

  return (
    <section className="relative py-16">
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-electric/10 blur-[130px]" />
      
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Terms & Conditions"
          title="Clear boundaries, built on mutual trust."
          description="Last updated: July 2026. These terms govern your usage of the website, enquiries, and project services."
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
