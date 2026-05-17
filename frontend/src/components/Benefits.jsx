import React from "react";
import { motion } from "framer-motion";

export const Benefits = () => (
  <section
    id="beneficios"
    className="relative bg-[#050b2e]"
    data-testid="benefits-section"
  >
    <div className="relative w-full max-w-[1600px] mx-auto">
      <img
        src="/benefits_bg.webp"
        alt="Superando Barreras · Beneficios Interman"
        className="block w-full h-auto"
        data-testid="benefits-image"
      />

      {/* Floating SUPERANDO BARRERAS logo top-right */}
      <motion.img
        src="/superando_barreras.webp"
        alt="Superando Barreras"
        initial={{ opacity: 0, y: -20, rotate: -8 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute z-10 pointer-events-none drop-shadow-[6px_6px_0_rgba(0,0,0,0.4)]"
        style={{
          top: "3%",
          right: "2%",
          width: "clamp(140px, 18vw, 280px)",
        }}
        data-testid="superando-barreras-logo"
      />
    </div>
  </section>
);
