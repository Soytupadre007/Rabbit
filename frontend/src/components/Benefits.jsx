import React from "react";
import { motion } from "framer-motion";
import {
  Server,
  Headphones,
  ShieldCheck,
  Tag,
  Layers,
  CreditCard,
} from "lucide-react";

const benefits = [
  {
    icon: Server,
    title: "SISTEMA ROBUSTO",
    desc: "Centro de datos sofisticado para un servicio de calidad sin caídas.",
    color: "#FFDE00",
    textColor: "text-black",
    testid: "benefit-sistema",
  },
  {
    icon: Headphones,
    title: "ASISTENCIA RÁPIDA",
    desc: "Atención inmediata cuando la necesites. Te respondemos al instante.",
    color: "#06B6D4",
    textColor: "text-white",
    testid: "benefit-asistencia",
  },
  {
    icon: ShieldCheck,
    title: "SIN INTERRUPCIONES",
    desc: "Servicio activo los 365 días del año, sin fallas ni cortes.",
    color: "#EF4444",
    textColor: "text-white",
    testid: "benefit-sin-interrupciones",
  },
  {
    icon: Tag,
    title: "PRECIOS ECONÓMICOS",
    desc: "Los mejores precios del mercado, sin cargos ocultos. Siempre.",
    color: "#FFDE00",
    textColor: "text-black",
    testid: "benefit-precios",
  },
  {
    icon: Layers,
    title: "PLANES A TU MEDIDA",
    desc: "Manejamos planes y paquetes según tus necesidades para que crezcas.",
    color: "#06B6D4",
    textColor: "text-white",
    testid: "benefit-planes",
  },
  {
    icon: CreditCard,
    title: "PAGA FÁCIL",
    desc: "Paga en OXXO, depósito bancario o transferencia. Tú eliges.",
    color: "#EF4444",
    textColor: "text-white",
    testid: "benefit-pago",
  },
];

const platforms = [
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "YouTube", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" },
  { name: "Mercado Libre", logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Mercado_Libre_logo.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Gmail", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" },
  { name: "Facebook", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
  { name: "Instagram", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" },
];

export const Benefits = () => (
  <section
    id="beneficios"
    className="relative py-20 lg:py-28 px-4 sm:px-8 overflow-hidden"
    style={{
      background:
        "radial-gradient(ellipse at top, #1e40af 0%, #0b1f5c 40%, #050b2e 100%)",
    }}
    data-testid="benefits-section"
  >
    {/* Decorative beams */}
    <div className="absolute inset-0 pointer-events-none opacity-40">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[600px]"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 0%, transparent 0deg, rgba(6,182,212,0.4) 30deg, transparent 60deg, rgba(6,182,212,0.3) 90deg, transparent 120deg, rgba(6,182,212,0.4) 150deg, transparent 180deg)",
        }}
      />
    </div>

    <div className="relative max-w-7xl mx-auto">
      {/* Top: Title + intro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-12">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative inline-block"
            data-testid="benefits-title"
          >
            <span className="block font-bebas text-6xl sm:text-7xl lg:text-8xl text-[#EF4444] leading-none drop-shadow-[3px_3px_0_#000]">
              SUPERANDO
            </span>
            <span className="block font-bebas text-6xl sm:text-7xl lg:text-8xl text-white leading-none mt-1 drop-shadow-[3px_3px_0_#1e40af]">
              BARRERAS
            </span>
            {/* Cape decoration */}
            <span
              className="absolute -top-6 -left-10 w-16 h-20 bg-[#EF4444] hidden sm:block"
              style={{
                clipPath:
                  "polygon(0% 0%, 100% 0%, 80% 100%, 20% 90%, 0% 60%)",
                transform: "rotate(-15deg)",
              }}
              aria-hidden="true"
            />
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white"
        >
          <p className="font-outfit font-bold uppercase text-base sm:text-lg tracking-wide">
            LLEGAMOS HASTA TU CASA,
          </p>
          <p className="font-outfit text-base sm:text-lg text-white/90 mt-2 leading-relaxed">
            ve películas en Netflix, YouTube, compra en MercadoLibre, Amazon,
            revisa tu correo y mucho más.
          </p>
          <p className="font-bebas text-3xl sm:text-4xl text-[#06B6D4] mt-3 leading-none">
            Te conectamos al mundo.
          </p>
        </motion.div>
      </div>

      {/* Tower / city decorative band */}
      <div className="relative h-16 mb-6 hidden md:block">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
        <div className="absolute left-1/2 -translate-x-1/2 -top-2 flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="block w-1.5 bg-cyan-300 rounded-full animate-pulse"
              style={{ height: `${20 + i * 6}px`, animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Cards grid 3x2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-2xl p-5 sm:p-6 flex gap-4 items-start border-2 border-black/20 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]"
              style={{ backgroundColor: b.color }}
              data-testid={b.testid}
            >
              <div className="flex-shrink-0 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <Icon className="w-9 h-9 text-black" strokeWidth={2.5} />
              </div>
              <div className={b.textColor}>
                <h3 className="font-outfit font-black text-lg sm:text-xl uppercase tracking-tight leading-tight">
                  {b.title}
                </h3>
                <div className={`w-12 h-0.5 ${b.textColor === "text-white" ? "bg-white/60" : "bg-black/60"} my-2`} />
                <p className="font-outfit font-medium text-sm leading-snug opacity-95">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Platforms strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 bg-[#0b1f5c] border-2 border-cyan-400/40 rounded-2xl px-6 py-5 shadow-[0_0_40px_-10px_rgba(6,182,212,0.6)]"
        data-testid="platforms-strip"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-2 grayscale-0 hover:scale-110 transition-transform"
              title={p.name}
            >
              <img
                src={p.logo}
                alt={p.name}
                className="h-7 sm:h-8 w-auto object-contain"
                style={{ filter: "brightness(1.1)" }}
              />
            </div>
          ))}
          <span className="font-outfit font-bold text-white text-sm sm:text-base">
            y mucho más...
          </span>
        </div>
      </motion.div>
    </div>
  </section>
);
