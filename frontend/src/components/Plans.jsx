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
      className="mt-[3%] mx-auto font-bebas uppercase tracking-wide rounded-md transition-all duration-200 group-hover:scale-110 group-hover:brightness-110 hover:scale-105 active:scale-95"
      style={{
        backgroundColor: plan.color,
        color: "#000",
        fontSize: "clamp(14px, 1.5vw, 24px)",
        padding: "clamp(5px, 0.7vw, 10px) clamp(10px, 1.4vw, 22px)",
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
      className="relative bg-black overflow-hidden"
      data-testid="plans-section"
    >
      {/* DESKTOP: Overlay design - matches the background image frames */}
      <div className="hidden md:flex justify-center">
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

          {/* CTA → Contratar in PRECIO DE EQUIPOS strip */}
          <button
            onClick={() => goContact("ASESORIA")}
            className="absolute z-20 cursor-pointer opacity-0"
            style={{ left: "6%", width: "88%", top: "82%", height: "16%" }}
            aria-label="Más información sobre equipos"
            data-testid="equipment-info-btn"
          />

          {/* Plan content overlays */}
          {PLANS.map((p, i) => (
            <div key={p.key} className="absolute" style={FRAMES[i]}>
              <PlanContent plan={p} i={i} />
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE: Clean stacked layout */}
      <div className="md:hidden px-5 py-16 bg-gradient-to-b from-black via-[#0a0a1f] to-black">
        <div className="text-center mb-2">
          <span className="inline-block font-outfit font-bold uppercase text-xs tracking-widest text-white/70 border border-white/40 rounded-full px-3 py-1">
            Elige tu plan
          </span>
        </div>
        <h2 className="font-bebas text-5xl text-white text-center leading-none mt-4">
          INTERNET QUE
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg,#00C2FF 0%,#FFD700 50%,#FF3D45 100%)",
            }}
          >
            IMPULSA
          </span>
          <br />
          <span className="text-2xl text-white/85 font-bebas">
            lo que más importa
          </span>
        </h2>
        <p className="text-center text-white/70 mt-3 font-outfit text-sm">
          Nos adaptamos a tus necesidades. Selecciona el plan que mejor se ajuste.
        </p>

        <div className="mt-10 space-y-7">
          {PLANS.map((p) => (
            <MobilePlanCard key={p.key} plan={p} />
          ))}
        </div>

        {/* Mobile equipment info */}
        <div
          className="mt-10 border-2 rounded-2xl p-5"
          style={{
            borderColor: "#FFD700",
            boxShadow: "0 0 24px rgba(255,215,0,0.25)",
          }}
          data-testid="equipment-info-mobile"
        >
          <h4 className="font-bebas text-2xl text-[#FFD700] flex items-center gap-2">
            <span className="text-white">$</span> PRECIO DE EQUIPOS
          </h4>
          <p className="font-outfit text-sm text-white/85 mt-2">
            Los equipos pueden costar{" "}
            <strong className="text-[#00C2FF]">$2,500</strong>,{" "}
            <strong className="text-[#FFD700]">$2,900</strong> o{" "}
            <strong className="text-[#FF3D45]">$3,800</strong> (incluye
            instalación y resto del mes gratis).
          </p>
          <p className="font-outfit text-xs text-white/60 mt-2">
            El precio depende de tu zona y la tecnología utilizada. Contáctanos
            para saber cuál aplica a tu zona.
          </p>
        </div>
      </div>
    </section>
  );
};

// Mobile-only stacked plan card
const MobilePlanCard = ({ plan }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.02 }}
    onClick={() => goContact(plan.key)}
    style={{
      borderColor: plan.color,
      boxShadow: `0 0 28px rgba(${plan.colorRgb},0.35), inset 0 0 16px rgba(${plan.colorRgb},0.08)`,
    }}
    className="relative rounded-2xl border-2 bg-black p-6 cursor-pointer overflow-hidden"
    data-testid={`${plan.testid}-mobile`}
  >
    {/* Badge */}
    <div
      className="inline-block font-outfit font-black text-xs uppercase tracking-wider px-3 py-1 rounded-md text-black"
      style={{
        backgroundColor: plan.color,
        boxShadow: `0 0 14px rgba(${plan.colorRgb},0.6)`,
      }}
    >
      Plan {plan.key}
    </div>

    <div className="mt-4 flex items-center gap-4">
      <div
        className="w-16 h-16 rounded-full overflow-hidden border-2 flex-shrink-0"
        style={{
          borderColor: plan.color,
          boxShadow: `0 0 14px rgba(${plan.colorRgb},0.7)`,
        }}
      >
        <img src={plan.img} alt={plan.key} className="w-full h-full object-cover" />
      </div>
      <div>
        <div
          className="font-bebas leading-none text-4xl"
          style={{
            color: plan.color,
            textShadow: `0 0 12px rgba(${plan.colorRgb},0.8)`,
          }}
        >
          {plan.speed}
          <span className="text-white/90 text-lg ml-1">MEGAS</span>
        </div>
        <div className="font-outfit text-xs text-white/70 uppercase mt-1">
          {plan.title}
        </div>
      </div>
    </div>

    <ul className="mt-4 space-y-2">
      {plan.features.map((f) => (
        <li key={f} className="flex items-start gap-2 text-sm text-white/85">
          <span
            className="mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: plan.color }}
          >
            <Check className="w-3 h-3 text-black" strokeWidth={4} />
          </span>
          {f}
        </li>
      ))}
    </ul>

    <div className="mt-5 flex items-end justify-between">
      <div
        className="font-bebas leading-none text-white"
        style={{ textShadow: `0 0 12px rgba(${plan.colorRgb},0.85)` }}
      >
        <span className="text-base opacity-70 mr-1">$</span>
        <span className="text-5xl">{plan.price}</span>
        <span className="text-sm opacity-70 ml-1">/mes</span>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); goContact(plan.key); }}
        className="font-bebas text-base uppercase rounded-md px-5 py-2 text-black transition-all hover:scale-105 active:scale-95"
        style={{
          backgroundColor: plan.color,
          boxShadow: `0 0 16px rgba(${plan.colorRgb},0.7), 0 3px 0 rgba(0,0,0,0.4)`,
        }}
        data-testid={`${plan.testid}-btn-mobile`}
      >
        Contratar
      </button>
    </div>
  </motion.div>
);
