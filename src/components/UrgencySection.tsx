import { motion } from "motion/react";
import { ArrowUpRight, Lock, Unlock } from "lucide-react";

export default function UrgencySection() {
  return (
    <section className="py-32 px-6 bg-premium-black text-white overflow-hidden relative">
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="space-y-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-mint text-xs font-bold uppercase tracking-widest border border-white/5">
            Market Analysis 2024
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold leading-[1.1]">
            If Your Business Isn’t Visible <span className="text-mint">Online</span>, <br />
            Your Competitors Are <span className="italic underline underline-offset-8 decoration-gray-700">Winning</span>.
          </h2>
          <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
            The digital landscape has shifted. Brands that don't adapt to strategic content and precision ads don't just stay stagnant—they disappear.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="space-y-2">
              <p className="text-3xl md:text-5xl font-extrabold font-display">84%</p>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Consumer Trust Based on Presence</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl md:text-5xl font-extrabold font-display text-mint">3.5x</p>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500">ROAS Potential with Video Ads</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass-card bg-white/5 rounded-[3rem] p-10 border-white/10 space-y-8 relative overflow-hidden">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-mint/20 rounded-full flex items-center justify-center text-mint">
                  <Unlock size={20} />
                </div>
                <h4 className="font-bold text-lg">Growth Potential</h4>
              </div>
              <ArrowUpRight className="text-mint animate-bounce" />
            </div>

            <div className="space-y-6">
              <div className="glass-card bg-white/5 p-6 rounded-2xl border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Your Current Pace</p>
                  <p className="font-bold text-gray-300">Stagnant Visibility</p>
                </div>
                <Lock size={16} className="text-gray-600" />
              </div>
              
              <motion.div 
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="glass-card bg-mint text-black p-6 rounded-2xl border-transparent flex items-center justify-between shadow-[0_0_40px_rgba(204,255,0,0.3)]"
              >
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-60 mb-1">With TROVISTA Scale</p>
                  <p className="font-extrabold">Market Dominance</p>
                </div>
                <Unlock size={16} />
              </motion.div>
            </div>

            <div className="h-24 flex items-end gap-2 px-2">
              {[20, 25, 30, 28, 45, 55, 60, 58, 85, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 1 }}
                  className={`flex-1 rounded-t-md ${i > 7 ? 'bg-mint' : 'bg-white/10'}`}
                />
              ))}
            </div>

            <p className="text-[10px] font-bold text-center uppercase tracking-[0.2em] text-gray-500">Market Capture Trend 2024</p>
          </div>

          {/* Glow effect */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-mint/20 blur-[120px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
