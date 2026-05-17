import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const PLANS = [
  {
    key: "ESCUELA",
    color: "#00C2FF",
    colorRgb: "0, 194, 255",
    speed: "15",
    price: "350",
    title: "Internet básico para escolares",
    img: "https://images.unsplash.com/photo-1612299273045-362a39972259?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwyfHxoYXBweSUyMHN0dWRlbnQlMjBsYXB0b3B8ZW58MHx8fHwxNzc5MDQ5Nzk2fDA&ixlib=rb-4.1.0&q=85",
    features: [
      "4 o 5 equipos simultáneos",
      "Conecta tus móviles",
      "Navegación sin límites",
      "YouTube y Netflix calidad media",
      "WiFi y red alámbrica",
    ],
    testid: "plan-escuela",
  },
  {
    key: "HOGAR",
    color: "#FFD700",
    colorRgb: "255, 215, 0",
    speed: "20",
    price: "400",
    title: "Ideal para toda la familia",
    img: "https://images.unsplash.com/photo-1758598738092-a7cd486baadd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTN8MHwxfHNlYXJjaHwzfHxoYXBweSUyMGZhbWlseSUyMGhvbWUlMjBpbnRlcm5ldHxlbnwwfHx8fDE3NzkwNDk3OTV8MA&ixlib=rb-4.1.0&q=85",
    features: [
      "Hasta 7 dispositivos",
      "Navegación muy rápida",
      "Sin límites de descargas",
      "YouTube y Netflix en HQ",
      "WiFi y red alámbrica",
    ],
    testid: "plan-hogar",
  },
  {
    key: "NEGOCIO",
    color: "#FF3D45",
    colorRgb: "255, 61, 69",
    speed: "25",
    price: "450",
    title: "Para comercios u oficinas",
    img: "https://images.pexels.com/photos/8475169/pexels-photo-8475169.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: [
      "12+ dispositivos",
      "Navegación muy rápida",
      "Sin límites de descargas",
      "YouTube y Netflix en HQ",
      "WiFi y red alámbrica",
    ],
    testid: "plan-negocio",
  },
];

const goContact = (plan) => {
  document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    const sel = document.getElementById("plan-select");
    if (sel) sel.value = plan;
  }, 600);
};

// One plan card — content fits inside one of the colored frames
const PlanContent = ({ plan, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.15 }}
    whileHover={{ scale: 1.03, y: -8 }}
    style={{ "--plan-color": plan.color, "--plan-rgb": plan.colorRgb }}
    className="group absolute inset-0 flex flex-col items-center justify-end px-[2%] pb-[3%] pt-[14%] cursor-pointer transition-all duration-300 rounded-2xl hover:[filter:drop-shadow(0_0_28px_rgba(var(--plan-rgb),0.55))]"
    data-testid={plan.testid}
    onClick={() => goContact(plan.key)}
  >
    {/* Person photo - circular */}
    <div
      className="rounded-full overflow-hidden border-[3px] mb-[3%]"
      style={{
        width: "clamp(48px, 7vw, 110px)",
        height: "clamp(48px, 7vw, 110px)",
        borderColor: plan.color,
        boxShadow: `0 0 18px rgba(${plan.colorRgb}, 0.7), 0 0 6px rgba(${plan.colorRgb}, 1) inset`,
      }}
    >
      <img
        src={plan.img}
        alt={plan.key}
        className="w-full h-full object-cover"
      />
    </div>

    {/* Speed */}
    <div className="text-center mb-[2%]">
      <div
        className="font-bebas leading-none"
        style={{
          color: plan.color,
          fontSize: "clamp(28px, 4.6vw, 72px)",
          textShadow: `0 0 14px rgba(${plan.colorRgb}, 0.85)`,
        }}
      >
        {plan.speed}
        <span className="text-white/95 ml-1" style={{ fontSize: "0.45em" }}>
          MEGAS
        </span>
      </div>
      <div
        className="font-outfit text-white/80 uppercase font-bold tracking-wide"
        style={{ fontSize: "clamp(8px, 0.85vw, 13px)" }}
      >
        {plan.title}
      </div>
    </div>

    {/* Features */}
    <ul className="w-full space-y-[3%] mb-[3%]">
      {plan.features.map((f) => (
        <li
          key={f}
          className="flex items-start gap-[6%] text-white/90 font-outfit"
          style={{ fontSize: "clamp(8px, 0.9vw, 14px)" }}
        >
          <span
            className="mt-[2px] flex-shrink-0 rounded flex items-center justify-center"
            style={{
              backgroundColor: plan.color,
              width: "clamp(12px, 1.2vw, 18px)",
              height: "clamp(12px, 1.2vw, 18px)",
              boxShadow: `0 0 6px rgba(${plan.colorRgb}, 0.8)`,
            }}
          >
            <Check
              className="text-black"
              strokeWidth={4}
              style={{ width: "70%", height: "70%" }}
            />
          </span>
          <span className="leading-tight">{f}</span>
        </li>
      ))}
    </ul>

    {/* Price */}
    <div
      className="font-bebas leading-none mt-auto"
      style={{
        color: "#fff",
        fontSize: "clamp(28px, 4.4vw, 64px)",
        textShadow: `0 0 12px rgba(${plan.colorRgb}, 0.9)`,
      }}
    >
      <span className="opacity-70 mr-1" style={{ fontSize: "0.5em" }}>
        $
      </span>
      {plan.price}
      <span className="opacity-70 ml-1" style={{ fontSize: "0.35em" }}>
        /mes
      </span>
    </div>

    {/* CTA */}
    <button
      onClick={(e) => { e.stopPropagation(); goContact(plan.key); }}
      className="mt-[3%] w-full font-bebas uppercase tracking-wide rounded-md transition-all duration-200 group-hover:scale-110 group-hover:brightness-110 hover:scale-105 active:scale-95"
      style={{
        backgroundColor: plan.color,
        color: "#000",
        fontSize: "clamp(11px, 1.1vw, 18px)",
        padding: "clamp(6px, 0.8vw, 12px) clamp(8px, 1vw, 16px)",
        boxShadow: `0 0 18px rgba(${plan.colorRgb}, 0.7), 0 4px 0 rgba(0,0,0,0.4)`,
      }}
      data-testid={`${plan.testid}-btn`}
    >
      Contratar Ahora
    </button>
  </motion.div>
);

// 3 frame positions on the planes_bg image (1536x1024)
// Vertical content area inside each frame (below the "PLAN X" badge that is in the image)
const FRAMES = [
  { left: "7.4%", width: "24.6%", top: "37%", height: "44%" },
  { left: "36.4%", width: "26.8%", top: "37%", height: "44%" },
  { left: "67.4%", width: "24.6%", top: "37%", height: "44%" },
];

export const Plans = () => {
  return (
    <section
      id="planes"
      className="relative bg-black flex justify-center overflow-hidden"
      data-testid="plans-section"
    >
      <div
        className="relative w-full max-w-[1536px]"
        style={{ aspectRatio: "1536 / 1024" }}
      >
        {/* Background image */}
        <img
          src="/planes_bg.webp"
          alt="Planes Interman - Internet que impulsa"
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="plans-bg-image"
        />

        {/* CTA → Contratar in PRECIO DE EQUIPOS strip - clickable area on the bottom */}
        <button
          onClick={() => goContact("ASESORIA")}
          className="absolute z-20 cursor-pointer opacity-0"
          style={{ left: "6%", width: "88%", top: "82%", height: "16%" }}
          aria-label="Más información sobre equipos"
          data-testid="equipment-info-btn"
        />

        {/* Plan content overlays */}
        {PLANS.map((p, i) => (
          <div
            key={p.key}
            className="absolute"
            style={FRAMES[i]}
          >
            <PlanContent plan={p} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
};
