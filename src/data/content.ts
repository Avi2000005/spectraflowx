import {
  Globe, Layers, Boxes, Users, Building2, Bot, MessageSquareCode,
  Smartphone, Palette, Plug, Cloud, Gauge, ShieldCheck, Wrench, Compass,
  Search, BarChart3, Target, Cpu, FlaskConical, Rocket, LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  benefit: string;
  details: string[];
};

export const services: Service[] = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Fast, elegant marketing sites engineered to convert and rank.",
    benefit: "More qualified leads",
    details: [
      "Custom Figma UI/UX designs",
      "Vite & Next.js single-file compilation",
      "Mobile-first, responsive layouts",
      "SEO schema metadata integrations",
      "Cloudflare CDN edge node deployments",
      "Contact forms & webhook triggers",
    ],
  },
  {
    icon: Layers,
    title: "Full-Stack Web Applications",
    description: "Robust apps with clean architecture from database to interface.",
    benefit: "Operations that scale",
    details: [
      "Database architecture design (SQL/NoSQL)",
      "Secure RESTful & GraphQL API creation",
      "Interactive custom admin dashboards",
      "Role-Based Access Control (RBAC)",
      "Real-time data sockets & notifications",
      "Comprehensive unit & integration testing",
    ],
  },
  {
    icon: Boxes,
    title: "SaaS Development",
    description: "Multi-tenant products with billing, auth, and analytics baked in.",
    benefit: "Recurring revenue",
    details: [
      "Multi-tenant database isolation models",
      "Stripe payment & subscription plans setup",
      "Secure user auth (SSO & MFA integrations)",
      "Custom usage telemetry analytics",
      "Automated welcome & onboarding sequences",
      "High-availability server infrastructure",
    ],
  },
  {
    icon: Users,
    title: "CRM Development",
    description: "Custom pipelines that capture, nurture, and close every lead.",
    benefit: "Higher close rates",
    details: [
      "Interactive visual deals pipelines",
      "Automated lead scoring algorithms",
      "Email & WhatsApp communication triggers",
      "Team performance tracking charts",
      "API connections to sales platforms",
    ],
  },
  {
    icon: Building2,
    title: "ERP Development",
    description: "Unified systems connecting operations, finance, and inventory.",
    benefit: "One source of truth",
    details: [
      "Real-time inventory ledger checks",
      "Custom bookkeeping & billing modules",
      "HR payroll & attendance integrations",
      "Supply chain tracking telemetry",
      "Automated PDF report generators",
    ],
  },
  {
    icon: Bot,
    title: "AI Automation",
    description: "Autonomous workflows that remove repetitive manual work.",
    benefit: "Hours saved weekly",
    details: [
      "Make / n8n workflow integration grids",
      "Voice-to-text automated transcription",
      "OCR invoice & receipt scanner triggers",
      "Automated email response drafting",
      "Daily automated database cleanup cron",
    ],
  },
  {
    icon: MessageSquareCode,
    title: "AI Chatbots & Agents",
    description: "Intelligent assistants that support and sell around the clock.",
    benefit: "24/7 responsiveness",
    details: [
      "Vector search setup (Pinecone & Weaviate)",
      "Custom-trained Gemini & OpenAI LLM models",
      "Sleek inline web chat user interfaces",
      "Automated chatbot booking capabilities",
      "Slack, Discord, and WhatsApp integrations",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native-quality iOS & Android experiences your users love.",
    benefit: "Always-on presence",
    details: [
      "React Native or Flutter mobile builds",
      "Native GPS, camera, and biometric access",
      "Push notification scheduler integrations",
      "Secure offline database states cache",
      "App Store & Google Play launch checklists",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Research-led interfaces that feel intuitive and premium.",
    benefit: "Effortless adoption",
    details: [
      "Figma interactive wireframes",
      "User-tested flow charts & layout grids",
      "Comprehensive digital typography setups",
      "WCAG accessibility visual checks",
      "Complete exportable SVGs asset kits",
    ],
  },
  {
    icon: Plug,
    title: "API Integrations",
    description: "Seamless connections between the tools your business runs on.",
    benefit: "No more silos",
    details: [
      "OAuth2 secure authentication protocols",
      "Custom JSON data translation maps",
      "High-speed webhook payload receivers",
      "Automatic retry mechanisms for failures",
      "API request rate-limit counters",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Resilient infrastructure with automated, zero-downtime delivery.",
    benefit: "Reliable at scale",
    details: [
      "Docker container configurations",
      "AWS & Cloudflare cloud server setups",
      "CI/CD automated compile build cycles",
      "Automated snapshot backups",
      "Auto-scaling group thresholds setup",
    ],
  },
  {
    icon: Gauge,
    title: "SEO & Performance",
    description: "Sub-second load times and search visibility that compounds.",
    benefit: "Organic growth",
    details: [
      "99%+ Lighthouse page load benchmarks",
      "JSON-LD structured schema maps",
      "Robots and sitemaps search engine updates",
      "Vite chunk loading optimizations",
      "Modern WebP image compression setups",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Website Security",
    description: "Hardened, monitored systems that protect your reputation.",
    benefit: "Peace of mind",
    details: [
      "SSL/TLS certificate configurations",
      "Cloudflare WAF firewall custom rules",
      "SQL injection database protections",
      "Cross-site scripting (XSS) blockers",
      "Dependencies package security audits",
    ],
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description: "Proactive care that keeps everything fast and current.",
    benefit: "Always up to date",
    details: [
      "Weekly library update diagnostics",
      "Rapid bug resolution guarantees",
      "Content revisions & asset swaps",
      "24/7 server responsiveness monitors",
      "Database table indexing optimization",
    ],
  },
  {
    icon: Compass,
    title: "Digital Transformation",
    description: "Strategic consulting to modernize how your business operates.",
    benefit: "A clear roadmap",
    details: [
      "Legacy codebase audit reports",
      "Workflow automation scoping charts",
      "Modern cloud roadmap diagrams",
      "Technical risk assessment maps",
      "Senior engineer training sessions",
    ],
  },
];

export type CaseStudy = {
  client: string;
  category: string;
  challenge: string;
  solution: string;
  stack: string[];
  impact: { value: string; label: string }[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    client: "Shivcore Tech",
    category: "Industrial IT Solutions",
    challenge: "An enterprise IT solutions provider (shivcoretech.com) required a premium, high-speed corporate web presence to showcase industrial automation and IT services.",
    solution: "We built a modern, responsive web presence with optimized asset loading, dynamic service showcases, and interactive enquiry pathways.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Cloudflare"],
    impact: [
      { value: "Live", label: "Production status" },
      { value: "100%", label: "SEO performance" },
      { value: "0.4s", label: "Load speed" },
    ],
    accent: "from-cyan to-violet",
  },
  {
    client: "Suyog Classes",
    category: "Coaching Classes",
    challenge: "Managing student registrations, class schedules, and course delivery was entirely manual, creating administrative bottlenecks.",
    solution: "We engineered an interactive marketing website integrated with an intuitive student scheduling dashboard and backend database.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase"],
    impact: [
      { value: "+55%", label: "Student enquiries" },
      { value: "−40 hrs", label: "Admin overhead/mo" },
      { value: "0.4s", label: "Load speed" },
    ],
    accent: "from-electric to-cyan",
  },
  {
    client: "Sneh Sarees",
    category: "E-commerce & Retail (Ongoing)",
    challenge: "The designer saree brand needed a fast international storefront to support global retail buyers without slow page loads.",
    solution: "A blazing-fast headless e-commerce store featuring product catalogs, an optimized shopping cart, and Stripe payment pathways.",
    stack: ["Next.js", "React", "PostgreSQL", "Stripe", "AWS"],
    impact: [
      { value: "Active", label: "Status (Ongoing)" },
      { value: "99+", label: "Lighthouse score" },
      { value: "0.4s", label: "Load speed" },
    ],
    accent: "from-violet to-electric",
  },
];

export type ProcessStep = {
  title: string;
  icon: LucideIcon;
  desc: string;
};

export const processSteps: ProcessStep[] = [
  { title: "Discovery", icon: Search, desc: "We immerse ourselves in your business, goals, and users." },
  { title: "Research", icon: BarChart3, desc: "Market, competitor, and technical analysis that shapes strategy." },
  { title: "Strategy", icon: Target, desc: "A clear roadmap aligning technology with measurable outcomes." },
  { title: "UI/UX Design", icon: Palette, desc: "Prototypes and pixel-perfect interfaces validated with users." },
  { title: "Development", icon: Cpu, desc: "Clean, tested, scalable code built by senior engineers." },
  { title: "Testing", icon: FlaskConical, desc: "Rigorous QA across devices, performance, and security." },
  { title: "Launch", icon: Rocket, desc: "A smooth, monitored go-live with zero surprises." },
  { title: "Support", icon: LifeBuoy, desc: "Ongoing optimization, updates, and dedicated partnership." },
];

export const techStack = [
  { name: "React", color: "#61dafb" },
  { name: "Next.js", color: "#ffffff" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "Tailwind CSS", color: "#38bdf8" },
  { name: "Node.js", color: "#5fa04e" },
  { name: "Python", color: "#ffd43b" },
  { name: "MongoDB", color: "#47a248" },
  { name: "PostgreSQL", color: "#4169e1" },
  { name: "Supabase", color: "#3ecf8e" },
  { name: "Docker", color: "#2496ed" },
  { name: "AWS", color: "#ff9900" },
  { name: "Cloudflare", color: "#f38020" },
  { name: "OpenAI", color: "#10a37f" },
  { name: "Google Gemini", color: "#8ab4f8" },
  { name: "Claude", color: "#d97757" },
  { name: "n8n", color: "#ea4b71" },
  { name: "LangChain", color: "#1c3d5a" },
  { name: "LlamaIndex", color: "#ff6b6b" },
  { name: "Pinecone", color: "#00cfb4" },
  { name: "Weaviate", color: "#2cc185" },
  { name: "FastAPI", color: "#009688" },
  { name: "PyTorch", color: "#ee4c2c" },
  { name: "Flowise", color: "#4f46e5" },
  { name: "Qdrant", color: "#d946ef" },
  { name: "Vercel", color: "#ffffff" },
  { name: "Hugging Face", color: "#ffbe0b" },
];

export const whyChoose = [
  { icon: Building2, title: "Enterprise-grade Architecture", desc: "Systems designed to withstand real-world scale and complexity." },
  { icon: Bot, title: "AI-First Solutions", desc: "Intelligence built into the core, not bolted on as an afterthought." },
  { icon: Boxes, title: "Scalable Systems", desc: "Foundations that grow effortlessly as your ambitions expand." },
  { icon: Gauge, title: "Fast Performance", desc: "Sub-second experiences that keep users engaged and ranking high." },
  { icon: Palette, title: "Modern UI/UX", desc: "Interfaces that feel intuitive, premium, and unmistakably yours." },
  { icon: ShieldCheck, title: "Secure Development", desc: "Security woven through every layer of the build process." },
  { icon: Globe, title: "SEO Optimized", desc: "Discoverable by design, engineered to compound organic growth." },
  { icon: Cloud, title: "Cloud Ready", desc: "Resilient, portable infrastructure ready for anything." },
  { icon: Users, title: "Dedicated Support", desc: "A true partner invested in your long-term success." },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "SpectraFlow X built a highly interactive website and student booking portal for our coaching classes. Admin workload has dropped significantly, and our students love the ease of navigation.",
    name: "Suyog Classes",
    role: "",
    company: "",
    initials: "SC",
  },
  {
    quote:
      "We are currently collaborating with SpectraFlow X on our new headless e-commerce store. Even though it's a work-in-progress, their speed, responsiveness, and senior-only engineering team have exceeded our expectations.",
    name: "Sneh Sarees",
    role: "",
    company: "",
    initials: "SS",
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most marketing sites launch in 3–5 weeks, while full applications and platforms typically run 8–16 weeks depending on scope. After our discovery phase we give you a precise, milestone-based timeline you can plan around.",
  },
  {
    q: "How do you approach custom development?",
    a: "Every engagement starts with understanding your business problem, not the technology. We design the architecture around your goals, build in clean, tested increments, and keep you in the loop with regular demos so there are never any surprises.",
  },
  {
    q: "Can you integrate AI into our existing systems?",
    a: "Absolutely. We build AI chatbots, autonomous agents, and automation that plug into the tools you already use — from CRMs and helpdesks to your own databases — using models like OpenAI, Gemini, and Claude where they add real value.",
  },
  {
    q: "Will my platform integrate with other tools?",
    a: "Yes. We specialize in API integrations that connect payments, communication, analytics, and internal systems so your data flows seamlessly instead of living in silos.",
  },
  {
    q: "Do you handle maintenance after launch?",
    a: "We do. Our support plans include proactive monitoring, performance tuning, security updates, and feature enhancements so your product stays fast, secure, and current long after go-live.",
  },
  {
    q: "Where will my project be hosted?",
    a: "We deploy on world-class cloud infrastructure such as AWS and Cloudflare, configured for speed, resilience, and zero-downtime updates. You retain full ownership of your code and hosting accounts.",
  },
  {
    q: "What kind of support can we expect?",
    a: "Dedicated, human support. You'll have a direct line to the people who built your product, with clear response times and a genuine partnership focused on your long-term growth.",
  },
];
