import { motion } from "motion/react";
import { CheckCircle2, TrendingUp, ShieldCheck, Zap } from "lucide-react";

export default function TrustSection() {
  const stats = [
    {
      label: "Conversion Rate",
      value: "3x",
      desc: "Businesses with premium branding convert up to 3x better.",
      icon: Zap
    },
    {
      label: "Trust Growth",
      value: "Significant",
      desc: "Consistent content increases client trust scores by 80%.",
      icon: ShieldCheck
    },
    {
      label: "Ad Efficiency",
      value: "-40%",
      desc: "Strategic Meta Ads reduce wasted ad spend by up to 40%.",
      icon: TrendingUp
    }
  ];

  return (
    <section id="results" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-y border-gray-100 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-display font-extrabold leading-tight">
              We Don't Sell Hype. <br />
              <span className="text-gray-400">We Build Real Business Growth.</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-md">
              Real strategy, real results. We focus on the numbers that actually move the needle for your business.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                <CheckCircle2 size={16} className="text-mint-dark" />
                <span className="text-xs font-bold uppercase tracking-wider">Premium Trust Badges</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                <CheckCircle2 size={16} className="text-mint-dark" />
                <span className="text-xs font-bold uppercase tracking-wider">Verified ROI Tracking</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`p-8 rounded-[2rem] space-y-4 ${i === 0 ? 'bg-mint text-black md:col-span-2' : 'bg-white border border-gray-100'}`}
              >
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl ${i === 0 ? 'bg-black text-white' : 'bg-gray-50 text-mint-dark'}`}>
                    <stat.icon size={24} />
                  </div>
                  <span className={`text-3xl font-extrabold font-display ${i === 0 ? 'text-black/80' : 'text-premium-black'}`}>
                    {stat.value}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest">{stat.label}</h4>
                  <p className={`text-sm mt-1 leading-relaxed ${i === 0 ? 'text-black/60' : 'text-gray-500'}`}>
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
