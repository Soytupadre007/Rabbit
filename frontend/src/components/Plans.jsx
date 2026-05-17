import React from "react";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
  {
    badge: "ESCUELA",
    speed: "8",
    price: "350",
    title: "Internet Básico para Escolares",
    color: "bg-[#06B6D4]",
    accent: "bg-white",
    img:
      "https://images.unsplash.com/photo-1612299273045-362a39972259?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwyfHxoYXBweSUyMHN0dWRlbnQlMjBsYXB0b3B8ZW58MHx8fHwxNzc5MDQ5Nzk2fDA&ixlib=rb-4.1.0&q=85",
    features: [
      "Ideal para 4 o 5 equipos simultáneos",
      "Conecta tus dispositivos móviles",
      "Navegación sin límites",
      "YouTube o Netflix calidad media",
      "WiFi y red alámbrica",
    ],
    testid: "plan-escuela",
    popular: false,
  },
  {
    badge: "HOGAR",
    speed: "11",
    price: "400",
    title: "Internet Ideal para Toda la Familia",
    color: "bg-[#FFDE00]",
    accent: "bg-[#EF4444]",
    img:
      "https://images.unsplash.com/photo-1758598738092-a7cd486baadd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwzfHxoYXBweSUyMGZhbWlseSUyMGhvbWUlMjBpbnRlcm5ldHxlbnwwfHx8fDE3NzkwNDk3OTV8MA&ixlib=rb-4.1.0&q=85",
    features: [
      "Hasta 7 dispositivos simultáneos",
      "Navegación muy rápida",
      "Sin límites de descargas",
      "YouTube y Netflix en HQ",
      "WiFi y red alámbrica",
    ],
    testid: "plan-hogar",
    popular: true,
  },
  {
    badge: "NEGOCIO",
    speed: "15",
    price: "450",
    title: "Internet para Comercios u Oficinas",
    color: "bg-[#EF4444]",
    accent: "bg-[#FFDE00]",
    img:
      "https://images.pexels.com/photos/8475169/pexels-photo-8475169.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: [
      "12 o más dispositivos simultáneos",
      "Navegación muy rápida",
      "Sin límites de descargas",
      "YouTube y Netflix en HQ",
      "WiFi y red alámbrica",
    ],
    testid: "plan-negocio",
    popular: false,
  },
];

export const Plans = () => {
  const goContact = (plan) => {
    const el = document.getElementById("contacto");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const sel = document.getElementById("plan-select");
      if (sel) sel.value = plan;
    }, 600);
  };

  return (
    <section
      id="planes"
      className="py-24 lg:py-32 px-4 sm:px-8 bg-[#FFDE00] border-y-4 border-black relative overflow-hidden"
      data-testid="plans-section"
    >
      <div className="absolute inset-0 dot-pattern opacity-10" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-black text-white font-bebas text-xl px-4 py-1 rotate-2 mb-4"
          >
            ELIGE TU PLAN
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-black leading-none"
            data-testid="plans-title"
          >
            CONOCE NUESTROS <span className="text-[#EF4444]">PLANES</span>
          </motion.h2>
          <p className="mt-4 font-outfit text-lg text-black/80 max-w-2xl mx-auto font-medium">
            Nos adaptamos a tus necesidades. Selecciona el plan que mejor se ajuste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div
              key={p.badge}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className={`relative bg-white border-4 border-black rounded-2xl overflow-hidden shadow-[10px_10px_0px_0px_#000] ${
                p.popular ? "md:scale-105" : ""
              }`}
              data-testid={p.testid}
            >
              {p.popular && (
                <div className="absolute top-4 right-4 z-10 bg-black text-[#FFDE00] font-bebas text-lg px-3 py-1 border-2 border-black rotate-6 flex items-center gap-1">
                  <Star className="w-4 h-4" fill="currentColor" /> POPULAR
                </div>
              )}
              <div className="relative h-44 overflow-hidden border-b-4 border-black">
                <img src={p.img} alt={p.badge} className="w-full h-full object-cover" />
                <div className={`absolute bottom-3 left-3 ${p.color} border-4 border-black rounded-lg px-3 py-1 font-bebas text-xl shadow-[3px_3px_0px_0px_#000]`}>
                  PLAN {p.badge}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-end gap-2 mb-2">
                  <span className="font-bebas text-6xl text-black leading-none">
                    {p.speed}
                  </span>
                  <span className="font-bebas text-2xl text-black/80 pb-1">
                    MEGAS
                  </span>
                </div>
                <h3 className="font-outfit font-bold text-base text-slate-700 mb-4 uppercase">
                  {p.title}
                </h3>

                <ul className="space-y-2 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 font-outfit text-sm font-medium text-black/85">
                      <span className={`mt-0.5 w-5 h-5 ${p.accent} border-2 border-black rounded flex items-center justify-center flex-shrink-0`}>
                        <Check className="w-3 h-3 text-black" strokeWidth={4} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="border-t-4 border-black border-dashed pt-4 mb-4">
                  <div className="flex items-end gap-1">
                    <span className="font-bebas text-2xl text-black/60">$</span>
                    <span className="font-bebas text-6xl text-black leading-none">
                      {p.price}
                    </span>
                    <span className="font-outfit font-bold text-slate-600 pb-2">
                      /mes
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => goContact(p.badge)}
                  className={`w-full ${p.color} text-black font-bebas text-2xl py-3 border-4 border-black rounded-xl shadow-[5px_5px_0px_0px_#000] hover:shadow-[1px_1px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all`}
                  data-testid={`${p.testid}-btn`}
                >
                  CONTRATAR AHORA
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-black text-white border-4 border-black rounded-2xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_#EF4444] max-w-4xl mx-auto" data-testid="equipment-info">
          <div className="flex items-start gap-3">
            <div className="bg-[#FFDE00] border-4 border-black w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0px_0px_#EF4444]">
              <span className="font-bebas text-2xl text-black">!</span>
            </div>
            <div>
              <h4 className="font-bebas text-3xl text-[#FFDE00] leading-tight">
                PRECIO DE EQUIPOS
              </h4>
              <p className="font-outfit mt-2 text-white/90">
                Los equipos pueden costar <strong className="text-[#FFDE00]">$2,100</strong>,{" "}
                <strong className="text-[#FFDE00]">$2,800</strong> o{" "}
                <strong className="text-[#FFDE00]">$3,800</strong> (incluye instalación
                y resto del mes gratis). El precio depende de tu zona y la tecnología
                utilizada. Contáctanos para saber cuál aplica a tu zona.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
