import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => (
  <motion.a
    href="https://wa.me/523141214165"
    target="_blank"
    rel="noreferrer"
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ delay: 1, type: "spring" }}
    whileHover={{ scale: 1.1, rotate: 8 }}
    whileTap={{ scale: 0.95 }}
    className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-[#22C55E] border-4 border-black rounded-2xl flex items-center justify-center shadow-[6px_6px_0px_0px_#000]"
    aria-label="WhatsApp"
    data-testid="floating-whatsapp"
  >
    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#EF4444] border-2 border-black rounded-full animate-pulse" />
    <MessageCircle className="w-7 h-7 text-white" strokeWidth={3} />
  </motion.a>
);
