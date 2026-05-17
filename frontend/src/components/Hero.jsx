import React from "react";
import { motion } from "framer-motion";
import { Zap, Phone, ArrowRight } from "lucide-react";

const HERO_IMG =
  "https://static.prod-images.emergentagent.com/jobs/2fdfbe44-8d3a-4d90-a73d-118f14494e8f/images/0e2caab6a616b4b5ca231ac9a5fd2ea3d7884ab4c9b068c547029bdbaa5b8bcb.png";

const HERO_BG =
  "https://customer-assets.emergentagent.com/job_interman-animated/artifacts/qnoovvm1_ChatGPT%20Image%20May%2017%2C%202026%2C%2002_39_52%20PM.png";

export const Hero = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-20 lg:pt-32 lg:pb-28 bg-[#06B6D4] overflow-hidden border-b-4 border-black"
      data-testid="hero-section"
    >
      {/* Manzanillo background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
        aria-hidden="true"
      />
      {/* Cyan tint overlay to keep brand color */}
      <div className="absolute inset-0 bg-[#06B6D4]/55 mix-blend-multiply" aria-hidden="true" />
      {/* Soft gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#06B6D4]/80 via-[#06B6D4]/40 to-transparent" aria-hidden="true" />
      {/* Background patterns */}
      <div className="absolute inset-0 dot-pattern opacity-15 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#FFDE00] rounded-full border-4 border-black opacity-40 blur-sm" />
      <div className="absolute bottom-10 -left-10 w-48 h-48 bg-[#EF4444] rounded-full border-4 border-black opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#FFDE00] border-4 border-black rounded-full px-4 py-1.5 shadow-[4px_4px_0px_0px_#000] wobble"
            data-testid="hero-badge"
          >
            <Zap className="w-4 h-4" strokeWidth={3} />
            <span className="font-outfit font-black uppercase text-xs">
              Internet Manzanillo · #1
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-black mt-6 leading-[0.85]"
            data-testid="hero-title"
          >
            ¿NO TIENES
            <br />
            <span className="bg-black text-[#FFDE00] px-3 inline-block -rotate-2 mt-2">
              INTERNET?
            </span>
            <br />
            <span className="text-white">¡TE CONECTAMOS!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-outfit text-lg sm:text-xl text-black mt-6 max-w-lg font-medium"
            data-testid="hero-description"
          >
            Navega a <strong>alta velocidad</strong>, sin límites de descargas y
            sin servicio medido. Llegamos hasta tu colonia, donde otros no llegan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("planes")}
              className="group bg-[#FFDE00] text-black font-bebas text-2xl px-8 py-4 border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2"
              data-testid="hero-cta-primary"
            >
              VER PLANES
              <ArrowRight className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
            <a
              href="https://wa.me/523141214165"
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white font-bebas text-2xl px-8 py-4 border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_#FFDE00] hover:shadow-[2px_2px_0px_0px_#FFDE00] hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2"
              data-testid="hero-cta-whatsapp"
            >
              <Phone className="w-5 h-5" strokeWidth={3} />
              (314) 121 4165
            </a>
          </motion.div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap gap-3" data-testid="hero-stats">
            {[
              { v: "365", l: "días al año" },
              { v: "+1K", l: "clientes felices" },
              { v: "0", l: "contratos forzosos" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="bg-white border-4 border-black rounded-xl px-4 py-2 shadow-[4px_4px_0px_0px_#000]"
              >
                <div className="font-bebas text-3xl text-black leading-none">
                  {s.v}
                </div>
                <div className="font-outfit text-xs font-bold uppercase text-slate-700">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* RIGHT - Floating WiFi art with rings */}
        <div className="relative flex items-center justify-center min-h-[400px]">
          {/* WiFi rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[0, 0.8, 1.6].map((delay, i) => (
              <div
                key={i}
                className="absolute w-64 h-64 border-4 border-black rounded-full wifi-ring"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>

          <motion.div
            animate={{ y: [-12, 12, -12], rotate: [-2, 2, -2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <div className="bg-[#FFDE00] border-4 border-black rounded-3xl p-4 shadow-[12px_12px_0px_0px_#000]">
              <img
                src={HERO_IMG}
                alt="WiFi Interman"
                className="w-72 h-72 sm:w-80 sm:h-80 object-contain"
                data-testid="hero-image"
              />
            </div>
          </motion.div>

          {/* Floating speed tag */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-8 right-0 bg-[#EF4444] text-white border-4 border-black rounded-xl px-4 py-2 shadow-[6px_6px_0px_0px_#000] -rotate-6 z-20"
          >
            <div className="font-bebas text-xl leading-none">SIN</div>
            <div className="font-bebas text-2xl leading-none">LÍMITES</div>
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-4 left-0 bg-white border-4 border-black rounded-xl px-4 py-2 shadow-[6px_6px_0px_0px_#000] rotate-6 z-20"
          >
            <div className="font-bebas text-2xl text-black leading-none">
              ⚡ WIFI 24/7
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
