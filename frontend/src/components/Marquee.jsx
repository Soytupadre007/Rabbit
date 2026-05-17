import React from "react";
import Marquee from "react-fast-marquee";
import { Zap, Wifi, Star, Heart } from "lucide-react";

const items = [
  { icon: <Zap strokeWidth={3} />, text: "INTERNET RÁPIDO" },
  { icon: <Wifi strokeWidth={3} />, text: "SIN CONTRATOS" },
  { icon: <Star strokeWidth={3} />, text: "365 DÍAS AL AÑO" },
  { icon: <Heart strokeWidth={3} />, text: "CONÉCTATE AL MUNDO" },
  { icon: <Zap strokeWidth={3} />, text: "DESDE $350/MES" },
  { icon: <Wifi strokeWidth={3} />, text: "MANZANILLO COLIMA" },
];

export const MarqueeTicker = () => (
  <div
    className="bg-black border-y-4 border-black py-3 overflow-hidden"
    data-testid="marquee-ticker"
  >
    <Marquee speed={60} gradient={false}>
      {items.concat(items).map((it, i) => (
        <div
          key={i}
          className="flex items-center gap-3 mx-8 text-[#FFDE00] font-bebas text-2xl"
        >
          <span className="text-white">{it.icon}</span>
          {it.text}
          <span className="text-[#EF4444]">●</span>
        </div>
      ))}
    </Marquee>
  </div>
);
