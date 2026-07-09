import { useState } from "react";
import { FAQS } from "../data";
import { Compass, HelpCircle, ChevronRight, HelpCircle as HelpIcon, ArrowRight } from "lucide-react";

interface FAQProps {
  onNavigateToQuote: () => void;
}

export default function FAQ({ onNavigateToQuote }: FAQProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section id="faqs" className="py-10 md:py-14 bg-bento-bg">
      <div className="max-w-4xl mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight uppercase">
            FAQs
          </h2>
          <div className="w-16 h-[3px] bg-gold mx-auto" />
          <p className="text-zinc-900 text-sm sm:text-base leading-relaxed font-extrabold max-w-2xl mx-auto">
            We believe in straightforward, honest answers. We're a family-run outfit, so there are no desk-bound reps here—we'll answer your questions directly, clear and square.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div 
                key={faq.id}
                className={`border rounded-3xl transition-all duration-300 ${
                  isExpanded ? "bg-white border-zinc-200 shadow-md ring-1 ring-gold/10" : "bg-white/80 border-zinc-250 border-zinc-200 hover:border-zinc-300"
                }`}
                id={`faq_item_${faq.id}`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none"
                  id={`faq_trigger_${faq.id}`}
                >
                  <span className="font-display font-black text-zinc-900 text-sm sm:text-base leading-snug uppercase">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                    isExpanded ? "rotate-90 bg-gold/15 text-zinc-900 border-gold/20" : "bg-zinc-50 border-zinc-200 text-zinc-950"
                  }`}>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>

                {/* Secret content */}
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    isExpanded ? "max-h-[300px] border-t border-zinc-100" : "max-h-0"
                  }`}
                >
                  <p className="p-6 text-zinc-950 text-xs sm:text-sm leading-relaxed font-bold">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer reassurance banner in Bento format */}
        <div className="mt-14 p-8 rounded-[2.5rem] bg-white border border-zinc-200/80 flex flex-col md:flex-row gap-6 items-center justify-between shadow-sm relative overflow-hidden group">
          {/* Huge Custom Hammer SVG using emerald green with big transition and transparency */}
          <div className="absolute -right-8 -bottom-12 w-44 h-44 text-emerald-500/[0.03] transition-all duration-700 ease-out group-hover:scale-125 group-hover:rotate-12 group-hover:text-emerald-500/[0.08] z-0 pointer-events-none select-none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M14.5 2L22 9.5m-7.5-7.5l-2.5 2.5 4 4 2.5-2.5m-6.5-6.5C11 5 10 7.5 11 9l-9 9v4h4l9-9c1.5 1 4 0 5-1" fill="currentColor" fillOpacity="0.1" />
              <path d="M18 10L14 6" />
            </svg>
          </div>

          <div className="flex gap-4 text-left items-start max-w-lg relative z-10">
            <div className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 border border-gold/15 animate-pulse">
              <Compass className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-display font-black text-sm uppercase tracking-tight text-zinc-900 leading-tight">Have a custom query we haven't touched on?</h4>
              <p className="text-xs text-zinc-950 font-bold leading-relaxed font-sans">
                No worries at all! Just schedule a brief virtual chat or write customized fields in our booking form, and we'll reply shortly.
              </p>
            </div>
          </div>
          
          <button
            onClick={onNavigateToQuote}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 font-black text-[10px] tracking-widest uppercase bg-zinc-900 text-white hover:bg-gold hover:text-zinc-950 py-4.5 px-6 rounded-full cursor-pointer transition-all active:scale-95 duration-200 shadow-md relative z-10"
            id="faq_btn_connect_quote"
          >
            <span>Ask direct question</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
