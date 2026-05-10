import { BRAND_NAME, EMAIL, INSTAGRAM_LINK, SERVICES, WHATSAPP_LINK } from "../constants";
import { Instagram, Send, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tighter uppercase">{BRAND_NAME}</span>
            <div className="w-1.5 h-1.5 bg-mint rounded-full" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            We don't just create content. We create business growth through strategic branding and precision marketing.
          </p>
          <div className="flex gap-4">
            <a href={INSTAGRAM_LINK} target="_blank" className="p-2 bg-gray-50 rounded-full hover:bg-mint transition-colors">
              <Instagram size={18} />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" className="p-2 bg-gray-50 rounded-full hover:bg-mint transition-colors">
              <Send size={18} />
            </a>
            <a href={`mailto:${EMAIL}`} className="p-2 bg-gray-50 rounded-full hover:bg-mint transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            {SERVICES.slice(0, 4).map(s => (
              <li key={s.id}><a href="#services" className="hover:text-premium-black transition-colors">{s.title}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#results" className="hover:text-premium-black transition-colors">Our Results</a></li>
            <li><a href="#pricing" className="hover:text-premium-black transition-colors">Pricing Plans</a></li>
            <li><a href="#feedback" className="hover:text-premium-black transition-colors">Client Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Connect</h4>
          <a 
            href={INSTAGRAM_LINK}
            target="_blank"
            className="inline-flex items-center gap-2 px-6 py-3 bg-premium-black text-white rounded-xl text-sm font-semibold hover:bg-mint hover:text-black transition-all"
          >
            Connect on Instagram
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-20 flex flex-col md:row justify-between items-center border-t border-gray-50 mt-20 gap-4">
        <p className="text-xs text-gray-400">© 2024 {BRAND_NAME} Digital Marketing Agency. All rights reserved.</p>
        <div className="flex gap-8 text-xs text-gray-400">
          <a href="#" className="hover:text-black">Privacy Policy</a>
          <a href="#" className="hover:text-black">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
