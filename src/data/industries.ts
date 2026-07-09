import {
  UtensilsCrossed,
  Activity,
  Hotel,
  Building2,
  ShoppingBag,
  GraduationCap,
  Dumbbell,
  Rocket,
  Factory,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  id: string;
  name: string;
  icon: LucideIcon;
  overview: string;
  problems: string[];
  solutions: string[];
  impact: string[];
};

export const industries: Industry[] = [
  {
    id: "restaurants",
    name: "Restaurants & Cafés",
    icon: UtensilsCrossed,
    overview:
      "Modern dining is a digital experience long before the first bite. We help hospitality brands turn browsers into repeat guests with seamless ordering and loyalty.",
    problems: ["Manual order handling", "No online presence", "Slow response time", "Low repeat customers"],
    solutions: ["Premium Website", "Booking System", "Online Payments", "WhatsApp Automation", "Mobile App"],
    impact: ["Increased Leads", "Better Customer Experience", "Higher Revenue", "Time Saved"],
  },
  {
    id: "hospitals",
    name: "Hospitals & Clinics",
    icon: Activity,
    overview:
      "Care should feel effortless for patients and staff alike. We build compliant, secure systems that reduce admin overhead and improve patient outcomes.",
    problems: ["Manual operations", "Poor patient management", "Inefficient workflows", "Outdated systems"],
    solutions: ["Booking System", "CRM", "Patient Portal", "AI Chatbot", "Admin Dashboard"],
    impact: ["Faster Operations", "Better Customer Experience", "Improved Productivity", "Time Saved"],
  },
  {
    id: "hotels",
    name: "Hotels & Resorts",
    icon: Hotel,
    overview:
      "From first search to check-out, we craft luxurious digital journeys that lift direct bookings and reduce dependence on third-party platforms.",
    problems: ["High commission on bookings", "No direct booking channel", "Poor customer management", "Low conversions"],
    solutions: ["Premium Website", "Booking System", "Online Payments", "CRM", "Customer Portal"],
    impact: ["Increased Leads", "Higher Revenue", "Better Customer Experience"],
  },
  {
    id: "realestate",
    name: "Real Estate",
    icon: Building2,
    overview:
      "Property decisions are emotional and data-driven. We build immersive listing experiences and CRM pipelines that convert enquiries into closings.",
    problems: ["Slow response time", "Poor lead management", "No analytics", "Low conversions"],
    solutions: ["Premium Website", "CRM", "AI Agent", "WhatsApp Automation", "Analytics Dashboard"],
    impact: ["Increased Leads", "Faster Operations", "Higher Revenue"],
  },
  {
    id: "ecommerce",
    name: "E-commerce & Retail",
    icon: ShoppingBag,
    overview:
      "Every millisecond and every click matters. We engineer fast, conversion-optimized storefronts backed by intelligent inventory and analytics.",
    problems: ["Low conversions", "Inefficient workflows", "No analytics", "Outdated systems"],
    solutions: ["Premium Website", "Online Payments", "Inventory Management", "Analytics Dashboard", "AI Chatbot"],
    impact: ["Higher Revenue", "Better Customer Experience", "Improved Productivity"],
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCap,
    overview:
      "Learning platforms should engage, not frustrate. We design intuitive portals and automation that free educators to focus on teaching.",
    problems: ["Manual operations", "Inefficient workflows", "Poor customer management", "No analytics"],
    solutions: ["Premium Website", "Customer Portal", "CRM", "AI Chatbot", "Analytics Dashboard"],
    impact: ["Improved Productivity", "Better Customer Experience", "Time Saved"],
  },
  {
    id: "fitness",
    name: "Gyms & Fitness",
    icon: Dumbbell,
    overview:
      "Membership growth lives in the details. We build booking, retention, and engagement tools that keep members motivated and paying.",
    problems: ["Manual operations", "Low retention", "Slow response time", "No online presence"],
    solutions: ["Booking System", "Mobile App", "CRM", "WhatsApp Automation", "Online Payments"],
    impact: ["Increased Leads", "Higher Revenue", "Better Customer Experience"],
  },
  {
    id: "startups",
    name: "Startups & SaaS",
    icon: Rocket,
    overview:
      "Speed to market is your advantage. We ship production-grade MVPs and scalable SaaS platforms that raise rounds and win users.",
    problems: ["Slow time to market", "Inefficient workflows", "No analytics", "Scaling bottlenecks"],
    solutions: ["Full-Stack Web App", "SaaS Development", "Admin Dashboard", "API Integrations", "Analytics Dashboard"],
    impact: ["Faster Operations", "Higher Revenue", "Improved Productivity"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Logistics",
    icon: Factory,
    overview:
      "Complex operations demand clarity. We connect your supply chain with ERP, automation, and real-time dashboards that eliminate guesswork.",
    problems: ["Manual operations", "Inefficient workflows", "Outdated systems", "No analytics"],
    solutions: ["ERP", "Inventory Management", "Admin Dashboard", "API Integrations", "Analytics Dashboard"],
    impact: ["Faster Operations", "Improved Productivity", "Time Saved"],
  },
  {
    id: "corporate",
    name: "Corporate & Professional Services",
    icon: Briefcase,
    overview:
      "Your digital presence is your credibility. We deliver enterprise-grade platforms and automation that reflect the calibre of your firm.",
    problems: ["Outdated systems", "Poor customer management", "Inefficient workflows", "Low conversions"],
    solutions: ["Premium Website", "CRM", "Customer Portal", "AI Agent", "API Integrations"],
    impact: ["Increased Leads", "Better Customer Experience", "Improved Productivity"],
  },
];
