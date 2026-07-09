import { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-10 md:py-14 bg-zinc-950 text-white border-b border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="text-left md:text-center max-w-3xl mx-auto space-y-4 mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
            THE REVIEWS
          </h2>
          <div className="w-16 h-[3px] bg-gold md:mx-auto" />
          <p className="text-zinc-100 text-sm sm:text-base leading-relaxed font-extrabold max-w-2xl mx-auto">
            Read some honest feedback from local folks. As a family business, we're right there working on-site with our crew, making sure every single job is one we can be proper proud of.
          </p>
        </div>

        {/* Testimonial Active Display Card with Slider controls */}
        <div className="relative max-w-3xl mx-auto bg-zinc-900/40 rounded-[2.5rem] border border-zinc-900 p-8 md:p-12 text-left min-h-[300px] flex flex-col justify-between overflow-hidden group">
          {/* Huge Custom Level SVG using brand emerald green with big transition and transparency */}
          <div className="absolute -right-8 -bottom-8 w-52 h-52 text-emerald-500/[0.02] transition-all duration-700 ease-out group-hover:scale-120 group-hover:rotate-6 group-hover:text-emerald-500/[0.06] z-0 pointer-events-none select-none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor" fillOpacity="0.05" />
              <circle cx="12" cy="12" r="3" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="12" y1="9" x2="12" y2="15" />
            </svg>
          </div>
          
          <div className="flex-grow flex flex-col justify-between relative z-10">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="space-y-6 flex-grow flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Star line */}
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: TESTIMONIALS[activeIndex].stars }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold stroke-gold" />
                    ))}
                  </div>

                  {/* Feedback Text */}
                  <blockquote className="text-lg sm:text-xl font-display leading-relaxed text-zinc-100 font-medium italic">
                    "{TESTIMONIALS[activeIndex].text}"
                  </blockquote>
                </div>

                {/* Author descriptor */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-zinc-900/60 mt-6">
                  <div>
                    <span className="block font-black text-white text-base leading-tight uppercase tracking-tight">
                      {TESTIMONIALS[activeIndex].name}
                    </span>
                    <span className="block text-gold text-xs font-mono mt-1 uppercase tracking-wider">
                      {TESTIMONIALS[activeIndex].role} &mdash; {TESTIMONIALS[activeIndex].location}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 bg-zinc-950 border border-zinc-900 text-gold rounded-full hover:bg-zinc-900 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 z-20"
              aria-label="Previous testimonial"
              id="testimonial_btn_prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 z-20">
            <button
              onClick={handleNext}
              className="w-10 h-10 bg-zinc-950 border border-zinc-900 text-gold rounded-full hover:bg-zinc-900 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95 z-20"
              aria-label="Next testimonial"
              id="testimonial_btn_next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
