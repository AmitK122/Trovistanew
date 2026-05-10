import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES, TALLY_LINK } from "../constants";
import { Target, Video, Instagram, Palette, Layers, Zap, TrendingUp, X, ArrowRight } from "lucide-react";

const iconMap: Record<string, any> = {
  Target, Video, Instagram, Palette, Layers, Zap, TrendingUp
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  return (
    <section id="services" className="py-32 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight">Our Services</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-lg">
            A specialized suite of growth engines designed for modern brands that want to dominate their niche.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon] || Target;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedService(s)}
                className="group p-8 bg-gray-50 rounded-[2rem] border border-transparent hover:border-mint/30 hover:bg-white hover:shadow-2xl hover:shadow-mint/5 transition-all cursor-pointer space-y-6"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-premium-black group-hover:bg-mint transition-colors">
                  <Icon size={24} />
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-lg tracking-tight">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {s.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-mint-dark transition-colors">
                  View Details <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-premium-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] p-8 md:p-12 overflow-hidden"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-8 right-8 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-mint rounded-[1.5rem] flex items-center justify-center text-black">
                    {(() => {
                      const Icon = iconMap[selectedService.icon] || Target;
                      return <Icon size={32} />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-extrabold">{selectedService.title}</h3>
                    <p className="text-mint-dark text-sm font-bold uppercase tracking-widest">Growth Engine</p>
                  </div>
                </div>

                <p className="text-lg text-gray-500 leading-relaxed">
                  {selectedService.longDescription}
                </p>

                <div className="space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-widest text-premium-black">Why This Matters</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-mint rounded-full" />
                      Built for high ROAS and conversion efficiency.
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-mint rounded-full" />
                      Execution handled by industry experts.
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-mint rounded-full" />
                      Detailed weekly reporting and transparency.
                    </li>
                  </ul>
                </div>

                <div className="pt-8">
                  <a 
                    href={TALLY_LINK}
                    target="_blank"
                    className="flex items-center justify-center gap-2 bg-premium-black text-white px-8 py-5 rounded-full font-bold hover:bg-mint hover:text-black transition-all group w-full"
                  >
                    Start Project With Us
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Decorative background orb */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-mint/10 blur-3xl rounded-full -z-10" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
