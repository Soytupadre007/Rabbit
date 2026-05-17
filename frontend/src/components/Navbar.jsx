import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Wifi } from "lucide-react";

const links = [
  { id: "inicio", label: "Inicio" },
  { id: "beneficios", label: "Beneficios" },
  { id: "planes", label: "Planes" },
  { id: "cobertura", label: "Cobertura" },
  { id: "contacto", label: "Contacto" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 80 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "bg-white border-b-4 border-black" : "bg-white/95"
      }`}
      data-testid="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
        <button
          onClick={() => scrollTo("inicio")}
          className="flex items-center gap-2 group"
          data-testid="logo-button"
        >
          <div className="w-10 h-10 bg-[#FFDE00] border-4 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_0px_#000] group-hover:rotate-12 transition-transform">
            <Wifi className="w-5 h-5 text-black" strokeWidth={3} />
          </div>
          <span className="font-bebas text-3xl text-black leading-none">
            INTER<span className="text-[#EF4444]">MAN</span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="font-outfit font-bold uppercase text-sm px-4 py-2 rounded-lg hover:bg-[#FFDE00] hover:-rotate-2 transition-all border-2 border-transparent hover:border-black"
              data-testid={`nav-${l.id}`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contacto")}
            className="ml-3 bg-[#EF4444] text-white font-bebas text-xl px-6 py-2 border-4 border-black rounded-lg shadow-[4px_4px_0px_0px_#000] hover:shadow-[1px_1px_0px_0px_#000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            data-testid="nav-cta"
          >
            ¡Contrata Ya!
          </button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 bg-[#FFDE00] border-4 border-black rounded-lg flex items-center justify-center shadow-[3px_3px_0px_0px_#000]"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="lg:hidden bg-white border-t-4 border-black px-4 py-4 flex flex-col gap-2"
          data-testid="mobile-nav"
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-left font-outfit font-bold uppercase px-4 py-3 border-2 border-black rounded-lg bg-white hover:bg-[#FFDE00]"
              data-testid={`mobile-nav-${l.id}`}
            >
              {l.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
};
