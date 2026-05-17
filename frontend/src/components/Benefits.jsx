import React from "react";
import { motion } from "framer-motion";

// Image natural size: 1672 x 941
// Tower tip (origin of light)
const TOWER = { x: 1040, y: 78 };
// 6 antenna receivers detected on rooftops
const ANTENNAS = [
  { x: 506, y: 386 },
  { x: 650, y: 384 },
  { x: 880, y: 380 },
  { x: 1204, y: 396 },
  { x: 1392, y: 380 },
  { x: 1586, y: 381 },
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
          r={42}
          fill="url(#towerGlow)"
          animate={{ r: [38, 60, 38], opacity: [0.7, 1, 0.7] }}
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
            stroke="rgba(170, 225, 255, 0.22)"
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

        {/* Bright burst at each antenna */}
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

      {/* Floating SUPERANDO BARRERAS logo - smaller, gentler animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, x: -40, rotate: -8 }}
        whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
        className="absolute z-10 pointer-events-none"
        style={{
          top: "2%",
          left: "2%",
          width: "clamp(110px, 14vw, 220px)",
        }}
        data-testid="superando-barreras-logo"
      >
        <motion.div
          animate={{
            y: [0, -4, 0, -3, 0],
            rotate: [-1.2, 0.5, -1.5, 0.8, -1.2],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.img
            src="/superando_barreras.webp"
            alt="Superando Barreras"
            animate={{
              scale: [1, 1.02, 1],
              filter: [
                "drop-shadow(5px 5px 0 rgba(0,0,0,0.4)) brightness(1)",
                "drop-shadow(6px 7px 0 rgba(0,0,0,0.45)) brightness(1.05)",
                "drop-shadow(5px 5px 0 rgba(0,0,0,0.4)) brightness(1)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-auto"
          />
        </motion.div>
      </motion.div>
    </div>
  </section>
);
