import { useState } from "react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { Clock, Hammer, ArrowRight, X, CheckCircle } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleOpenDetail = (service: Service) => {
    setSelectedService(service);
  };

  const handleCloseDetail = () => {
    setSelectedService(null);
  };

  const handleBookWithService = (serviceId: string) => {
    onSelectService(serviceId);
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-12 md:py-20 bg-bento-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight uppercase">
            WHAT WE CAN DO
          </h2>
          <div className="w-16 h-[3px] bg-gold mx-auto" />
          <p className="text-zinc-950 text-sm sm:text-base leading-relaxed font-extrabold max-w-2xl mx-auto">
            We're a close-knit family team handling structural alterations, loft extensions, and quality brickwork across Yorkshire with real pride. No fuss, just honest standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="group flex flex-col justify-between bg-white border-2 border-zinc-200/80 rounded-[2.5rem] overflow-hidden hover:border-gold/50 hover:shadow-2xl transition-all duration-300 pointer-events-auto relative"
              id={`service_card_${service.id}`}
            >
              {/* Media Block */}
              <div className="h-52 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-transparent opacity-95" />
                <div className="absolute bottom-5 left-6 text-white text-left">
                  <span className="font-display font-black text-2xl tracking-tight uppercase">{service.title}</span>
                </div>
              </div>

              {/* Text Block */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-zinc-950 text-xs sm:text-sm leading-relaxed mb-5 font-bold text-left">
                    {service.shortDescription}
                  </p>
                  
                  {/* Highlights Bullet List */}
                  <ul className="space-y-3.5 border-t border-zinc-150 pt-5">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-zinc-950 text-xs text-left font-extrabold">
                        <CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}

          {/* 6th Card - Project in Mind CTA */}
          <div 
            className="group flex flex-col justify-between bg-zinc-950 border-2 border-zinc-900 rounded-[2.5rem] overflow-hidden hover:border-gold/50 hover:shadow-2xl transition-all duration-300 pointer-events-auto relative text-white"
            id="service_card_cta_project"
          >
            {/* Media Block */}
            <div className="h-52 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80" 
                alt="Got a Project in Mind?"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              <div className="absolute bottom-5 left-6 text-white text-left">
                <span className="font-mono text-gold text-[10px] tracking-widest font-extrabold uppercase block mb-1">
                  Get in Touch
                </span>
                <span className="font-display font-black text-2xl tracking-tight uppercase">GOT A PROJECT?</span>
              </div>
            </div>

            {/* Content block */}
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-semibold text-left">
                  Have a custom rear house extension, luxury bespoke loft dormer conversion, or structural alterations in mind? Our master Yorkshire contractor team is ready to advise.
                </p>
                
                {/* CTA Action Stack */}
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href="tel:07951554288"
                    className="w-full inline-flex items-center justify-between font-black text-[10px] tracking-widest uppercase bg-gold text-zinc-950 hover:bg-white active:scale-95 transition-all duration-200 px-5 py-3.5 rounded-2xl shadow-sm text-left font-sans cursor-pointer"
                    id="cta_card_call_btn"
                  >
                    <span>📞 CALL 07951 554 288</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => onSelectService("custom")}
                    className="w-full inline-flex items-center justify-between font-black text-[10px] tracking-widest uppercase bg-zinc-900 border border-zinc-850 text-white hover:text-gold hover:border-gold/30 active:scale-95 transition-all duration-200 px-5 py-3.5 rounded-2xl text-left font-sans cursor-pointer"
                    id="cta_card_quote_btn"
                  >
                    <span>📋 GET A FREE QUOTE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Informational reassurance banner in Bento format */}
        <div className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-zinc-950 text-white text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-2xl relative overflow-hidden border border-zinc-900 group">
          {/* Huge Custom Levels/Ruler/Tools SVG using the brand emerald green with big transition and transparency */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 text-emerald-500/[0.04] transition-all duration-700 ease-out group-hover:scale-120 group-hover:rotate-12 group-hover:text-emerald-500/[0.08] z-0 pointer-events-none select-none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor" fillOpacity="0.05" />
              <circle cx="12" cy="12" r="3" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="12" y1="9" x2="12" y2="15" />
            </svg>
          </div>
          <div className="md:col-span-8 space-y-3 relative z-10">
            <h3 className="font-display font-black text-xl uppercase tracking-tight text-emerald-600">
              Need custom building specifications?
            </h3>
            <p className="text-sm text-white font-bold">
              We frequently handle multi-disciplinary structural works, custom garden structures, complex load removals, and commercial developments not listed here. Just drop us an inquiry details!
            </p>
          </div>
          <div className="md:col-span-4 text-left md:text-right relative z-10">
            <button
              onClick={() => onSelectService("custom")}
              className="inline-flex items-center justify-center font-black text-[10px] tracking-widest uppercase bg-gold text-zinc-950 hover:bg-gold-hover active:scale-95 transition-all duration-200 px-7 py-4 rounded-full shadow-lg"
              id="services_reassurance_cta"
            >
              Discuss Custom Spec
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal in Bento layout */}
      {selectedService && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-md transition-opacity duration-300"
          id="service_modal"
        >
          {/* Box container */}
          <div className="relative w-full max-w-2xl bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-zinc-100 flex flex-col justify-between max-h-[90vh]">
            
            {/* Header image overlay */}
            <div className="h-56 relative shrink-0">
              <img 
                src={selectedService.image} 
                alt={selectedService.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-90" />
              
              <button
                onClick={handleCloseDetail}
                className="absolute top-6 right-6 bg-zinc-950/50 hover:bg-black text-white p-2.5 rounded-full cursor-pointer transition-colors border border-white/10"
                aria-label="Close details"
                id="service_modal_close_btn"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-6 left-8 text-white text-left">
                <span className="font-mono text-[9px] text-gold uppercase tracking-widest font-black block mb-1">
                  Scope deep-dive
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Scrollable details */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-left">
              <div className="space-y-2">
                <h4 className="font-display font-black text-[11px] tracking-widest uppercase text-zinc-950">Description</h4>
                <p className="text-zinc-950 text-sm leading-relaxed font-extrabold">
                  {selectedService.longDescription}
                </p>
              </div>

              {/* Features bullets */}
              <div className="space-y-3">
                <h4 className="font-display font-black text-[11px] tracking-widest uppercase text-zinc-950">Key deliverables include:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-zinc-950 text-xs font-bold">
                      <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Estimate line */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-zinc-950 text-[9px] uppercase font-mono tracking-widest font-extrabold">Estimated lead time</span>
                    <span className="block text-zinc-800 text-xs font-black uppercase font-mono">{selectedService.estDuration}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-900/10 text-zinc-800 flex items-center justify-center">
                    <Hammer className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-zinc-950 text-[9px] uppercase font-mono tracking-widest font-extrabold">Quality assurance</span>
                    <span className="block text-zinc-800 text-xs font-black uppercase font-mono">10-Year Guarantee</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky bottom checkout action */}
            <div className="p-6 bg-zinc-50 border-t border-zinc-150 flex flex-wrap gap-4 items-center justify-between shrink-0">
              <span className="text-zinc-950 text-xs font-black text-left">Interested in a bespoke quotation for this service?</span>
              <button
                onClick={() => handleBookWithService(selectedService.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center font-black text-[10px] tracking-widest uppercase bg-zinc-900 text-white hover:bg-gold hover:text-zinc-950 active:scale-95 transition-all duration-200 px-6 py-3.5 rounded-full"
                id="service_modal_book_btn"
              >
                Inquire About Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
