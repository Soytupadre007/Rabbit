import React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

const ZONES = [
  "Centro Manzanillo",
  "Las Brisas",
  "Salagua",
  "Santiago",
  "Valle de las Garzas",
  "Tapeixtles",
  "El Naranjo",
  "Jalipa",
  "Campos",
  "Cuyutlán",
];

const MANZANILLO_IMG =
  "https://static.prod-images.emergentagent.com/jobs/2fdfbe44-8d3a-4d90-a73d-118f14494e8f/images/759363f0e8c065759915f47960180db93df679a4232c9145f407b7c176c0f89b.png";

export const Coverage = () => (
  <section
    id="cobertura"
    className="py-24 lg:py-32 px-4 sm:px-8 bg-[#EF4444] border-y-4 border-black relative overflow-hidden"
    data-testid="coverage-section"
  >
    <div className="absolute inset-0 dot-pattern opacity-10" />
    <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-block bg-[#FFDE00] text-black font-bebas text-xl px-4 py-1 -rotate-2 mb-4 border-4 border-black"
        >
          ZONAS DE COBERTURA
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          data-testid="coverage-title"
        >
          MANZANILLO <span className="text-black">CONECTADO</span>
        </motion.h2>
        <p className="mt-6 font-outfit text-lg text-white/95 font-medium max-w-lg">
          Llegamos a las colonias donde otros no llegan. Si tu zona no aparece,
          contáctanos y revisamos la cobertura.
        </p>

        <div className="mt-8 flex flex-wrap gap-3" data-testid="coverage-zones-list">
          {ZONES.map((z, i) => (
            <motion.div
              key={z}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ rotate: i % 2 === 0 ? -3 : 3, scale: 1.05 }}
              className="bg-white border-4 border-black rounded-full px-4 py-2 shadow-[4px_4px_0px_0px_#000] flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#EF4444]" strokeWidth={3} />
              <span className="font-outfit font-bold uppercase text-sm">{z}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 text-white">
          <Navigation className="w-6 h-6" strokeWidth={3} />
          <span className="font-bebas text-2xl">¿Tu zona no aparece? ¡Pregúntanos!</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        animate={{ y: [-8, 8, -8] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
        className="relative"
      >
        <div className="bg-[#FFDE00] border-4 border-black rounded-3xl p-4 shadow-[12px_12px_0px_0px_#000]">
          <img
            src={MANZANILLO_IMG}
            alt="Manzanillo"
            className="w-full h-auto rounded-2xl"
            data-testid="coverage-illustration"
          />
        </div>
        <div className="absolute -top-6 -right-4 bg-black text-[#FFDE00] border-4 border-black rounded-xl px-4 py-2 shadow-[4px_4px_0px_0px_#FFDE00] rotate-6">
          <div className="font-bebas text-2xl leading-none">¡COSTA!</div>
        </div>
      </motion.div>
    </div>
  </section>
);
