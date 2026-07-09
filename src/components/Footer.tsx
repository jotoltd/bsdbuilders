import { useState, FormEvent } from "react";
import { Mail, Phone, Clock, Hammer, ArrowRight, Compass, Check, AlertCircle } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [emailSub, setEmailSub] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim() || !emailSub.includes("@")) return;
    
    // Simulate signup successful
    setSubmitted(true);
    setTimeout(() => {
      setEmailSub("");
    }, 4500);
  };

  return (
    <footer className="bg-zinc-950 text-white text-sm border-t border-zinc-900 pt-16 pb-12 font-sans font-medium">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand details with mini-logo */}
        <div className="md:col-span-4 space-y-5 text-left">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate("hero")} id="footer_logo_btn">
            <div className="w-9 h-9 bg-gold text-zinc-950 rounded-full flex items-center justify-center font-black shadow shadow-gold/10">
              <Hammer className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-display font-black text-white text-base leading-none tracking-tight">BSD BUILDERS</h3>
              <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-gold font-bold block mt-1">Premium Contracting</span>
            </div>
          </div>
          
          <p className="text-white text-xs leading-relaxed max-w-xs font-sans">
            Premium domestic developments, rear house extensions, structural refurbishments, and master attic dormer conversions. Dedicated to high-spec finishes and structural integrity.
          </p>

          <p className="text-white text-[11px] leading-relaxed max-w-xs">
            © {new Date().getFullYear()} BSD Builders. All Rights Reserved. Fully backed by a 10-Year structural guarantee.
          </p>
        </div>

        {/* Dynamic page index links */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="font-mono text-[9px] font-black uppercase tracking-widest text-gold font-extrabold">Navigation</h4>
          <ul className="space-y-2.5 text-xs">
            {[
              { id: "hero", label: "Home" },
              { id: "services", label: "What We Can Do" },
              { id: "portfolio", label: "Past Work" },
              { id: "quote-booking", label: "Free Quote" },
              { id: "faqs", label: "Queries FAQ" }
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigate(link.id)}
                  className="hover:text-gold transition-colors text-white cursor-pointer text-left font-semibold"
                  id={`footer_lnk_${link.id}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Direct Contact points */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="font-mono text-[9px] font-black uppercase tracking-widest text-gold font-extrabold">Contact Desk</h4>
          
          <div className="space-y-3.5 text-xs text-white">
            <a 
              href="tel:07951554288" 
              className="flex items-center gap-2.5 hover:text-gold transition-colors font-mono font-semibold"
            >
              <Phone className="w-4 h-4 text-gold animate-pulse" />
              <span>07951 554 288</span>
            </a>
            <a 
              href="https://wa.me/447951554288" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors font-mono font-semibold text-white"
            >
              <svg className="w-4 h-4 fill-emerald-500 shrink-0" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.4.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.344 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.63-1.023-5.101-2.887-6.967C16.58 1.92 14.11 1.916 12.002 1.916 6.564 1.916 2.14 6.338 2.138 11.77c0 1.71.452 3.38 1.309 4.854L2.43 21.14l4.521-1.186zM17.447 14.4c-.3-.15-1.775-.875-2.05-.975-.274-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.492-.893-.797-1.496-1.78-1.67-2.08-.175-.3-.018-.462.132-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C9.8 9.325 9.175 7.7 8.9 7.025c-.268-.644-.54-.556-.74-.566-.19-.01-.41-.01-.62-.01-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.63 0 1.55 1.13 3.05 1.28 3.25.16.2 2.22 3.39 5.39 4.75.753.324 1.343.518 1.8.662.753.24 1.44.206 1.98.125.6-.09 1.775-.725 2.025-1.425.25-.7.25-1.3 1.175-1.425c-.075-.025-.225-.075-.525-.225z"/>
              </svg>
              <span>WhatsApp Chat</span>
            </a>
            <a 
              href="mailto:ian.walker1@hotmail.co.uk" 
              className="flex items-center gap-2.5 hover:text-gold transition-colors font-mono font-semibold text-white"
            >
              <Mail className="w-4 h-4 text-gold" />
              <span>ian.walker1@hotmail.co.uk</span>
            </a>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span className="block leading-relaxed">Call anytime: 8am – 5pm</span>
                <span className="block text-[10px] text-gold font-bold mt-0.5">Emergency contacts handled with care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter dynamic block */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="font-mono text-[9px] font-black uppercase tracking-widest text-gold font-extrabold">Newsletter Guild</h4>
          <p className="text-white text-xs leading-relaxed font-black">
            Subscribe to receive occasional project walkthrough videos, modern design advice, and discount seasonal slots.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            {submitted ? (
              <div className="p-3 rounded-2xl bg-gold/10 text-gold border border-gold/15 text-xs flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed successfully!</span>
              </div>
            ) : (
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden p-1 focus-within:border-gold transition-all">
                <input
                  type="email"
                  required
                  placeholder="e.g. user@domain.com"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  className="w-full bg-transparent px-4 py-2 text-xs text-white focus:outline-none placeholder-zinc-400 font-mono"
                  id="footer_sub_email_input"
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold-hover text-zinc-950 p-2 rounded-full cursor-pointer transition-colors"
                  aria-label="Subscribe to newsletter"
                  id="footer_sub_submit"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12 pt-6 border-t border-zinc-900 flex flex-wrap gap-4 items-center justify-between text-[11px] text-white font-extrabold">
        <p>Operating under premium building codes & compliant with Leeds, York, and Harrogate local development councils.</p>
        <a 
          href="https://sitesthatslap.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="font-mono text-[9px] text-gold hover:text-white transition-colors tracking-wider font-extrabold uppercase"
        >
          WEBSITE BY SITES THAT SLAP
        </a>
      </div>

    </footer>
  );
}
