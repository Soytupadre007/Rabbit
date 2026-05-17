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

      {/* Floating SUPERANDO BARRERAS logo top-left - flying animation */}
      <motion.img
        src="/superando_barreras.webp"
        alt="Superando Barreras"
        initial={{ opacity: 0, x: -40, rotate: -10 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        animate={{
          y: [0, -6, 4, -8, 2, 0],
          x: [0, 3, -2, 4, -3, 0],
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
          width: "clamp(180px, 22vw, 340px)",
        }}
        data-testid="superando-barreras-logo"
      />
    </div>
  </section>
);
