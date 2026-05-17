import React from "react";
import { motion } from "framer-motion";

// Image natural size: 1672 x 941
// Tower tip (origin of light)
const TOWER = { x: 1040, y: 80 };
// Antenna receivers (white boxes on rooftops)
const ANTENNAS = [
  { x: 462, y: 446 },
  { x: 662, y: 422 },
  { x: 802, y: 443 },
  { x: 1085, y: 440 },
  { x: 1346, y: 425 },
  { x: 1538, y: 454 },
];

export const Benefits = () => (
  <section
    id="beneficios"
    className="relative bg-[#050b2e] flex justify-center"
    data-testid="benefits-section"
  >
    <div className="relative w-full max-w-[1500px]">
      <img
        src="/benefits_bg.webp?v=2"
        alt="Superando Barreras · Beneficios Interman"
        className="block w-full h-auto"
        data-testid="benefits-image"
      />

      {/* Animated light rays overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1672 941"
        preserveAspectRatio="none"
        aria-hidden="true"
        data-testid="light-rays-svg"
      >
        <defs>
          <radialGradient id="towerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(220,245,255,1)" />
            <stop offset="40%" stopColor="rgba(140,210,255,0.75)" />
            <stop offset="100%" stopColor="rgba(140,210,255,0)" />
          </radialGradient>
        </defs>

        {/* Pulsing glow at tower tip */}
        <motion.circle
          cx={TOWER.x}
          cy={TOWER.y}
          r={45}
          fill="url(#towerGlow)"
          animate={{ r: [40, 65, 40], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Faint base rays */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`base-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(170, 225, 255, 0.2)"
            strokeWidth={2.5}
          />
        ))}

        {/* Animated traveling light pulses */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`flow-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(200, 240, 255, 0.95)"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="16 50"
            style={{
              animation: `lightFlow ${1.4 + i * 0.15}s linear infinite`,
              animationDelay: `${i * 0.18}s`,
              filter: "drop-shadow(0 0 8px rgba(170,225,255,1))",
            }}
          />
        ))}

        {/* Bright burst at each antenna receiver */}
        {ANTENNAS.map((a, i) => (
          <motion.circle
            key={`burst-${i}`}
            cx={a.x}
            cy={a.y}
            r={6}
            fill="rgba(220, 245, 255, 0.95)"
            animate={{ r: [4, 11, 4], opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 1.4 + i * 0.15,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
            style={{ filter: "drop-shadow(0 0 10px rgba(170,225,255,1))" }}
          />
        ))}
      </svg>

      {/* Floating SUPERANDO BARRERAS logo */}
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
        <motion.div
          animate={{
            y: [0, -14, -6, -18, 0],
            x: [0, 6, -4, 8, 0],
            rotate: [-4, 2, -5, 3, -4],
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            animate={{
              rotate: [-1.5, 1.5, -1.2, 1.8, -1.5],
              y: [0, -1.5, 1, -2, 0],
            }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
          >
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
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-auto"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);
