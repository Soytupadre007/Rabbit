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
        src="/benefits_bg.webp?v=2"
        alt="Superando Barreras · Beneficios Interman"
        className="block w-full h-auto"
        style={{ imageRendering: "auto" }}
        data-testid="benefits-image"
      />

      {/* Floating SUPERANDO BARRERAS logo - multi-layered animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, x: -80, rotate: -20 }}
        whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        className="absolute z-10 pointer-events-none"
        style={{
          top: "1.5%",
          left: "1.5%",
          width: "clamp(220px, 32vw, 560px)",
        }}
        data-testid="superando-barreras-logo"
      >
        {/* Outer layer: gentle flying loop (figure-8 motion) */}
        <motion.div
          animate={{
            y: [0, -14, -6, -18, 0],
            x: [0, 6, -4, 8, 0],
            rotate: [-4, 2, -5, 3, -4],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Inner layer: rapid micro-vibration like cape fluttering */}
          <motion.div
            animate={{
              rotate: [-1.5, 1.5, -1.2, 1.8, -1.5],
              y: [0, -1.5, 1, -2, 0],
            }}
            transition={{
              duration: 0.45,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Pulse scale layer */}
            <motion.img
              src="/superando_barreras.webp"
              alt="Superando Barreras"
              animate={{
                scale: [1, 1.04, 1, 1.06, 1],
                filter: [
                  "drop-shadow(8px 8px 0 rgba(0,0,0,0.45)) brightness(1)",
                  "drop-shadow(10px 12px 0 rgba(0,0,0,0.5)) brightness(1.1)",
                  "drop-shadow(8px 8px 0 rgba(0,0,0,0.45)) brightness(1)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-auto"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);
