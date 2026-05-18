import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

import { Navbar } from "@/components/Navbar";
import { MarqueeTicker } from "@/components/Marquee";
import { MarqueeYellow } from "@/components/MarqueeYellow";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Plans } from "@/components/Plans";
import { Equipment } from "@/components/Equipment";
import { Coverage } from "@/components/Coverage";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const Home = () => (
  <main className="bg-white" data-testid="home-page">
    <Navbar />
    <Hero />
    <MarqueeTicker />
    <Benefits />
    <Plans />
    <MarqueeYellow />
    <Equipment />
    <Coverage />
    <Contact />
    <Footer />
    <FloatingWhatsApp />
  </main>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
