import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { 
  LayoutGrid, 
  Paintbrush, 
  Tv, 
  Compass, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function Services() {
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'LayoutGrid': return <LayoutGrid className={`w-8 h-8 transition-transform duration-500 group-hover:scale-110 ${className}`} />;
      case 'Paintbrush': return <Paintbrush className={`w-8 h-8 transition-transform duration-500 group-hover:scale-110 ${className}`} />;
      case 'Tv': return <Tv className={`w-8 h-8 transition-transform duration-500 group-hover:scale-110 ${className}`} />;
      case 'Compass': return <Compass className={`w-8 h-8 transition-transform duration-500 group-hover:scale-110 ${className}`} />;
      default: return <Sparkles className={`w-8 h-8 transition-transform duration-500 group-hover:scale-110 ${className}`} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#030712] relative overflow-hidden border-t border-gray-900">
      {/* Dynamic particles layer or linear vectors */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-rose-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2"
          >
            SOPHISTICATED SERVICES
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            What I Provide
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              id={`service-card-${srv.id}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glow-card rounded-3xl bg-[#091122]/40 border border-gray-800/60 p-8 hover:border-cyan-400/35 transition-all duration-500 relative overflow-hidden text-left"
            >
              {/* Dynamic Abstract Hover Glow Backlight */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-purple-500/15 group-hover:scale-150 transition-all duration-750" />

              <div className="flex flex-col h-full justify-between relative z-10">
                <div>
                  
                  {/* Top Header Block */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.1] group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all duration-500">
                      {getIcon(srv.iconName, srv.accentClass)}
                    </div>
                    <span className="font-mono text-xs text-gray-600 font-bold tracking-widest uppercase">
                      0{idx + 1} / SERVICE
                    </span>
                  </div>

                  {/* Title and Descriptions */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                    {srv.title}
                  </h3>
                  
                  <p className="font-body text-sm text-gray-400 mb-6 leading-relaxed">
                    {srv.description}
                  </p>

                </div>

                {/* Sub Bullet elements */}
                <div className="border-t border-gray-800/60 pt-6">
                  <h4 className="font-mono text-[10px] text-gray-500 tracking-wider uppercase mb-3 font-semibold">Specialty Elements:</h4>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {srv.items.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform duration-300" />
                        <span className="font-body text-[#abb8c9] text-xs font-semibold group-hover:text-white transition-colors duration-300">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
