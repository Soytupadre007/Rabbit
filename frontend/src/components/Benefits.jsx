import React from "react";
import { motion } from "framer-motion";

// Image natural size: 1672 x 941
// Tower-top burst location (origin of all rays)
const TOWER = { x: 985, y: 155 };
// Antenna receivers (white dots on rooftops)
const ANTENNAS = [
  { x: 540, y: 510 },
  { x: 685, y: 525 },
  { x: 805, y: 530 },
  { x: 1050, y: 525 },
  { x: 1280, y: 525 },
  { x: 1465, y: 520 },
];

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
            <stop offset="40%" stopColor="rgba(140,210,255,0.7)" />
            <stop offset="100%" stopColor="rgba(140,210,255,0)" />
          </radialGradient>
        </defs>

        {/* Pulsing glow at tower origin */}
        <motion.circle
          cx={TOWER.x}
          cy={TOWER.y}
          r={55}
          fill="url(#towerGlow)"
          animate={{ r: [50, 75, 50], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Static thin ray base (faint) */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`base-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(170, 225, 255, 0.18)"
            strokeWidth={2}
          />
        ))}

        {/* Animated traveling light pulses on each ray */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`flow-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(190, 235, 255, 0.95)"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray="14 46"
            style={{
              animation: `lightFlow ${1.4 + i * 0.15}s linear infinite`,
              animationDelay: `${i * 0.18}s`,
              filter: "drop-shadow(0 0 6px rgba(170,225,255,0.95))",
            }}
          />
        ))}

        {/* Bright burst dot at each antenna - pulses when light arrives */}
        {ANTENNAS.map((a, i) => (
          <motion.circle
            key={`burst-${i}`}
            cx={a.x}
            cy={a.y}
            r={6}
            fill="rgba(220, 245, 255, 0.95)"
            animate={{ r: [4, 10, 4], opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 1.4 + i * 0.15,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
            style={{ filter: "drop-shadow(0 0 8px rgba(170,225,255,1))" }}
          />
        ))}
      </svg>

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
