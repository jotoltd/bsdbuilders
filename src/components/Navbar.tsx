import { useState, useEffect } from "react";
import { Phone, Mail, Clock, Menu, X, Hammer, Compass, Award } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Past Work" },
    { id: "quote-booking", label: "Free Quote" },
    { id: "faqs", label: "FAQs" }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="w-full relative z-50 bg-white">
      {/* Top bar */}
      <div 
        className="bg-zinc-950 text-gold text-xs px-4 md:px-12 py-2.5 flex flex-wrap justify-between items-center gap-3 border-b border-zinc-90 w-full"
      >
        <div className="flex items-center gap-4 text-zinc-300 font-mono text-[11px]">
          <a href="tel:07951554288" className="hover:text-gold flex items-center gap-1.5 transition-colors">
            <Phone className="w-3.5 h-3.5 text-gold" />
            <span>07951 554 288</span>
          </a>
          <span className="hidden sm:inline text-zinc-800">|</span>
          <a href="mailto:ian.walker1@hotmail.co.uk" className="hover:text-gold flex items-center gap-1.5 transition-colors">
            <Mail className="w-3.5 h-3.5 text-gold" />
            <span>ian.walker1@hotmail.co.uk</span>
          </a>
        </div>
        <div className="flex items-center gap-4 text-zinc-300 text-[11px]">
          <span className="flex items-center gap-1.5 font-mono text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-gold" />
            <span>Call us anytime: 8am – 5pm</span>
          </span>
        </div>
      </div>

      {/* Main header */}
      <header
        className="w-full px-4 md:px-12 py-5 flex justify-between items-center border-b border-zinc-200/50"
      >
        {/* Logo */}
        <div 
          onClick={() => handleItemClick("hero")}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav_logo"
        >
          <div className="w-11 h-11 bg-zinc-900 text-white rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 border border-zinc-800">
            <span className="text-white font-black text-2xl tracking-tighter">B.</span>
          </div>
          <div className="leading-none">
            <h1 className="font-display font-black text-xl leading-none text-zinc-900 tracking-tight uppercase flex items-baseline">
              BSD BUILDERS
            </h1>
            <p className="text-[8px] font-sans tracking-[0.25em] text-zinc-500 uppercase leading-none font-bold mt-1">
              THE ARCHITECTURE OF QUALITY
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleItemClick(item.id)}
                className="group font-black text-[11px] uppercase tracking-[0.15em] transition-all duration-200 text-black relative py-1.5"
                id={`nav_btn_${item.id}`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-full h-[3px] rounded-full transition-transform duration-200 origin-left ${
                  activeSection === item.id 
                    ? "bg-emerald-500 scale-x-100" 
                    : "bg-emerald-500 scale-x-0 group-hover:scale-x-100"
                }`} />
              </button>
            </li>
          ))}
        </ul>

        {/* Action Button & Menu Icon */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleItemClick("quote-booking")}
            className="hidden sm:inline-flex items-center justify-center font-black text-[10px] tracking-widest uppercase bg-emerald-600 text-white hover:bg-emerald-500 active:scale-95 transition-all duration-200 px-7 py-3.5 rounded-full shadow-lg border border-transparent font-sans green-strobe-button"
            id="nav_btn_get_quote"
          >
            Get Free Quote
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-850 hover:text-gold transition-colors focus:outline-none focus:ring-2 focus:ring-gold/20 rounded-md"
            aria-label="Toggle navigation menu"
            id="nav_hamburger"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer (Glass overlay) */}
      <div
        className={`fixed inset-0 z-40 md:hidden bg-zinc-950/45 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed inset-y-0 right-0 w-[280px] max-w-full bg-white shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out z-50 md:hidden border-l border-zinc-100 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-6">
          <div className="border-b border-zinc-100 pb-4 flex justify-between items-center">
            <h3 className="font-mono text-xs tracking-widest text-zinc-400 uppercase font-semibold">
              Site Navigation
            </h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-zinc-100 rounded-lg text-zinc-500 hover:text-zinc-950 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleItemClick(item.id)}
                  className="group w-full text-left font-display font-black text-sm tracking-widest uppercase py-1.5 text-black"
                  id={`nav_mobile_btn_${item.id}`}
                >
                  <span className="relative inline-block">
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 w-full h-[3px] rounded-full transition-transform duration-200 origin-left ${
                      activeSection === item.id 
                        ? "bg-emerald-500 scale-x-100" 
                        : "bg-emerald-500 scale-x-0 group-hover:scale-x-100"
                    }`} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 border-t border-zinc-100 pt-6">
          <div className="space-y-2.5">
            <a 
              href="tel:07951554288" 
              className="flex items-center gap-3 text-zinc-700 hover:text-gold font-mono text-xs"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>07951 554 288</span>
            </a>
            <a 
              href="mailto:ian.walker1@hotmail.co.uk" 
              className="flex items-center gap-3 text-zinc-700 hover:text-gold font-mono text-xs"
            >
              <Mail className="w-4 h-4 text-gold" />
              <span>ian.walker1@hotmail.co.uk</span>
            </a>
          </div>

          <button
            onClick={() => handleItemClick("quote-booking")}
            className="w-full items-center justify-center text-center font-bold text-[10px] tracking-widest uppercase bg-zinc-900 text-white py-4 rounded-full hover:bg-gold hover:text-zinc-950 active:scale-95 transition-all duration-200"
            id="nav_mobile_btn_get_quote"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
