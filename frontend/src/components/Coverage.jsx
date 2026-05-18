import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CheckCircle2, Search, ExternalLink, Maximize2 } from "lucide-react";

const MAP_EMBED =
  "https://www.google.com/maps/d/embed?mid=1Qd78CJavY3qJXbOQPQgGmx0Fan6I-shm&hl=es-419&ll=19.0961248%2C-104.2938073&z=12";
const MAP_FULL =
  "https://www.google.com/maps/d/u/0/viewer?mid=1Qd78CJavY3qJXbOQPQgGmx0Fan6I-shm&hl=es-419";
const STATIC_MAP = "https://interman.com.mx/images/zona1.jpg";

const ZONES = [
  { name: "El Petatero" },
  { name: "Senderos" },
  { name: "La Floresta" },
  { name: "Valle Paraíso" },
  { name: "Lomas del Carmen" },
  { name: "San Gabriel" },
  { name: "San Miguel" },
  { name: "San Javier" },
  { name: "Coto Diamante (Los Patos)" },
  { name: "Los Altos" },
  { name: "Jardines del Valle" },
  { name: "Camelinas" },
  { name: "Petrolera" },
  { name: "Santa Carolina" },
  { name: "Valle Alto" },
  { name: "Las Perlas" },
  { name: "La Joya 1" },
  { name: "La Joya 2" },
  { name: "Valle del Coral" },
  { name: "Viveros Pelayo" },
  { name: "La Ceiba" },
  { name: "El Dorado" },
  { name: "Marimar" },
  { name: "Mar de Plata" },
  { name: "Elias Zamora" },
  { name: "Boulevard Miguel de la Madrid" },
  { name: "Nuevo Salahua" },
  { name: "Bugambilias" },
  { name: "La Audiencia (limitada)" },
  { name: "Salagua Centro" },
  { name: "El Jabalí" },
  { name: "Paraíso Salahua" },
  { name: "Árbol del Agua" },
  { name: "Belona" },
  { name: "Tapeixtles" },
  { name: "Calle Algodones" },
  { name: "Zona Planta Peletizadora" },
  { name: "Jalipa" },
  { name: "Fondeport" },
  { name: "16 de Septiembre" },
  { name: "Bellavista" },
  { name: "San Pedrito" },
  { name: "Benito Juárez" },
  { name: "Las Joyas" },
  { name: "Puerto Interior" },
  { name: "Colomos Zona Industrial" },
  { name: "Carretera Colomos - Autopista" },
  { name: "Carretera Colomos Libre a Colima" },
];

const goContact = () => {
  document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
};

export const Coverage = () => {
  const [query, setQuery] = useState("");
  const filtered = ZONES.filter((z) =>
    z.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section
      id="cobertura"
      className="relative py-24 lg:py-28 px-4 sm:px-8 overflow-hidden bg-[#02071f]"
      data-testid="coverage-section"
    >
      {/* Background image: only behind the header area, sized to fit */}
      <div
        className="absolute top-0 left-0 right-0 h-[55%] bg-no-repeat bg-top"
        style={{
          backgroundImage: "url('/coverage_bg.webp')",
          backgroundSize: "min(1100px, 95%) auto",
          backgroundPosition: "center top",
        }}
        aria-hidden="true"
      />
      {/* Soft fade so image blends into the dark section bottom */}
      <div
        className="absolute top-0 left-0 right-0 h-[55%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,7,31,0.20) 0%, rgba(2,7,31,0.10) 40%, rgba(2,7,31,0.55) 80%, #02071f 100%)",
        }}
        aria-hidden="true"
      />
      {/* Side fades so the image edges blend into the dark section */}
      <div
        className="absolute top-0 left-0 right-0 h-[55%]"
        style={{
          background:
            "linear-gradient(90deg, #02071f 0%, rgba(2,7,31,0.4) 8%, rgba(2,7,31,0) 18%, rgba(2,7,31,0) 82%, rgba(2,7,31,0.4) 92%, #02071f 100%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative dots */}
      <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#FFDE00] text-black font-bebas text-xl px-5 py-2 -rotate-2 mb-4 border-4 border-black shadow-[4px_4px_0_#000]"
          >
            <MapPin className="w-5 h-5" strokeWidth={3} />
            ZONAS DE COBERTURA
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
            data-testid="coverage-title"
          >
            MANZANILLO <span className="text-[#06B6D4]">CONECTADO</span>
          </motion.h2>
          <p className="mt-4 font-outfit text-base sm:text-lg text-white/80 max-w-2xl mx-auto font-medium">
            Tenemos cobertura en más del <strong className="text-[#FFDE00]">80% de la ciudad</strong> y
            seguimos creciendo. Si tu zona está en la superficie{" "}
            <span className="inline-block w-4 h-4 align-middle bg-green-500 rounded-sm border border-white/40 mx-1" />
            <strong className="text-green-400">verde</strong>, estás dentro.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* MAP - real Google My Maps embed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative"
            data-testid="coverage-map-container"
          >
            <div className="relative bg-[#FFDE00] border-4 border-black rounded-2xl p-3 shadow-[10px_10px_0_#000]">
              {/* WiFi pulse rings on corners */}
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#EF4444] border-4 border-black rounded-full animate-pulse" />
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#06B6D4] border-4 border-black rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#06B6D4] border-4 border-black rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#EF4444] border-4 border-black rounded-full animate-pulse" style={{ animationDelay: "1.5s" }} />

              <div className="relative rounded-xl overflow-hidden border-2 border-black bg-black aspect-[4/3]">
                <iframe
                  src={MAP_EMBED}
                  title="Mapa de Cobertura Interman"
                  loading="lazy"
                  className="w-full h-full"
                  allowFullScreen
                  data-testid="coverage-map-iframe"
                />
              </div>

              <div className="flex flex-wrap gap-2 mt-3 justify-between items-center">
                <a
                  href={MAP_FULL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-bebas text-lg bg-black text-[#FFDE00] px-3 py-1.5 rounded-lg border-2 border-black hover:bg-[#EF4444] hover:text-white transition-colors"
                  data-testid="coverage-fullscreen-btn"
                >
                  <Maximize2 className="w-4 h-4" strokeWidth={3} />
                  Pantalla completa
                </a>
                <div className="flex items-center gap-2 font-outfit text-xs font-bold uppercase text-black/70">
                  <span className="w-3 h-3 bg-green-500 rounded-sm border border-black" />
                  Cobertura
                  <span className="ml-2 w-3 h-3 bg-purple-600 rounded-sm border border-black" />
                  Áreas
                </div>
              </div>
            </div>

            <p className="mt-3 text-center text-white/60 font-outfit text-xs font-bold uppercase tracking-wide">
              Mapa oficial · Google My Maps · 5,701 vistas
            </p>
          </motion.div>

          {/* RIGHT: Search + zones list + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Search box */}
            <div
              className="bg-white border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0_#000]"
              data-testid="coverage-search"
            >
              <label className="font-bebas text-2xl text-black flex items-center gap-2">
                <Search className="w-5 h-5 text-[#EF4444]" strokeWidth={3} />
                ¿Está tu colonia?
              </label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Escribe tu colonia..."
                className="mt-2 w-full border-4 border-black rounded-xl px-3 py-2 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#FFDE00] focus:bg-[#FFDE00]/20"
                data-testid="coverage-search-input"
              />
            </div>

            {/* Zones grid */}
            <div
              className="bg-[#06B6D4] border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0_#000] flex-1 overflow-hidden"
              data-testid="coverage-zones-list"
            >
              <h3 className="font-bebas text-2xl text-black mb-3">
                Colonias con cobertura
              </h3>
              <div className="flex flex-wrap gap-2 max-h-[260px] overflow-y-auto pr-1">
                {filtered.length === 0 ? (
                  <p className="font-outfit text-sm text-black/80 italic">
                    No encontramos esa colonia. Contáctanos para revisar tu zona.
                  </p>
                ) : (
                  filtered.map((z, i) => (
                    <motion.div
                      key={z.name}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      whileHover={{ scale: 1.06, rotate: i % 2 === 0 ? -2 : 2 }}
                      className="inline-flex items-center gap-1.5 bg-white border-2 border-black rounded-full px-3 py-1 shadow-[3px_3px_0_#000]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-600" strokeWidth={3} />
                      <span className="font-outfit font-bold text-sm uppercase">
                        {z.name}
                      </span>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={goContact}
              className="bg-[#EF4444] text-white font-bebas text-2xl py-4 rounded-2xl border-4 border-black shadow-[6px_6px_0_#FFDE00] hover:shadow-[2px_2px_0_#FFDE00] hover:translate-x-1 hover:translate-y-1 transition-all"
              data-testid="coverage-cta-verify"
            >
              ¿Tu zona no aparece? Pregúntanos
            </button>
          </motion.div>
        </div>

        {/* Bottom: static map alternate */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-1 md:grid-cols-[1fr,auto] items-center gap-6 bg-black border-4 border-[#FFDE00] rounded-2xl p-5 shadow-[8px_8px_0_#FFDE00]"
          data-testid="static-map-card"
        >
          <div>
            <h4 className="font-bebas text-3xl text-[#FFDE00]">
              MAPA ESTÁTICO
            </h4>
            <p className="font-outfit text-white/80 mt-2 text-sm sm:text-base">
              ¿Problemas con el mapa interactivo? Consulta el mapa oficial de Interman
              con las áreas de cobertura. La superficie en{" "}
              <strong className="text-green-400">verde</strong> indica dónde llegamos.
            </p>
            <a
              href={STATIC_MAP}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#FFDE00] text-black font-bebas text-lg px-4 py-2 rounded-lg border-2 border-[#FFDE00] hover:bg-white transition-colors"
              data-testid="static-map-link"
            >
              <ExternalLink className="w-4 h-4" strokeWidth={3} />
              Abrir mapa estático
            </a>
          </div>
          <a
            href={STATIC_MAP}
            target="_blank"
            rel="noreferrer"
            className="block"
          >
            <img
              src={STATIC_MAP}
              alt="Mapa estático de cobertura Interman"
              className="w-full md:w-80 h-auto rounded-xl border-4 border-[#FFDE00]"
              data-testid="static-map-image"
              loading="lazy"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
