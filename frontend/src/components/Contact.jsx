import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    plan: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error("Por favor llena tu nombre, teléfono y mensaje");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("¡Mensaje enviado! Te contactaremos pronto 🎉");
      setForm({ name: "", phone: "", email: "", plan: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Hubo un error. Intenta de nuevo o llámanos directo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      className="py-24 lg:py-32 px-4 sm:px-8 bg-[#0A0A0A] text-white relative overflow-hidden"
      data-testid="contact-section"
    >
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#FFDE00] rounded-full opacity-20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#EF4444] rounded-full opacity-20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT */}
        <div>
          <div className="inline-block bg-[#FFDE00] text-black font-bebas text-xl px-4 py-1 rotate-2 mb-4">
            CONTÁCTANOS
          </div>
          <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl leading-none" data-testid="contact-title">
            QUEREMOS <br />
            <span className="text-[#FFDE00]">CONECTARTE</span>{" "}
            <span className="text-[#EF4444]">AL MUNDO</span>
          </h2>
          <p className="mt-6 font-outfit text-lg text-white/85 max-w-lg font-medium">
            Pregúntanos sobre nuestros costos y beneficios. Estamos para servirte
            los 365 días del año.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="tel:+523141214165"
              className="flex items-center gap-4 bg-white/5 hover:bg-[#FFDE00] hover:text-black border-4 border-white/20 hover:border-black rounded-2xl p-4 transition-all group"
              data-testid="contact-phone"
            >
              <div className="w-14 h-14 bg-[#FFDE00] border-4 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#fff] group-hover:shadow-[3px_3px_0px_0px_#EF4444]">
                <Phone className="w-6 h-6 text-black" strokeWidth={3} />
              </div>
              <div>
                <div className="font-outfit font-bold text-sm uppercase text-white/60 group-hover:text-black/70">
                  Teléfono / WhatsApp
                </div>
                <div className="font-bebas text-3xl leading-none">
                  (314) 121 4165
                </div>
              </div>
            </a>

            <a
              href="https://wa.me/523141214165"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 bg-white/5 hover:bg-[#06B6D4] hover:text-black border-4 border-white/20 hover:border-black rounded-2xl p-4 transition-all group"
              data-testid="contact-whatsapp"
            >
              <div className="w-14 h-14 bg-[#06B6D4] border-4 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#fff]">
                <MessageCircle className="w-6 h-6 text-black" strokeWidth={3} />
              </div>
              <div>
                <div className="font-outfit font-bold text-sm uppercase text-white/60 group-hover:text-black/70">
                  WhatsApp Directo
                </div>
                <div className="font-bebas text-3xl leading-none">
                  CHATEA AHORA
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4 bg-white/5 border-4 border-white/20 rounded-2xl p-4" data-testid="contact-location">
              <div className="w-14 h-14 bg-[#EF4444] border-4 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#fff]">
                <MapPin className="w-6 h-6 text-white" strokeWidth={3} />
              </div>
              <div>
                <div className="font-outfit font-bold text-sm uppercase text-white/60">
                  Cobertura
                </div>
                <div className="font-bebas text-3xl leading-none">
                  MANZANILLO, COLIMA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT - FORM */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="bg-white text-black border-4 border-[#FFDE00] rounded-2xl p-6 sm:p-8 shadow-[12px_12px_0px_0px_#FFDE00]"
          data-testid="contact-form"
        >
          <h3 className="font-bebas text-4xl text-black leading-none mb-2">
            DÉJANOS TUS DATOS
          </h3>
          <p className="font-outfit text-sm text-slate-600 mb-6 font-medium">
            Te contactamos en menos de 24 horas.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="font-outfit font-bold text-xs uppercase block mb-1">
                Nombre *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Tu nombre completo"
                className="w-full border-4 border-black rounded-xl px-4 py-3 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#FFDE00] focus:bg-[#FFDE00]/20 transition-all"
                data-testid="contact-input-name"
                required
              />
            </div>
            <div>
              <label className="font-outfit font-bold text-xs uppercase block mb-1">
                Teléfono *
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                placeholder="(314) 000 0000"
                className="w-full border-4 border-black rounded-xl px-4 py-3 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#06B6D4] focus:bg-[#06B6D4]/20 transition-all"
                data-testid="contact-input-phone"
                required
              />
            </div>
            <div>
              <label className="font-outfit font-bold text-xs uppercase block mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="tu@correo.com"
                className="w-full border-4 border-black rounded-xl px-4 py-3 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#EF4444] focus:bg-[#EF4444]/10 transition-all"
                data-testid="contact-input-email"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="font-outfit font-bold text-xs uppercase block mb-1">
                Plan de Interés
              </label>
              <select
                id="plan-select"
                name="plan"
                value={form.plan}
                onChange={onChange}
                className="w-full border-4 border-black rounded-xl px-4 py-3 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#FFDE00] bg-white"
                data-testid="contact-select-plan"
              >
                <option value="">Selecciona un plan...</option>
                <option value="ESCUELA">Plan Escuela - 15 Megas - $350</option>
                <option value="HOGAR">Plan Hogar - 20 Megas - $400</option>
                <option value="NEGOCIO">Plan Negocio - 25 Megas - $450</option>
                <option value="ASESORIA">Solo quiero asesoría</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="font-outfit font-bold text-xs uppercase block mb-1">
                Mensaje *
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows={4}
                placeholder="Cuéntanos tu colonia y necesidades..."
                className="w-full border-4 border-black rounded-xl px-4 py-3 font-outfit font-medium focus:outline-none focus:ring-4 focus:ring-[#FFDE00] focus:bg-[#FFDE00]/20 transition-all resize-none"
                data-testid="contact-input-message"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-[#EF4444] text-white font-bebas text-3xl py-4 border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-60"
            data-testid="contact-submit-btn"
          >
            {loading ? "ENVIANDO..." : "ENVIAR MENSAJE"}
            <Send strokeWidth={3} />
          </button>
        </motion.form>
      </div>
    </section>
  );
};
