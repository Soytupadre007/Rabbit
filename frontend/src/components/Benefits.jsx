import React from "react";
import { motion } from "framer-motion";

// Image natural size: 1672 x 941
const TOWER = { x: 1040, y: 78 };
const ANTENNAS = [
  { x: 478, y: 432 },
  { x: 632, y: 410 },
  { x: 792, y: 430 },
  { x: 1095, y: 410 },
  { x: 1308, y: 422 },
  { x: 1528, y: 432 },
];

export const Benefits = () => (
  <section
    id="beneficios"
    className="relative flex justify-center overflow-hidden"
    style={{
      background:
        "linear-gradient(180deg,#000746 0%,#000d50 22%,#001557 45%,#00174f 65%,#020f3f 82%,#010429 100%)",
    }}
    data-testid="benefits-section"
  >
    {/* Left fill gradient - fades into image edge */}
    <div
      className="hidden md:block flex-1 max-w-[400px] self-stretch"
      style={{
        background:
          "linear-gradient(180deg,#000746 0%,#000d50 18%,#001557 42%,#00174f 62%,#020f3f 80%,#010429 100%)",
        boxShadow: "inset -20px 0 30px -10px rgba(0,7,70,0.6)",
      }}
      aria-hidden="true"
    />

    <div className="relative w-full max-w-[1600px] mx-auto">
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
            <stop offset="40%" stopColor="rgba(140,210,255,0.78)" />
            <stop offset="100%" stopColor="rgba(140,210,255,0)" />
          </radialGradient>
        </defs>

        {/* Bigger pulsing glow at tower tip */}
        <motion.circle
          cx={TOWER.x}
          cy={TOWER.y}
          r={60}
          fill="url(#towerGlow)"
          animate={{ r: [55, 90, 55], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Base rays - thicker */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`base-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(170, 225, 255, 0.28)"
            strokeWidth={4}
          />
        ))}

        {/* Big bright traveling pulses */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`flow-big-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(220, 245, 255, 1)"
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray="30 75"
            style={{
              animation: `lightFlow ${1.6 + i * 0.12}s linear infinite`,
              animationDelay: `${i * 0.15}s`,
              filter: "drop-shadow(0 0 14px rgba(180,230,255,1))",
            }}
          />
        ))}

        {/* Smaller faster sparks */}
        {ANTENNAS.map((a, i) => (
          <line
            key={`flow-small-${i}`}
            x1={TOWER.x}
            y1={TOWER.y}
            x2={a.x}
            y2={a.y}
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray="10 38"
            style={{
              animation: `lightFlow ${0.9 + i * 0.07}s linear infinite`,
              animationDelay: `${i * 0.1 + 0.3}s`,
              filter: "drop-shadow(0 0 7px rgba(255,255,255,1))",
            }}
          />
        ))}

        {/* Bigger antenna burst */}
        {ANTENNAS.map((a, i) => (
          <motion.circle
            key={`burst-${i}`}
            cx={a.x}
            cy={a.y}
            r={10}
            fill="rgba(220, 245, 255, 0.95)"
            animate={{ r: [8, 18, 8], opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 1.6 + i * 0.12,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
            style={{ filter: "drop-shadow(0 0 16px rgba(170,225,255,1))" }}
          />
        ))}
      </svg>

      {/* Floating SUPERANDO BARRERAS logo - bigger */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, x: -60, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, type: "spring", bounce: 0.35 }}
        className="absolute z-10 pointer-events-none"
        style={{
          top: "2%",
          left: "2%",
          width: "clamp(220px, 30vw, 520px)",
        }}
        data-testid="superando-barreras-logo"
      >
        <motion.div
          animate={{
            y: [0, -10, -3, -12, 0],
            x: [0, 3, -2, 4, 0],
            rotate: [-2, 1, -2.5, 1.5, -2],
          }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.img
            src="/superando_barreras.webp"
            alt="Superando Barreras"
            animate={{
              scale: [1, 1.04, 1],
              filter: [
                "drop-shadow(8px 8px 0 rgba(0,0,0,0.45)) brightness(1)",
                "drop-shadow(10px 12px 0 rgba(0,0,0,0.5)) brightness(1.08)",
                "drop-shadow(8px 8px 0 rgba(0,0,0,0.45)) brightness(1)",
              ],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-auto"
          />
        </motion.div>
      </motion.div>
    </div>

    {/* Right fill gradient - matches image dark tones */}
    <div
      className="hidden md:block flex-1 max-w-[400px] self-stretch"
      style={{
        background:
          "linear-gradient(180deg,#0a1b66 0%,#001e6d 18%,#001557 38%,#001a4a 60%,#020f3f 80%,#020626 100%)",
        boxShadow: "inset 20px 0 30px -10px rgba(0,7,70,0.6)",
      }}
      aria-hidden="true"
    />
  </section>
);
