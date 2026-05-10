import { motion } from "motion/react";
import { TESTIMONIALS } from "../constants";
import { Star } from "lucide-react";

export default function Feedback() {
  const extendedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="feedback" className="py-32 px-6 overflow-hidden bg-gray-50/50">
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">Scale Your ROAS</span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight">Client Feedback</h2>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="fill-mint text-mint" />)}
            <span className="ml-2 font-bold">5.0/5 Rating</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-8 animate-scroll">
          {extendedTestimonials.map((t, i) => (
            <motion.div 
              key={i}
              className="flex-shrink-0 w-80 md:w-[450px] p-8 md:p-12 glass-card bg-white rounded-[3rem] space-y-8"
            >
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                   <Star key={star} size={16} className="fill-mint text-mint" />
                ))}
              </div>

              <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-mint" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-extrabold text-black">{t.name}</h4>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faders */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-premium-gray to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-premium-gray to-transparent z-10" />
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 16px)); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
          width: fit-content;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
