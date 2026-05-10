import { motion } from "motion/react";
import { BRAND_NAME, TALLY_LINK } from "../constants";

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <nav className="glass-card flex items-center justify-between w-full max-w-7xl px-8 py-4 rounded-3xl">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-tighter uppercase">{BRAND_NAME}</span>
          <div className="w-1.5 h-1.5 bg-mint rounded-full animate-pulse" />
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-80">
          <a href="#services" className="hover:text-mint transition-colors">Services</a>
          <a href="#results" className="hover:text-mint transition-colors">Results</a>
          <a href="#pricing" className="hover:text-mint transition-colors">Pricing</a>
          <a href="#feedback" className="hover:text-mint transition-colors">Feedback</a>
        </div>

        <a 
          href={TALLY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-premium-black text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-mint hover:text-black transition-all transform hover:scale-105"
        >
          Free Consultation
        </a>
      </nav>
    </motion.header>
  );
}
