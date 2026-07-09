import { useState } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { MapPin, Calendar, Clock, Layers, ArrowRight, Check, X } from "lucide-react";

export default function Portfolio() {
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-10 md:py-14 bg-bento-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight uppercase">
            PAST WORK
          </h2>
          <div className="w-16 h-[3px] bg-gold mx-auto" />
          <p className="text-zinc-950 text-sm sm:text-base leading-relaxed font-extrabold max-w-2xl mx-auto">
            Take a look at a few of our completed jobs across Yorkshire. We treat every home as if it were our own, making sure every brick and timber is put together properly.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between bg-white border border-zinc-200 rounded-[2.5rem] overflow-hidden hover:shadow-xl transition-all duration-300 pointer-events-auto"
              id={`project_card_${project.id}`}
            >
              {/* Image Block */}
              <div className="h-56 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Block */}
              <div className="p-6 md:p-8 flex-grow flex flex-col text-left space-y-6 relative overflow-hidden">
                {/* Huge Custom Trowel SVG using the brand emerald green with big transition and transparency */}
                <div className="absolute -right-6 -bottom-6 w-32 h-32 text-emerald-500/[0.03] transition-all duration-700 ease-out group-hover:scale-125 group-hover:-rotate-12 group-hover:text-emerald-500/[0.08] z-0 pointer-events-none select-none">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <path d="M14 14l6 6M12 12l2 2" strokeWidth="1.6" />
                    <path d="M3 13.5l10.5-10.5 4 4L7 17.5H3v-4z" fill="currentColor" fillOpacity="0.1" />
                  </svg>
                </div>

                <div className="space-y-3 relative z-10">
                  <h3 className="font-display font-black text-xl text-zinc-900 leading-tight uppercase">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-950 text-xs sm:text-sm leading-relaxed line-clamp-3 font-extrabold">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Project Expansion Details Drawer in Bento layout */}
        {expandedProject && (
          <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-md transition-opacity duration-300"
            id="portfolio_modal"
          >
            <div className="relative w-full max-w-2xl bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-zinc-100 flex flex-col justify-between max-h-[88vh]">
              {/* Media banner */}
              <div className="h-52 relative shrink-0">
                <img
                  src={expandedProject.image}
                  alt={expandedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent opacity-90" />
                
                <button
                  onClick={() => setExpandedProject(null)}
                  className="absolute top-6 right-6 bg-zinc-950/50 hover:bg-black text-white p-2.5 rounded-full cursor-pointer transition-colors border border-white/10"
                  aria-label="Close project specs"
                  id="portfolio_modal_close_btn"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-6 left-8 text-white text-left">
                  <span className="font-mono text-[9px] text-gold uppercase tracking-widest font-black block mb-1">
                    {expandedProject.categoryLabel} Spec Outline
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight uppercase">
                    {expandedProject.title}
                  </h3>
                </div>
              </div>

              {/* Scope scrolling lists */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-left">
                {/* Location row */}
                <div className="flex flex-wrap items-center gap-5 text-[10px] uppercase font-bold text-zinc-400 font-mono border-b border-zinc-100 pb-4">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Location: {expandedProject.location}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span>Completion: {expandedProject.completionYear}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>Duration: {expandedProject.details.duration}</span>
                  </span>
                </div>

                {/* Subheading descriptions */}
                <div className="space-y-1.5">
                  <h4 className="font-display font-black text-[11px] tracking-widest uppercase text-zinc-400">Background & Core Objectives</h4>
                  <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed font-medium">
                    {expandedProject.description}
                  </p>
                </div>

                {/* Scope items / Materials bullet lists */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2.5">
                    <h5 className="font-display font-black text-[11px] tracking-wider uppercase text-zinc-900">Structural scope of works</h5>
                    <ul className="space-y-2">
                      {expandedProject.details.scope.map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-zinc-600 text-xs font-medium">
                          <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h5 className="font-display font-black text-[11px] tracking-wider uppercase text-zinc-900">Materials employed</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {expandedProject.details.materials.map((m, idx) => (
                        <span 
                          key={idx} 
                          className="inline-block px-3 py-1.5 text-[9.5px] font-mono font-bold uppercase text-zinc-600 bg-zinc-50 rounded-full border border-zinc-200"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Sticky bottom close */}
              <div className="p-6 bg-zinc-50 border-t border-zinc-150 text-right shrink-0">
                <button
                  onClick={() => setExpandedProject(null)}
                  className="inline-flex justify-center items-center font-black text-[11px] tracking-widest uppercase bg-zinc-900 text-white hover:bg-gold hover:text-zinc-950 px-6 py-3.5 rounded-full cursor-pointer transition-all active:scale-95 duration-200"
                  id="portfolio_modal_footer_close"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
