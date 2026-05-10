import { motion } from "motion/react";
import { PieChart, TrendingUp, Users, Heart } from "lucide-react";

export default function SurveySection() {
  const data = [
    { label: "Conversion Rate Impact", val: "240%", icon: TrendingUp },
    { label: "Consumer Trust Index", val: "92%", icon: Heart },
    { label: "Brand Recall Lift", val: "3.5x", icon: Users },
    { label: "ROI Efficiency", val: "88%", icon: PieChart }
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card bg-premium-black text-white rounded-[4rem] p-12 md:p-20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
               className="space-y-12"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-mint">Industry Insights 2024</span>
                <h3 className="text-3xl md:text-5xl font-display font-extrabold leading-tight">
                  Marketing Science Behind <br />
                  <span className="text-mint">Scalable Branding.</span>
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  We leverage data-driven psychological triggers to ensure your brand doesn't just look good, but performs with precision.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {data.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center gap-2 text-mint">
                      <item.icon size={18} />
                      <p className="text-2xl font-bold font-display">{item.val}</p>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: 5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Abstract Data Visual */}
              <div className="aspect-square bg-white/5 rounded-[3rem] border border-white/10 p-12 flex flex-col justify-center">
                 <div className="space-y-8">
                    {[70, 40, 90, 60].map((w, i) => (
                      <div key={i} className="space-y-3">
                         <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                            <span>{i === 0 ? "Trust" : i === 1 ? "Scale" : i === 2 ? "Growth" : "ROI"}</span>
                            <span>{w}%</span>
                         </div>
                         <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                               initial={{ width: 0 }}
                               whileInView={{ width: `${w}%` }}
                               transition={{ delay: 0.5 + i * 0.2, duration: 1.5, ease: "easeOut" }}
                               className={`h-full rounded-full ${i % 2 === 0 ? 'bg-mint' : 'bg-white/20'}`}
                            />
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-mint/20 blur-3xl rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-mint/10 blur-3xl rounded-full" />
            </motion.div>
          </div>

          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>
      </div>
    </section>
  );
}
