import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
};

const SUGGESTIONS = [
  "What services do you offer?",
  "Where is your office located?",
  "What are your contact numbers?",
  "What is your development process?",
  "How can I start a project?",
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi there! 👋 I am the SpectraFlow X AI Assistant. I can help answer questions about our services, location, contact info, and development process. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat when new message arrives
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("greet")) {
      return "Hello! How can I assist you with your project today? Feel free to ask about our services, address, phone numbers, or process.";
    }

    if (q.includes("service") || q.includes("offer") || q.includes("capabilities") || q.includes("build") || q.includes("develop")) {
      return "We design and build premium technology solutions including:\n\n" +
        "• Website Development\n" +
        "• Full-Stack Web Applications\n" +
        "• SaaS Development\n" +
        "• CRM & ERP Systems\n" +
        "• AI Automation & Agents\n" +
        "• Mobile Apps (iOS & Android)\n" +
        "• Cloud, DevOps & SEO optimization\n\n" +
        "Which of these can we help you create?";
    }

    if (q.includes("location") || q.includes("address") || q.includes("located") || q.includes("office") || q.includes("where")) {
      return "Our office is located at:\n*N-4 CIDCO, Jai Bhavani Nagar, Chh. Sambhajinagar - 431001*. We operate remote-first and serve clients worldwide!";
    }

    if (q.includes("phone") || q.includes("mobile") || q.includes("number") || q.includes("call") || q.includes("contact")) {
      return "You can reach us directly at the following numbers:\n" +
        "• *+91 7058061264* (WhatsApp & Voice)\n" +
        "• *+91 8857884440* (Voice)\n" +
        "• *+91 9422358737* (Voice)\n\n" +
        "Feel free to call us during business hours or message us on WhatsApp anytime!";
    }

    if (q.includes("whatsapp")) {
      return "Our official WhatsApp number is *+91 7058061264*. You can start a chat directly by clicking the WhatsApp button in our Contact section!";
    }

    if (q.includes("process") || q.includes("step") || q.includes("stage") || q.includes("method") || q.includes("how you work")) {
      return "We use a proven 8-step process to ensure project success:\n\n" +
        "1. *Discovery* - Immersion in your goals\n" +
        "2. *Research* - Market & competitor analysis\n" +
        "3. *Strategy* - Outcome alignment & roadmapping\n" +
        "4. *UI/UX Design* - User-validated design prototypes\n" +
        "5. *Development* - Senior-only clean & scalable coding\n" +
        "6. *Testing* - Rigorous multi-device QA & security checks\n" +
        "7. *Launch* - Monitored production go-live\n" +
        "8. *Support* - Dedicated partnership & continuous updates";
    }

    if (q.includes("start") || q.includes("project") || q.includes("enquiry") || q.includes("hire") || q.includes("cost") || q.includes("price") || q.includes("quote")) {
      return "Getting started is simple!\n\n" +
        "1. Go to our *Contact* page.\n" +
        "2. Fill out the quick form detailing your name, service required, and project details.\n" +
        "3. Upon submitting, it will directly open WhatsApp to send the inquiry details to us at *+91 7058061264*.\n\n" +
        "We'll review your project and get back to you within 24 hours!";
    }

    if (q.includes("work") || q.includes("portfolio") || q.includes("case study") || q.includes("example") || q.includes("clients")) {
      return "We have designed and deployed premium platforms including:\n\n" +
        "• *shivcoretech.com* (an industrial IT solutions and corporate services platform)\n" +
        "• *Suyog Classes* (a coaching institute website with student dashboards and scheduling)\n" +
        "• *Sneh Sarees* (an ongoing next-generation headless e-commerce catalog store)\n\n" +
        "Visit our *Work* page to see more details about these projects!";
    }

    if (q.includes("faq") || q.includes("timeline") || q.includes("time") || q.includes("duration")) {
      return "Most marketing sites launch in 3–5 weeks, while full SaaS applications and platforms take 8–16 weeks depending on scope. For more answers, check our *FAQ* page!";
    }

    return "That's a great question! I'm trained on general info, but for specific queries or a tailored project quote, please feel free to fill out the form on our *Contact* page or reach out directly via call or WhatsApp at *+91 7058061264*.";
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response typing effect
    setTimeout(() => {
      const botReplyText = getBotResponse(text);
      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        text: botReplyText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 850 + Math.random() * 500);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-[60]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open AI Assistant"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-electric to-cyan text-white shadow-[0_8px_32px_rgba(47,107,255,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none"
        >
          {/* Pulse background effect */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-electric to-cyan blur-md opacity-40 group-hover:opacity-75 transition-opacity" />
          
          <span className="relative z-10">
            {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
          </span>
        </button>
      </div>

      {/* Chat Drawer/Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed bottom-[160px] right-6 z-[60] flex h-[500px] w-[370px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
          >
            {/* Background grid design inside chat */}
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/10 bg-panel/60 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-cyan">
                  <Bot size={16} className="text-white" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">AI Assistant</div>
                  <div className="flex items-center gap-1.5 text-[10px] text-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online & Ready
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex w-full items-start gap-2.5",
                    m.sender === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-[10px] font-semibold",
                      m.sender === "user"
                        ? "border-cyan/20 bg-cyan/10 text-cyan"
                        : "border-white/10 bg-white/5 text-white/60"
                    )}
                  >
                    {m.sender === "user" ? <User size={12} /> : <Bot size={12} />}
                  </span>
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed max-w-[78%] whitespace-pre-line break-words",
                      m.sender === "user"
                        ? "bg-cyan/15 border border-cyan/20 text-white rounded-tr-none"
                        : "bg-white/[0.03] border border-white/10 text-white/85 rounded-tl-none"
                    )}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex w-full items-start gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/60">
                    <Bot size={12} />
                  </span>
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={scrollRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="bg-panel/40 px-3 py-2.5 border-t border-white/5 flex gap-1.5 overflow-x-auto select-none no-scrollbar shrink-0">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSendMessage(s)}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-[11px] text-white/60 hover:border-cyan/30 hover:bg-cyan/[0.03] hover:text-cyan transition-colors shrink-0 outline-none"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="border-t border-white/10 bg-panel/60 p-3 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about location, contact, services..."
                className="flex-1 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-white placeholder:text-white/30 outline-none focus:border-cyan/50 focus:bg-white/[0.05] transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan text-ink disabled:bg-white/10 disabled:text-white/35 active:scale-95 transition-transform outline-none"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
