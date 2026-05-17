import React from "react";
import { motion } from "framer-motion";

export const Benefits = () => (
  <section
    id="beneficios"
    className="relative bg-[#050b2e]"
    data-testid="benefits-section"
  >
    <div className="relative w-full">
      <img
        src="/benefits_bg.webp"
        alt="Superando Barreras · Beneficios Interman"
        className="block w-full h-auto"
        data-testid="benefits-image"
      />

      {/* Floating SUPERANDO BARRERAS logo top-left - flying animation */}
      <motion.img
        src="/superando_barreras.webp"
        alt="Superando Barreras"
        initial={{ opacity: 0, x: -40, rotate: -10 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        animate={{
          y: [0, -8, 5, -10, 3, 0],
          x: [0, 4, -3, 5, -4, 0],
          rotate: [-3, 2, -4, 3, -2, -3],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute z-10 pointer-events-none drop-shadow-[8px_8px_0_rgba(0,0,0,0.45)]"
        style={{
          top: "1.5%",
          left: "1.5%",
          width: "clamp(220px, 32vw, 560px)",
        }}
        data-testid="superando-barreras-logo"
      />
    </div>
  </section>
);
