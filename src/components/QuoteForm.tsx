import { useState, useEffect, FormEvent } from "react";
import { Calendar, Mail, Phone, MapPin, CheckCircle, FileText, Download, User, Wrench, Shield, ArrowRight } from "lucide-react";
import { QuoteRequest } from "../types";

interface QuoteFormProps {
  initialSpecs: {
    projectType: string;
    dimensions: string;
    specLevel: string;
    addons: string;
    estimatedCost: string;
  } | null;
  onClearSpecs: () => void;
}

export default function QuoteForm({ initialSpecs, onClearSpecs }: QuoteFormProps) {
  // Booking inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  const [description, setDescription] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<"morning" | "afternoon">("morning");
  
  // Interaction/Booking statuses
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeBookings, setActiveBookings] = useState<any[]>([]);

  // Pre-load specifications if synchronized from Estimator
  useEffect(() => {
    if (initialSpecs) {
      setDescription(
        `Automated Estimator Configuration:\n- Project Type: ${initialSpecs.projectType}\n- Footprint: ${initialSpecs.dimensions}\n- Spec Tier: ${initialSpecs.specLevel}\n- Added Options: ${initialSpecs.addons}\n- Budget Range: ${initialSpecs.estimatedCost}\n\n[Add any custom requirements here...]`
      );
    }
  }, [initialSpecs]);

  // Read saved local bookings on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("bsd_builders_bookings");
      if (stored) {
        setActiveBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read local storage", e);
    }
  }, []);

  const handleBookSurveySubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validation checks
    if (!name.trim()) return setErrorMsg("Full Name is required.");
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return setErrorMsg("A valid email address is required.");
    if (phone.length < 8) return setErrorMsg("Please input a valid phone number.");
    if (!postcode.trim()) return setErrorMsg("UK Postcode is required to allocate local logistics.");
    if (!preferredDate) return setErrorMsg("Please choose a preferred consultation date.");

    // Structure submission record
    const newBooking = {
      id: "bsd-" + Date.now(),
      name,
      email,
      phone,
      postcode: postcode.toUpperCase(),
      description,
      preferredDate,
      preferredTime,
      createdAt: new Date().toLocaleDateString(),
      specs: initialSpecs
    };

    // Update state & persistence
    const updated = [newBooking, ...activeBookings];
    setActiveBookings(updated);
    try {
      localStorage.setItem("bsd_builders_bookings", JSON.stringify(updated));
    } catch (err) {
      console.warn("Could not write to local storage", err);
    }

    setSubmitted(true);
  };

  // Plain-text brief downloader (simulating a complex PDF export completely client-side in seconds)
  const handleDownloadSpecSheet = () => {
    const specsData = initialSpecs 
      ? `PROJECT ESTIMATION SPEC SHEET
=============================
BSD BUILDERS - PREMIUM CONSTRUCTION SERVICES

Client Information:
------------------
Name: ${name}
Phone: ${phone}
Email: ${email}
Project Postcode: ${postcode.toUpperCase()}

Structural Calculations & Specs:
-------------------------------
Project Type: ${initialSpecs.projectType}
Floor Plan Size: ${initialSpecs.dimensions}
Finish Spec: ${initialSpecs.specLevel}
Add-ons Selected: ${initialSpecs.addons}
Budget Estimation Range: ${initialSpecs.estimatedCost}

Initial Free Quote Consultation Scheduled:
-----------------------------
Discussion Date: ${preferredDate}
Preferred Slot: ${preferredTime.toUpperCase()}

Description / Specific Instructions:
-----------------------------------
${description}

=============================
10-Year Structural Guarantee | Fully Insured Works (£5M Public Liability)
To confirm or adjust this quote brief, contact 07951 554 288 or email ian.walker1@hotmail.co.uk
`
      : `CUSTOM FREE QUOTE BRIEF
=============================
BSD BUILDERS - PREMIUM CONSTRUCTION SERVICES

Client Information:
------------------
Name: ${name}
Phone: ${phone}
Email: ${email}
Project Postcode: ${postcode.toUpperCase()}

Project Overview:
----------------
Brief Description: ${description}

Initial Free Quote Consultation Scheduled:
-----------------------------
Discussion Date: ${preferredDate}
Preferred Slot: ${preferredTime.toUpperCase()}

=============================
Thank you for coordinating with BSD Builders. We will contact you shortly to confirm and discuss your quote details.
`;

    // Create file blob
    const blob = new Blob([specsData], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `BSD-Builders-Quote-Brief-${postcode.replace(/\s+/g, "")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setPostcode("");
    setDescription("");
    setPreferredDate("");
    setPreferredTime("morning");
    setSubmitted(false);
    onClearSpecs();
  };
  return (
    <section id="quote-booking" className="py-10 md:py-14 bg-bento-bg max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      
      {/* Informative column (5-cols) */}
      <div className="lg:col-span-5 space-y-5">
        <h2 className="font-display text-4xl sm:text-5xl font-black text-zinc-950 tracking-tight leading-none uppercase">
          REQUEST YOUR FREE QUOTE
        </h2>
        <div className="w-16 h-[3px] bg-gold" />
        
        <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-bold">
          Ready to get things moving? Get a proper, straightforward free quote. We'll consult with you directly to figure out the right way to tackle your project.
        </p>

        <p className="text-zinc-800 text-xs sm:text-sm leading-relaxed font-bold">
          We’re a family business through and through, so there’s no pushy sales reps or jargon around here—just honest builders. We'll look over your property, match the bricks properly, and give you a detailed, fair breakdown.
        </p>

        {/* Call and WhatsApp Quick CTAs */}
        <div className="p-5 rounded-[2rem] bg-white border border-zinc-200 shadow-sm space-y-3">
          <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-900 font-extrabold block">
            Direct Lines for a Proper Chat:
          </p>
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="tel:07951554288"
              className="flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-900 text-white font-black text-[10px] tracking-widest uppercase py-3.5 px-4 rounded-full transition-all border border-zinc-900"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>Call Ian Directly</span>
            </a>
            <a 
              href="https://wa.me/447951554288"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[10px] tracking-widest uppercase py-3.5 px-4 rounded-full transition-all border border-emerald-650"
            >
              <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.4.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.344 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.852.002-2.63-1.023-5.101-2.887-6.967C16.58 1.92 14.11 1.916 12.002 1.916 6.564 1.916 2.14 6.338 2.138 11.77c0 1.71.452 3.38 1.309 4.854L2.43 21.14l4.521-1.186zM17.447 14.4c-.3-.15-1.775-.875-2.05-.975-.274-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.492-.893-.797-1.496-1.78-1.67-2.08-.175-.3-.018-.462.132-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525C9.8 9.325 9.175 7.7 8.9 7.025c-.268-.644-.54-.556-.74-.566-.19-.01-.41-.01-.62-.01-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.63 0 1.55 1.13 3.05 1.28 3.25.16.2 2.22 3.39 5.39 4.75.753.324 1.343.518 1.8.662.753.24 1.44.206 1.98.125.6-.09 1.775-.725 2.025-1.425.25-.7.25-1.3 1.175-1.425c-.075-.025-.225-.075-.525-.225z"/>
              </svg>
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* Deliverables points */}
        <div className="space-y-4 pt-4 border-t border-zinc-100">
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 border border-gold/15">
              <CheckCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-900">100% Itemized Quotations</h4>
              <p className="text-xs text-zinc-800 font-bold leading-relaxed font-sans">Every brick, structural steel beam, fixture, and labor hour is transparently cataloged to prevent hidden additions.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 border border-gold/15">
              <Shield className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-900">Zero-Pressure Exploration</h4>
              <p className="text-xs text-zinc-800 font-bold leading-relaxed font-sans">Our quote calculations have zero fee and absolute no obligation. We present the figures and allow you to decide at your convenience.</p>
            </div>
          </div>
        </div>

        {/* Existing active user bookings block (stored locally) */}
        {activeBookings.length > 0 && (
          <div className="p-6 rounded-[2rem] bg-white border border-zinc-200/50 space-y-3 pt-6 shadow-sm">
            <h5 className="font-mono text-[9px] font-black uppercase tracking-widest text-zinc-900">Your Active Quote Requests ({activeBookings.length})</h5>
            <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
              {activeBookings.map((b) => (
                <div key={b.id} className="p-3 bg-zinc-50 rounded-xl border border-zinc-200/60 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold block text-zinc-800 uppercase text-[10px] tracking-tight">{b.specs ? b.specs.projectType : "Custom Project"}</span>
                    <span className="text-[10px] text-zinc-900 font-bold font-mono">Date: {b.preferredDate} ({b.preferredTime})</span>
                  </div>
                  <span className="text-[8px] font-mono tracking-widest font-black text-gold bg-gold/10 px-2.5 py-1 rounded border border-gold/20 uppercase shrink-0">
                    Pending
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main interactive form card (7-cols) */}
      <div className="lg:col-span-7 bg-white p-6 md:p-10 rounded-[2.5rem] border border-zinc-200/80 shadow-sm relative pointer-events-auto group overflow-hidden">
        
        {/* Huge Custom Bricks/Wall SVG using the brand emerald green with big transition and transparency */}
        <div className="absolute -right-8 -bottom-8 w-56 h-56 text-emerald-500/[0.03] transition-all duration-700 ease-out group-hover:scale-120 group-hover:rotate-6 group-hover:text-emerald-500/[0.07] z-0 pointer-events-none select-none">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <line x1="2" y1="9" x2="22" y2="9" />
            <line x1="2" y1="15" x2="22" y2="15" />
            <line x1="7" y1="4" x2="7" y2="9" />
            <line x1="17" y1="4" x2="17" y2="9" />
            <line x1="12" y1="9" x2="12" y2="15" />
            <line x1="7" y1="15" x2="7" y2="20" />
            <line x1="17" y1="15" x2="17" y2="20" />
          </svg>
        </div>

        {/* Success Visual Layout */}
        {submitted ? (
          <div className="py-12 px-2 text-center space-y-6">
            <div className="w-16 h-16 bg-gold/15 text-gold border border-gold/20 rounded-full flex items-center justify-center mx-auto shadow animate-bounce">
              <CheckCircle className="w-8 h-8 stroke-[2.5]" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-display font-bold text-2xl text-zinc-950">Free Quote Requested!</h3>
              <p className="text-zinc-800 text-sm max-w-md mx-auto leading-relaxed font-bold font-sans">
                Thank you, <span className="font-extrabold text-zinc-950">{name}</span>. We've received your estimation brief for a free quote in postcode <span className="font-extrabold text-zinc-950 text-mono">{postcode.toUpperCase()}</span> on <span className="font-extrabold text-zinc-950">{preferredDate} ({preferredTime === "morning" ? "Morning" : "Afternoon"})</span>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-gold/10 text-zinc-900 border border-gold/20 max-w-md mx-auto text-xs space-y-1">
              <span className="font-bold block">Next steps:</span>
              <p className="text-zinc-600">We'll give you a proper ring on your phone (<span className="font-semibold">{phone}</span>) within 24 hours to confirm everything and discuss your project goals directly.</p>
            </div>

            {/* Actions to download or close */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={handleDownloadSpecSheet}
                className="inline-flex items-center gap-2 font-semibold text-xs tracking-wider uppercase bg-zinc-950 text-white hover:bg-zinc-800 py-3.5 px-5 rounded-lg shadow cursor-pointer transition-transform duration-200"
                id="quote_success_btn_dl"
              >
                <Download className="w-4 h-4" />
                <span>Save Specification Brief (.TXT)</span>
              </button>
              
              <button
                onClick={handleResetForm}
                className="inline-flex items-center gap-1.5 font-semibold text-xs tracking-wider uppercase border border-zinc-300 hover:bg-zinc-150/40 py-3.5 px-5 rounded-lg transition-transform duration-250 cursor-pointer"
                id="quote_success_btn_reset"
              >
                Submit New Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBookSurveySubmit} className="space-y-6">
            
            <div className="border-b border-zinc-200 pb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-zinc-900 text-lg uppercase tracking-tight">Quote Specifications</h3>
                <p className="text-xs text-zinc-950 font-black font-mono uppercase tracking-wider">Provide details for calculation</p>
              </div>
              
              {initialSpecs && (
                <div className="flex items-center gap-1.5 bg-gold/10 text-gold border border-gold/15 text-[9px] font-mono font-black tracking-widest uppercase px-3 py-1.5 rounded-full">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Estimator Synced</span>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium font-sans">
                {errorMsg}
              </div>
            )}

            {/* Main inputs section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5 font-sans">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-800" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Smith"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold"
                    id="quote_input_name"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5 font-sans">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Contact Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-800" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 07700 900077"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold"
                    id="quote_input_phone"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5 font-sans">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-800" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. john.smith@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold"
                    id="quote_input_email"
                  />
                </div>
              </div>

              {/* UK Postcode */}
              <div className="space-y-1.5 font-sans">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Project Postcode (UK)
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-800" />
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="e.g. LS1 4DY or HG1 2SB"
                    className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold"
                    id="quote_input_postcode"
                  />
                </div>
              </div>
            </div>
            {/* Date and Time selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-sans">
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Preferred Consultation Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-800 pointer-events-none" />
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-300 rounded-xl text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold cursor-pointer"
                    id="quote_input_date"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                  Preferred Consultation Slot
                </label>
                <div className="flex gap-3">
                  {[
                    { id: "morning", label: "Morning" },
                    { id: "afternoon", label: "Afternoon" }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreferredTime(t.id as any)}
                      className={`flex-1 p-3.5 text-[10px] font-bold uppercase rounded-full border text-center transition-all cursor-pointer ${
                        preferredTime === t.id
                          ? "bg-zinc-900 text-white border-zinc-900 shadow"
                          : "bg-transparent text-zinc-800 border-zinc-300 hover:text-zinc-950 font-extrabold"
                      }`}
                      id={`quote_time_slot_${t.id}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Overview brief Description */}
            <div className="space-y-1.5 pt-2">
              <label className="text-[9px] font-mono tracking-widest text-zinc-950 font-extrabold uppercase block">
                Describe Your Project Requirements
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Give details here! E.g. Single-storey rear extension 3 meters outreach by 6 meters wide. Want to matching existing red wirecut brickwork, fit aluminium sliding doors and 2 double-glazed skylights..."
                rows={6}
                className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold font-mono text-zinc-800 leading-relaxed"
                id="quote_input_desc"
              />
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-100">
              {initialSpecs && (
                <button
                  type="button"
                  onClick={onClearSpecs}
                  className="text-[10px] font-mono font-black uppercase text-red-500 hover:text-red-700 transition-colors tracking-widest cursor-pointer"
                  id="quote_form_clear_est"
                >
                  Clear Estimator Sync
                </button>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-zinc-950 font-black text-[10px] tracking-widest uppercase py-4.5 px-6 rounded-full shadow-lg shadow-gold/10 cursor-pointer transition-transform duration-200 active:scale-95"
                id="quote_form_submit_btn"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
}
