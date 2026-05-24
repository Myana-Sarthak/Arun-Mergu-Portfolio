import { motion } from 'motion/react';
import { FileText, CheckCircle2, Award } from 'lucide-react';

export default function About() {
  // Creative designer traits
  const traits = [
    { id: 1, title: 'Passionate Graphic Designer', desc: 'Sustains a burning drive to transform vague concepts into highly impactful vector and bitmap illustrations.' },
    { id: 2, title: 'Creative Visual Storyteller', desc: 'Crafts visual sequences, dramatic posters, and cinematic clips that embed memories directly in viewers minds.' },
    { id: 3, title: 'UI/UX Enthusiast', desc: 'Architects minimal, glassmorphic interfaces that fuse flawless user experience with modern agency styling.' },
    { id: 4, title: 'Digital Brand Strategist', desc: 'Engineers complete corporate identity files, custom typographic scales, and color guidelines from the ground up.' },
    { id: 5, title: 'VFX & Motion Graphics Editor', desc: 'Paces heavy-impact visual animations, tracking shots, and audio-synced transition Reels.' }
  ];

  const stats = [
    { label: 'Creative Projects Done', value: '120+' },
    { label: 'Commercial Brands Served', value: '4+' },
    { label: 'Average Client Rating', value: '4.9/5' },
    { label: 'VFX & Design Training', value: '2 Years' }
  ];

  return (
    <section id="about" className="py-24 bg-[#050b1a] relative overflow-hidden border-t border-gray-900">
      {/* Background Decorative Mesh Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Background Radial Light */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-cyan-400 font-semibold mb-2"
          >
            DISCOVER THE CRAFT
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            About Me
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* Left Column: Creative Layout Visual Showcase & Stats */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visual Glass Box */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glow-card rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-md"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative group">
                <img
                  src="https://pasteimg.com/images/2026/05/24/WhatsApp-Image-2026-05-24-at-8.39.13-PM.jpg"
                  alt="Arun Working"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-[0.8] hover:scale-105 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                />
                
                {/* Floating graphic element inside container */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-mono text-[10px] tracking-widest text-emerald-400 uppercase font-semibold">Available for Work</span>
                  </div>
                  <span className="font-mono text-[9px] text-gray-400 tracking-wider">EST. 2023</span>
                </div>
              </div>

              {/* Bio Block */}
              <div className="mt-6 text-left">
                <h3 className="font-display font-semibold text-lg text-white mb-2">Mergu Arun</h3>
                <p className="font-body text-xs text-gray-400 leading-relaxed">
                  Born with a natural lens for perspective, I specialize in combining sharp composition with aggressive motion sequences. I bridge pure aesthetics and tech practicality.
                </p>
              </div>
            </motion.div>

            {/* Glowing Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-xl bg-[#091122] border border-gray-800/80 p-4 text-center hover:border-purple-500/40 transition-colors duration-300"
                >
                  <span className="block font-display font-extrabold text-xl sm:text-2xl lg:text-3xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </span>
                  <span className="font-body text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Column: Traits Checklist and Key Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Core Philosophy Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-[#091122] border border-gray-800/80 relative"
            >
              <div className="absolute top-4 right-4 text-purple-500/40">
                <FileText className="w-12 h-12 stroke-[1]" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" /> Professional Philosophy
              </h3>
              <p className="font-body text-sm text-gray-400 leading-relaxed">
                Great design isn’t about decorating empty canvases — it’s about solving raw marketing and communication problems through stunning visual hierarchy. I build posters that trigger actions, edit videos that evoke immediate feelings, and sketch layouts that feel entirely intuitive. My tools are extensions of my drive to innovate.
              </p>
            </motion.div>

            {/* Core Traits List */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-base text-gray-300 pl-2">Specializations & Strengths:</h3>
              
              <div className="space-y-3">
                {traits.map((trait, idx) => (
                  <motion.div
                    key={trait.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white">{trait.title}</h4>
                      <p className="font-body text-xs text-gray-400 mt-1 leading-relaxed">{trait.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
