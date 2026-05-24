import { Sparkles, ArrowUp, Mail, Phone, Instagram } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="portfolio-footer" className="bg-[#030712] border-t border-gray-900 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle light effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-gray-900">
          
          {/* Logo Brand Frame */}
          <div className="col-span-12 md:col-span-5 flex flex-col items-start text-left">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                MA
              </div>
              <span className="font-display font-bold text-base tracking-wider text-white">MERGU ARUN</span>
            </div>
            <p className="font-body text-xs text-gray-500 max-w-sm leading-relaxed">
              Crafting premium visual concepts, graphic posters, custom SaaS interface grids, and cinematic short-form video edit reels at professional agency scale.
            </p>
          </div>

          {/* Prompt statement links */}
          <div className="col-span-12 md:col-span-4 flex justify-start md:justify-center">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
                Loves Creative Visuals • Siricilla
              </span>
            </div>
          </div>

          {/* Social Links and Back to top */}
          <div className="col-span-12 md:col-span-3 flex justify-start md:justify-end gap-3.5">
            <a
              href="mailto:arunjoshcloud@gmail.com"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-300"
              aria-label="Email Arun"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:+916309332132"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-400/30 transition-all duration-300"
              aria-label="Call Arun"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/arundesignn"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-gray-400 hover:text-rose-400 hover:border-rose-400/30 transition-all duration-300"
              aria-label="Follow Arun"
            >
              <Instagram className="w-4 h-4" />
            </a>
            
            {/* Scroll back to top bubble */}
            <button
              id="back-to-top"
              onClick={handleScrollToTop}
              className="w-10 h-10 rounded-xl bg-cyan-400 text-black flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all duration-300 cursor-pointer shadow-md"
              aria-label="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Closing details of copyrights */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-center sm:text-left">
          <p className="font-mono text-[10px] text-gray-600">
            © {currentYear} Mergu Arun Portfolio. All Rights Reserved.
          </p>
          <div className="flex gap-4 font-mono text-[10px] text-gray-600">
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Service Agreement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
