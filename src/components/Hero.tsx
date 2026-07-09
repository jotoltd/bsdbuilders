import { useState, useEffect } from "react";
import { Hammer, ArrowRight, ShieldAlert, Sparkles, Phone } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const phoneText = "07951 554288";
  const [typedPhone, setTypedPhone] = useState("");

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timer: NodeJS.Timeout;

    const tick = () => {
      const fullText = phoneText;
      if (!isDeleting) {
        setTypedPhone(fullText.substring(0, index + 1));
        index++;
        if (index === fullText.length) {
          timer = setTimeout(() => {
            isDeleting = true;
            tick();
          }, 3500); // Wait 3.5 seconds before deleting
          return;
        }
      } else {
        setTypedPhone(fullText.substring(0, index - 1));
        index--;
        if (index === 0) {
          isDeleting = false;
          timer = setTimeout(tick, 600); // Pause before re-typing
          return;
        }
      }
      timer = setTimeout(tick, isDeleting ? 40 : 100);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  const [coveragePostcode, setCoveragePostcode] = useState("");
  const [coverageResult, setCoverageResult] = useState<boolean | null>(null);

  const handleCheckCoverage = () => {
    const trimmed = coveragePostcode.trim().toLowerCase();
    if (!trimmed) {
      setCoverageResult(null);
      return;
    }
    if (trimmed.startsWith("ls")) {
      setCoverageResult(true);
    } else {
      setCoverageResult(false);
    }
  };

  return (
    <section 
      id="hero" 
      className="relative pt-4 pb-10 md:pt-8 md:pb-14 bg-bento-bg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10 w-full">
        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Giant Black Bento Box (col-span-8) */}
          <div className="lg:col-span-8 bg-zinc-950 rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[500px] group">
            {/* Background Graphic & Cover Image scoped inside the bento tile */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80" 
                alt="BSD Builders active premium construction work site scaffolding" 
                className="w-full h-full object-cover object-center opacity-20 transition-all duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
                id="hero_bg_image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
              
              {/* Huge Custom Trowel SVG graphic using the brand emerald-500 color with big transition and transparency */}
              <div className="absolute -right-12 -top-12 w-80 h-80 text-emerald-500/[0.04] transition-all duration-700 ease-out group-hover:scale-115 group-hover:-rotate-12 group-hover:text-emerald-500/[0.08]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                  <path d="M14 14l6 6M12 12l2 2" strokeWidth="1.6" />
                  <path d="M3 13.5l10.5-10.5 4 4L7 17.5H3v-4z" fill="currentColor" fillOpacity="0.1" />
                </svg>
              </div>
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-end gap-12 pt-12">
              {/* Main Text Content */}
              <div className="space-y-5 text-left">
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.0] sm:leading-[0.9] uppercase">
                  BUILDING QUALITY HOMES<br />
                  <span className="text-gold">IN YORKSHIRE FOR OVER </span>
                  <span className="relative inline-block text-white">
                    35 YEARS
                    <span className="absolute bottom-[-4px] left-0 w-full h-[3px] bg-gold transform -skew-x-[20deg] rounded-full" />
                    <span className="absolute bottom-[-10px] left-[2px] w-[98%] h-[3px] bg-gold transform -skew-x-[20deg] rounded-full" />
                  </span>
                </h2>
                
                <p className="text-zinc-100 text-base sm:text-lg leading-relaxed max-w-2xl font-bold">
                  We're a proper, family-run Yorkshire outfit. Our master bricklayer, Ian, oversees every single job himself and is right there on site laying the bricks.
                </p>

                <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed max-w-xl font-semibold">
                  Building Site Developments cater for all aspects within the building trade. With so many companies offering standard services, choosing the right partner isn't easy.
                </p>

                <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed max-w-xl font-semibold">
                  At BSD Builders, our years of physical building knowledge means you get a straightforward, high-spec job done right—no cut corners, just proper Yorkshire quality.
                </p>

                {/* Pill Bento Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    onClick={() => onNavigate("quote-booking")}
                    className="group inline-flex items-center justify-center gap-2 text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all duration-200 px-7 py-4 rounded-full font-black text-[10px] tracking-widest uppercase shadow-lg shadow-emerald-500/10 cursor-pointer font-sans green-strobe-button"
                    id="hero_btn_calc"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-white" />
                  </button>
                  <a
                    href="tel:07951554288"
                    className="inline-flex items-center justify-center gap-2 text-white bg-zinc-900 border border-zinc-850 hover:border-gold/30 hover:bg-zinc-800 active:scale-95 transition-all duration-200 px-6 py-4 rounded-full font-black text-[10px] tracking-widest uppercase cursor-pointer font-sans"
                    id="hero_btn_call"
                  >
                    <Phone className="w-4 h-4 text-gold shrink-0" />
                    <span>Call us</span>
                  </a>
                  <a
                    href="https://wa.me/447951554288"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-white bg-emerald-650 hover:bg-emerald-600 bg-emerald-600/90 border border-emerald-500/20 active:scale-95 transition-all duration-200 px-6 py-4 rounded-full font-black text-[10px] tracking-widest uppercase cursor-pointer font-sans"
                    id="hero_btn_whatsapp"
                  >
                    <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.4.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.344 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.63-1.023-5.101-2.887-6.967C16.58 1.92 14.11 1.916 12.002 1.916 6.564 1.916 2.14 6.338 2.138 11.77c0 1.71.452 3.38 1.309 4.854L2.43 21.14l4.521-1.186zM17.447 14.4c-.3-.15-1.775-.875-2.05-.975-.274-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.492-.893-.797-1.496-1.78-1.67-2.08-.175-.3-.018-.462.132-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C9.8 9.325 9.175 7.7 8.9 7.025c-.268-.644-.54-.556-.74-.566-.19-.01-.41-.01-.62-.01-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.63 0 1.55 1.13 3.05 1.28 3.25.16.2 2.22 3.39 5.39 4.75.753.324 1.343.518 1.8.662.753.24 1.44.206 1.98.125.6-.09 1.775-.725 2.025-1.425.25-.7.25-1.3 1.175-1.425c-.075-.025-.225-.075-.525-.225z"/>
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bento Column Stack (col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Theme Metric Card 1: Gold Pill (07951 554288) */}
            <a 
              href="tel:07951554288"
              className="bg-gold rounded-[2.5rem] p-8 flex flex-col justify-center gap-2.5 text-zinc-950 shadow-lg min-h-[180px] text-left relative group overflow-hidden active:scale-98 transition-all duration-200 cursor-pointer"
            >
              {/* Huge Custom Hammer SVG using emerald green with big transition and transparency */}
              <div className="absolute -right-8 -bottom-12 w-40 h-40 text-emerald-800/[0.08] transition-all duration-700 ease-out group-hover:scale-125 group-hover:rotate-12 group-hover:text-emerald-900/[0.14] z-0 pointer-events-none select-none">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                  <path d="M14.5 2L22 9.5m-7.5-7.5l-2.5 2.5 4 4 2.5-2.5m-6.5-6.5C11 5 10 7.5 11 9l-9 9v4h4l9-9c1.5 1 4 0 5-1" fill="currentColor" fillOpacity="0.1" />
                  <path d="M18 10L14 6" />
                </svg>
              </div>
              
              <div className="flex items-center gap-3 relative z-10 font-mono">
                <Phone className="w-5 h-5 text-zinc-950/80 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 shrink-0 bg-transparent" strokeWidth={1.5} />
                <span className="text-2xl sm:text-3xl font-display font-black tracking-tight leading-none transition-transform duration-300 group-hover:scale-105 inline-block origin-left whitespace-nowrap">
                  {typedPhone || phoneText}
                  <span className="text-zinc-950/70 inline-block animate-pulse ml-0.5 leading-none select-none">|</span>
                </span>
              </div>

              <div className="relative z-10 pl-8">
                <span className="text-[10px] uppercase font-black tracking-widest text-zinc-950/80 block">Call Us For a Proper Chat</span>
              </div>
            </a>

            {/* Theme Block 2: Area Coverage Checker */}
            <div className="bg-white border border-zinc-200 rounded-[2.5rem] p-6 flex flex-col justify-between shadow-sm min-h-[300px] text-left relative overflow-hidden group">
              {/* Huge Custom Level SVG using emerald green with big transition and transparency */}
              <div className="absolute -right-8 -bottom-8 w-44 h-44 text-emerald-600/[0.05] transition-all duration-700 ease-out group-hover:scale-115 group-hover:rotate-6 group-hover:text-emerald-600/[0.1] z-0 pointer-events-none select-none">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                  <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor" fillOpacity="0.05" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                  <line x1="12" y1="9" x2="12" y2="15" />
                </svg>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900 font-mono block">
                    Area Coverage Checker
                  </span>
                </div>
                
                <p className="text-xs sm:text-sm leading-relaxed font-bold text-zinc-800">
                  We exclusively service Leeds (LS) postcode areas. Enter your postcode to verify coverage:
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. LS15"
                    value={coveragePostcode}
                    onChange={(e) => {
                      setCoveragePostcode(e.target.value);
                      setCoverageResult(null);
                    }}
                    className="flex-1 min-w-0 px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleCheckCoverage();
                      }
                    }}
                    id="area_postcode_checker_input"
                  />
                  <button
                    type="button"
                    onClick={handleCheckCoverage}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[10px] tracking-widest uppercase px-4 rounded-xl transition-all border border-emerald-650 active:scale-95 whitespace-nowrap cursor-pointer"
                  >
                    Check
                  </button>
                </div>

                {coverageResult !== null && (
                  <div className={`p-3 rounded-xl border text-[11px] font-black transition-all ${
                    coverageResult 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
                      : "bg-red-50 border-red-200 text-red-800"
                  }`}>
                    {coverageResult ? (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                        <span>Leeds covered! ({coveragePostcode.trim().toUpperCase().split(" ")[0]})</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span>We don't cover this area yet.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Extra Mini Metrics Bar */}
              <div className="flex justify-between items-center bg-zinc-50 border border-zinc-100 p-3 rounded-2xl mt-4">
                <div className="text-center flex-1">
                  <p className="text-sm font-black text-zinc-900 leading-none">380+</p>
                  <p className="text-[8px] font-black uppercase text-zinc-950 tracking-tight mt-1">Builds</p>
                </div>
                <div className="w-[1px] h-6 bg-zinc-200" />
                <div className="text-center flex-1">
                  <p className="text-sm font-black text-zinc-900 leading-none">10 YR</p>
                  <p className="text-[8px] font-black uppercase text-zinc-950 tracking-tight mt-1">Guar.</p>
                </div>
                <div className="w-[1px] h-6 bg-zinc-200" />
                <div className="text-center flex-1">
                  <p className="text-sm font-black text-zinc-900 leading-none">£5M</p>
                  <p className="text-[8px] font-black uppercase text-zinc-950 tracking-tight mt-1">Insured</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
