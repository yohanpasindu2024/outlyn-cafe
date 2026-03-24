"use client";

import { Coffee, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-black/80 backdrop-blur-xl border-b border-white/5 animate-in fade-in slide-in-from-top duration-700"
    >
      <div className="flex items-center gap-2 cursor-pointer">
        <Coffee className="w-8 h-8 text-amber-500" />
        <span className="text-2xl font-bold bg-linear-to-r from-amber-200 to-amber-600 bg-clip-text text-transparent">
          Outlyn
        </span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
        <a href="#hero" className="hover:text-amber-400 transition-colors">HOME</a>
        <a href="#menu" className="hover:text-amber-400 transition-colors">MENU</a>
        <a href="#gallery" className="hover:text-amber-400 transition-colors">GALLERY</a>
        <a 
          href="#order"
          className="px-5 py-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white transition-all shadow-lg shadow-amber-500/20"
        >
          ORDER NOW
        </a>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 top-[72px] bg-black/95 backdrop-blur-3xl z-40 transition-all duration-300 md:hidden flex flex-col items-center pt-12 gap-8 text-lg font-medium tracking-wider ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-y-4"
        }`}
      >
        <a href="#hero" className="text-neutral-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>HOME</a>
        <a href="#menu" className="text-neutral-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>MENU</a>
        <a href="#gallery" className="text-neutral-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>GALLERY</a>
        <a 
          href="#order"
          onClick={() => setIsOpen(false)}
          className="mt-4 px-8 py-3 rounded-full bg-amber-600 text-white shadow-lg shadow-amber-500/20"
        >
          ORDER NOW
        </a>
      </div>
    </nav>
  );
}
