import { motion } from "motion/react";
import { TALLY_LINK, WHATSAPP_LINK } from "../constants";
import { ArrowRight, MessageSquare, TrendingUp, BarChart3, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-44 pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint/10 border border-mint/20 rounded-full">
            <div className="w-2 h-2 bg-mint rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">Scale Your Business Today</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.05] tracking-tight">
            We Don't Just Create Content. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-dark to-premium-black">
              We Create Growth.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 max-w-lg leading-relaxed">
            Trovista helps businesses grow through high-converting Meta Ads, premium content, cinematic editing, and strategic branding.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={TALLY_LINK}
              target="_blank"
              className="flex items-center justify-center gap-2 bg-premium-black text-white px-8 py-4 rounded-full font-bold hover:bg-mint hover:text-black transition-all group scale-100 hover:scale-105"
            >
              Book Free Consultation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              className="flex items-center justify-center gap-2 bg-white border border-gray-200 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all scale-100 hover:scale-105"
            >
              <MessageSquare size={18} />
              Chat on WhatsApp
            </a>
          </div>
          
          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://xsgames.co/randomusers/assets/avatars/male/${i + 10}.jpg`} className="w-10 h-10 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">Trusted by <span className="text-premium-black font-bold">50+ Businesses</span> worldwide</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Animated Dashboard Mockup */}
          <div className="glass-card rounded-[2.5rem] p-8 aspect-[4/3] relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <div className="h-4 w-32 bg-gray-100 rounded-full" />
                <div className="h-2 w-20 bg-gray-50 rounded-full" />
              </div>
              <div className="h-10 w-10 bg-mint/20 rounded-xl" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-gray-50 rounded-2xl space-y-4">
                <div className="flex justify-between items-start">
                  <TrendingUp className="text-mint-dark" size={20} />
                  <span className="text-xs font-bold text-mint-dark">+142%</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-mint/30 rounded-full" />
                  <div className="h-2 w-2/3 bg-mint/30 rounded-full" />
                </div>
              </div>
              <div className="p-4 bg-premium-black rounded-2xl space-y-4">
                <div className="flex justify-between items-start">
                  <BarChart3 className="text-white/50" size={20} />
                  <span className="text-xs font-bold text-mint">+3.2x</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-white/10 rounded-full" />
                  <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                </div>
              </div>
            </div>

            <div className="relative h-40 w-full overflow-hidden flex items-end gap-1">
              {[40, 60, 45, 80, 55, 90, 75, 95, 85, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                  className="flex-1 bg-gradient-to-t from-mint to-mint/30 rounded-t-lg"
                />
              ))}
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 p-4 glass-card rounded-2xl shadow-2xl flex items-center gap-3"
            >
              <div className="p-2 bg-mint rounded-lg text-black">
                <Users size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Acquisition</p>
                <p className="text-sm font-extrabold">+1,240</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 p-4 glass-card rounded-2xl shadow-2xl flex items-center gap-3"
            >
              <div className="p-2 bg-black rounded-lg text-white">
                <TrendingUp size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Revenue ROAS</p>
                <p className="text-sm font-extrabold">4.82x</p>
              </div>
            </motion.div>
          </div>

          {/* Background shapes */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-mint/5 blur-[100px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
