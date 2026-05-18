import React from "react";
import { motion } from "framer-motion";
import { Router, Wrench, Gift } from "lucide-react";

const ROUTER_IMG =
  "https://static.prod-images.emergentagent.com/jobs/2fdfbe44-8d3a-4d90-a73d-118f14494e8f/images/748209db59cd7bea8cdae951b2c87c61ec84aa69a47c3d1e848c615d67582c3b.png";

const tiers = [
  { price: "$2,100", note: "Zona básica" },
  { price: "$2,800", note: "Zona intermedia" },
  { price: "$3,800", note: "Zona premium" },
];

export const Equipment = () => (
  <section
    className="py-24 lg:py-32 px-4 sm:px-8 relative overflow-hidden bg-[#FFDE00]"
    data-testid="equipment-section"
  >
    {/* Comic burst sunburst rays (rotating) */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "repeating-conic-gradient(from 0deg at 50% 50%, #FFDE00 0deg 12deg, #FFC700 12deg 24deg)",
        opacity: 0.65,
        animation: "burstSpin 60s linear infinite",
      }}
      aria-hidden="true"
    />
    {/* Secondary burst layer reverse */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg 30deg, rgba(0,0,0,0.07) 30deg 32deg)",
        animation: "burstSpinReverse 90s linear infinite",
      }}
      aria-hidden="true"
    />
    {/* Halftone dot pattern */}
    <div
      className="absolute inset-0 pointer-events-none opacity-25"
      style={{
        backgroundImage:
          "radial-gradient(circle, #000 2px, transparent 2.5px)",
        backgroundSize: "20px 20px",
        animation: "halftoneShift 6s linear infinite",
      }}
      aria-hidden="true"
    />
    {/* Soft center glow */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.5) 0%, transparent 55%)",
      }}
      aria-hidden="true"
    />

    {/* Floating comic stickers */}
    <motion.div
      animate={{ y: [-6, 6, -6], rotate: [-8, 8, -8] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-10 left-6 sm:left-12 z-10 bg-[#EF4444] text-white font-bebas text-2xl sm:text-3xl uppercase border-4 border-black rounded-lg px-4 py-2 shadow-[6px_6px_0_#000] -rotate-12 hidden sm:block"
      aria-hidden="true"
    >
      ¡POW!
    </motion.div>
    <motion.div
      animate={{ y: [6, -6, 6], rotate: [10, -8, 10] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-16 right-6 sm:right-12 z-10 bg-[#06B6D4] text-black font-bebas text-2xl sm:text-3xl uppercase border-4 border-black rounded-lg px-4 py-2 shadow-[6px_6px_0_#000] rotate-12 hidden sm:block"
      aria-hidden="true"
    >
      ¡ZAP!
    </motion.div>
    <motion.div
      animate={{ y: [-8, 8, -8] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-10 right-12 z-10 bg-black text-[#FFDE00] font-bebas text-xl sm:text-2xl uppercase border-4 border-black rounded-lg px-4 py-2 shadow-[6px_6px_0_#EF4444] rotate-6 hidden md:block"
      aria-hidden="true"
    >
      ¡BOOM!
    </motion.div>

    <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        className="relative order-2 lg:order-1"
      >
        <div className="bg-[#06B6D4] border-4 border-black rounded-3xl p-6 shadow-[12px_12px_0px_0px_#000]">
          <img
            src={ROUTER_IMG}
            alt="Router Interman"
            className="w-full h-auto max-w-md mx-auto"
            data-testid="equipment-image"
          />
        </div>
        <div className="absolute -top-4 -left-4 bg-[#FFDE00] border-4 border-black rounded-xl px-4 py-2 shadow-[5px_5px_0px_0px_#000] -rotate-6">
          <div className="font-bebas text-2xl leading-none">¡TUYO!</div>
        </div>
      </motion.div>

      <div className="order-1 lg:order-2">
        <div className="inline-block bg-black text-[#FFDE00] font-bebas text-xl px-4 py-1 -rotate-2 mb-4">
          EQUIPOS
        </div>
        <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-black leading-none" data-testid="equipment-title">
          LOS EQUIPOS <br />
          <span className="bg-[#FFDE00] inline-block px-3 -rotate-1 mt-2">SON TUYOS</span>
        </h2>
        <p className="mt-6 font-outfit text-lg text-slate-700 font-medium max-w-lg">
          Sin renta de equipo, sin contratos forzosos. La instalación incluye{" "}
          <strong>el resto del mes gratis</strong> ⚡️
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4" data-testid="equipment-prices">
          {tiers.map((t, i) => (
            <motion.div
              key={t.price}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }}
              className="bg-white border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0px_0px_#000] text-center"
            >
              <div className="font-bebas text-3xl text-black leading-none">
                {t.price}
              </div>
              <div className="font-outfit text-xs font-bold uppercase text-slate-600 mt-1">
                {t.note}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {[
            { icon: Router, t: "Equipo profesional, listo para WiFi en toda tu casa." },
            { icon: Wrench, t: "Instalación rápida por nuestro equipo técnico." },
            { icon: Gift, t: "Resto del mes gratis al contratar." },
          ].map((it, i) => (
            <div key={i} className="flex items-center gap-3" data-testid={`equipment-feature-${i}`}>
              <div className="w-10 h-10 bg-[#EF4444] border-4 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
                <it.icon className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <span className="font-outfit font-bold text-black">{it.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
