import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { waLink } from "@/lib/destinations";

export function WhatsAppFloat() {
  const href = waLink();
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
      aria-label="Inquire on WhatsApp"
    >
      <span className="hidden sm:inline-block rounded-full bg-foreground/90 px-4 py-2 text-sm font-medium text-background opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        Inquire Now
      </span>
      <span
        className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-deep transition-transform duration-300 group-hover:scale-110"
        style={{ background: "var(--whatsapp)", animation: "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite" }}
      >
        <MessageCircle className="h-7 w-7" strokeWidth={2.2} />
      </span>
    </motion.a>
  );
}
