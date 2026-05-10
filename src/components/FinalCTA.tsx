import { motion } from "motion/react";
import { TALLY_LINK, WHATSAPP_LINK } from "../constants";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-44 px-6 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="space-y-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-100 rounded-full">
            <div className="w-2 h-2 bg-mint rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Ready to transform?</span>
          </div>

          <h2 className="text-5xl md:text-8xl font-display font-extrabold tracking-tight leading-[0.95]">
            Let’s Grow Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-dark to-premium-black">Business Together.</span>
          </h2>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Stop guessing. Start scaling. Join 50+ businesses that have unlocked their growth potential with TROVISTA.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <a 
              href={TALLY_LINK}
              target="_blank"
              className="flex items-center justify-center gap-3 bg-premium-black text-white px-10 py-6 rounded-3xl font-bold text-lg hover:bg-mint hover:text-black transition-all group shadow-2xl hover:shadow-mint/20"
            >
              Book Free Consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              className="flex items-center justify-center gap-3 bg-white border border-gray-100 px-10 py-6 rounded-3xl font-bold text-lg hover:bg-gray-50 transition-all shadow-xl"
            >
              <MessageSquare size={20} />
              WhatsApp Chat
            </a>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-gray-300 pt-12">Limited Client Slots Available</p>
        </motion.div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-mint/10 blur-[120px] rounded-full" />
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gray-50 blur-[120px] rounded-full" />
    </section>
  );
}
