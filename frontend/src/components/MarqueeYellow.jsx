import React from "react";
import Marquee from "react-fast-marquee";
import { Sparkles, Gift, Zap, Truck, MapPin, Tag } from "lucide-react";

const items = [
  { icon: <Gift strokeWidth={3} />, text: "Pregunta por nuestras promociones" },
  { icon: <Zap strokeWidth={3} />, text: "Prueba de señal sin costo" },
  { icon: <Sparkles strokeWidth={3} />, text: "Sistema de prepago" },
  { icon: <Truck strokeWidth={3} />, text: "Si te cambias de domicilio te movemos gratis" },
  { icon: <MapPin strokeWidth={3} />, text: "Cobertura al 80% de Manzanillo" },
  { icon: <Tag strokeWidth={3} />, text: "Pregunta por descuentos en planes anuales" },
];

export const MarqueeYellow = () => (
  <div
    className="bg-[#FFDE00] border-y-4 border-black py-3 overflow-hidden relative"
    data-testid="marquee-yellow"
  >
    <Marquee speed={55} gradient={false} pauseOnHover>
      {items.concat(items).map((it, i) => (
        <div
          key={i}
          className="flex items-center gap-3 mx-8 text-black font-bebas text-2xl uppercase tracking-wide"
        >
          <span className="text-[#EF4444]">{it.icon}</span>
          {it.text}
          <span className="text-[#EF4444] text-2xl">★</span>
        </div>
      ))}
    </Marquee>
  </div>
);
