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
    title: "Sistema Robusto",
    desc: "Centro de datos sofisticado para un servicio de calidad sin caídas.",
    bg: "bg-[#FFDE00]",
    testid: "benefit-sistema",
  },
  {
    icon: Headphones,
    title: "Asistencia Rápida",
    desc: "Atención inmediata cuando la necesites. Te respondemos al instante.",
    bg: "bg-[#06B6D4]",
    testid: "benefit-asistencia",
  },
  {
    icon: ShieldCheck,
    title: "Sin Interrupciones",
    desc: "Servicio activo los 365 días del año, sin fallas ni cortes.",
    bg: "bg-[#EF4444]",
    testid: "benefit-sin-interrupciones",
  },
  {
    icon: Tag,
    title: "Precios Económicos",
    desc: "Los mejores precios del mercado, sin cargos ocultos. Siempre.",
    bg: "bg-[#FFDE00]",
    testid: "benefit-precios",
  },
  {
    icon: Layers,
    title: "Planes a tu Medida",
    desc: "Manejamos planes y paquetes según tus necesidades para que crezcas.",
    bg: "bg-[#06B6D4]",
    testid: "benefit-planes",
  },
  {
    icon: CreditCard,
    title: "Paga Fácil",
    desc: "Paga en OXXO, depósito bancario o transferencia. Tú eliges.",
    bg: "bg-[#EF4444]",
    testid: "benefit-pago",
  },
];

export const Benefits = () => (
  <section
    id="beneficios"
    className="py-24 lg:py-32 px-4 sm:px-8 bg-white relative"
    data-testid="benefits-section"
  >
    <div className="max-w-7xl mx-auto">
      <div className="mb-16 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-block bg-black text-[#FFDE00] font-bebas text-xl px-4 py-1 -rotate-2 mb-4"
        >
          ¿POR QUÉ NOSOTROS?
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-black leading-none"
          data-testid="benefits-title"
        >
          GRANDES <span className="text-[#EF4444]">BENEFICIOS</span>
        </motion.h2>
        <p className="mt-6 font-outfit text-lg text-slate-700 max-w-2xl">
          Llegamos hasta tu casa, ve películas en Netflix, YouTube, compra en
          MercadoLibre, Amazon, revisa tu correo y mucho más. Te conectamos al mundo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ rotate: i % 2 === 0 ? 1.5 : -1.5, scale: 1.02 }}
              className={`${b.bg} border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_#000] cursor-pointer`}
              data-testid={b.testid}
            >
              <div className="w-14 h-14 bg-white border-4 border-black rounded-xl flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#000]">
                <Icon className="w-7 h-7 text-black" strokeWidth={3} />
              </div>
              <h3 className="font-bebas text-3xl text-black leading-none mb-2">
                {b.title}
              </h3>
              <p className="font-outfit text-base text-black/85 font-medium">
                {b.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
