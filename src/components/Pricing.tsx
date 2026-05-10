import { motion } from "motion/react";
import { PRICING_PLANS, TALLY_LINK } from "../constants";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 bg-premium-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">Scale Your ROI</span>
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight">Growth Packages</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Choose the growth plan that matches your business goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 transition-all items-stretch">
          {PRICING_PLANS.map((plan: any, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 md:p-10 rounded-[3rem] border h-full flex flex-col group ${
                plan.popular 
                ? 'bg-premium-black text-white border-premium-black shadow-[0_20px_50px_rgba(204,255,0,0.15)] scale-105 z-10' 
                : 'bg-white/70 backdrop-blur-md text-premium-black border-gray-100 hover:border-mint/50 hover:shadow-xl'
              }`}
            >
              {plan.popular && plan.badges && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 w-full z-20">
                  <motion.div 
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="px-6 py-2 bg-mint text-black text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-[0_10px_30px_-5px_rgba(204,255,0,0.4)] whitespace-nowrap border border-black/5"
                  >
                    {plan.badges[0]}
                  </motion.div>
                  <motion.div 
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
                    className="px-4 py-1 bg-white/10 backdrop-blur-md text-mint text-[9px] font-bold uppercase tracking-tighter rounded-full border border-white/20 shadow-xl"
                  >
                    {plan.badges[1]}
                  </motion.div>
                </div>
              )}

              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-widest text-mint-dark mb-4">{plan.name}</p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl md:text-5xl font-extrabold font-display ${plan.popular ? 'text-mint' : 'text-premium-black'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${plan.popular ? 'text-white/50' : 'text-gray-400'}`}>
                  {plan.priceLabel}
                </p>
                <p className={`text-sm mt-6 font-medium leading-relaxed ${plan.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                  {plan.smallText}
                </p>
              </div>

              <div className="space-y-5 mb-14 flex-grow">
                {plan.features.map((f: string) => (
                  <div key={f} className="flex items-start gap-3">
                    <div className={`p-1 mt-0.5 rounded-full ${plan.popular ? 'bg-mint/20 text-mint' : 'bg-gray-50 text-mint-dark'}`}>
                      <Check size={12} />
                    </div>
                    <span className={`text-sm ${plan.popular ? 'text-white/70' : 'text-gray-600'}`}>{f}</span>
                  </div>
                ))}
              </div>

              <a 
                href={TALLY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 py-5 rounded-2xl font-bold transition-all group/btn ${
                  plan.popular 
                  ? 'bg-mint text-black hover:bg-white' 
                  : 'bg-premium-black text-white hover:bg-mint hover:text-black shadow-lg shadow-black/5'
                }`}
              >
                {plan.buttonText}
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>

              {plan.popular && (
                <div className="absolute inset-0 rounded-[3rem] border border-mint/20 pointer-events-none group-hover:border-mint/50 transition-colors" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Money Back Guarantee Popup */}
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="glass-card max-w-4xl mx-auto p-12 md:p-16 rounded-[4rem] text-center relative overflow-hidden border-white/40 shadow-2xl"
        >
          <div className="flex justify-center mb-10">
            <div className="p-6 bg-mint text-black rounded-[2.5rem] shadow-[0_0_50px_rgba(204,255,0,0.4)]">
              <ShieldCheck size={48} />
            </div>
          </div>
          
          <h3 className="text-3xl md:text-4xl font-display font-extrabold mb-6 tracking-tight">Up To 100% Money Back Guarantee</h3>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            If you genuinely feel our strategy and services did not provide value or growth direction for your business, we offer a transparent satisfaction-based refund policy.
          </p>

          <div className="mt-12 pt-12 border-t border-gray-100/50">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">Minimal Luxury Styling • High Trust Logic</p>
          </div>

          {/* Background blurred items */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-mint/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-100/30 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
        </motion.div>
      </div>
    </section>
  );
}
