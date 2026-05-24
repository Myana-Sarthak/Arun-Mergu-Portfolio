import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('');
  };

  const avatarColors = [
    'from-cyan-400 to-blue-500 text-black',
    'from-purple-500 to-indigo-500 text-white',
    'from-amber-400 to-orange-500 text-black'
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#030712] relative overflow-hidden border-t border-gray-900">
      {/* Custom light blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-85 h-85 bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2"
          >
            ENDOURSED EFFICIENCY
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            Client Endorsements
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Testimonials Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((tes, idx) => (
            <motion.div
              key={tes.id}
              id={`testimonial-card-${tes.id}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glow-card rounded-2xl bg-white/[0.02] border border-white/[0.05] p-8 backdrop-blur-md relative flex flex-col justify-between text-left group hover:border-cyan-400/20 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Elegant floating quotation watermark */}
              <div className="absolute top-6 right-8 text-white/[0.02] group-hover:text-purple-400/[0.04] transition-colors duration-300 pointer-events-none">
                <Quote className="w-20 h-20 stroke-[1.5]" />
              </div>

              <div>
                {/* Visual Stars indicators rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(tes.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Main Quote text body */}
                <p className="font-body text-xs sm:text-sm text-gray-300 italic leading-relaxed mb-8 relative z-10">
                  "{tes.quote}"
                </p>
              </div>

              {/* Author Footer Identity card */}
              <div className="flex items-center gap-4.5 border-t border-gray-800/80 pt-6 mt-auto">
                
                {/* Avatar Initials box */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center font-display font-extrabold text-xs shadow-md shrink-0`}>
                  {getInitials(tes.author)}
                </div>

                <div className="text-left">
                  <h4 className="font-display font-bold text-sm text-white">{tes.author}</h4>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-gray-400">
                    {tes.role}
                  </p>
                  {tes.company && (
                    <p className="font-mono text-[9px] text-[#00ffcc] uppercase leading-none mt-0.5">
                      {tes.company}
                    </p>
                  )}
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
