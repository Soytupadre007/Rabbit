import React from "react";
import { Wifi, Heart } from "lucide-react";

export const Footer = () => (
  <footer
    className="bg-[#FFDE00] border-t-4 border-black py-12 px-4 sm:px-8"
    data-testid="footer"
  >
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-black border-4 border-black rounded-lg flex items-center justify-center">
              <Wifi className="w-5 h-5 text-[#FFDE00]" strokeWidth={3} />
            </div>
            <span className="font-bebas text-3xl text-black leading-none">
              INTER<span className="text-[#EF4444]">MAN</span>
            </span>
          </div>
          <p className="font-outfit font-medium text-black/80">
            Internet Manzanillo. Conectándote al mundo desde 2010.
          </p>
        </div>
        <div>
          <h4 className="font-bebas text-2xl mb-3 text-black">ENLACES</h4>
          <ul className="space-y-1 font-outfit font-bold text-black/85">
            <li><a href="#inicio" className="hover:text-[#EF4444]">Inicio</a></li>
            <li><a href="#planes" className="hover:text-[#EF4444]">Planes</a></li>
            <li><a href="#cobertura" className="hover:text-[#EF4444]">Cobertura</a></li>
            <li><a href="#contacto" className="hover:text-[#EF4444]">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bebas text-2xl mb-3 text-black">CONTACTO</h4>
          <ul className="space-y-1 font-outfit font-bold text-black/85">
            <li>📞 (314) 121 4165</li>
            <li>📍 Manzanillo, Colima</li>
            <li>🕐 Lun - Dom · 8am - 10pm</li>
          </ul>
        </div>
      </div>
      <div className="border-t-4 border-black pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="font-outfit text-sm font-bold text-black/70">
          © {new Date().getFullYear()} Interman · Internet Manzanillo · Todos los derechos reservados
        </p>
        <p className="font-outfit text-sm font-bold text-black/70 flex items-center gap-1">
          Hecho con <Heart className="w-4 h-4 text-[#EF4444]" fill="currentColor" /> en Manzanillo
        </p>
      </div>
    </div>
  </footer>
);
