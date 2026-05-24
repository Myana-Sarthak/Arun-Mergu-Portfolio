import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_PROJECTS } from '../data';
import { Project } from '../types';
import { User, MessageSquare } from 'lucide-react';

interface PortfolioGridProps {
  onInquire: (projectName: string) => void;
}

export default function PortfolioGrid({ onInquire }: PortfolioGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  // We show all 8 carefully selected premium design cards
  const displayProjects = PORTFOLIO_PROJECTS.slice(0, 8);

  const handleCardClick = (project: Project) => {
    onInquire(project.title);
  };

  return (
    <section id="portfolio" className="py-24 bg-[#050b1a] relative overflow-hidden border-t border-gray-900">
      {/* Abstract Background Accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-cyan-400 font-semibold mb-2"
          >
            CREATIVE PORTFOLIO SHOWCASE
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            My Featured Work
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mb-8" />
        </div>

        {/* Dynamic Project Grid - 8 perfectly matching tiles */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project) => (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer"
                onClick={() => handleCardClick(project)}
                onMouseEnter={() => setHoveredIndex(project.id)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Glowing border effects on hover */}
                <div className="absolute inset-0 -m-0.5 rounded-2xl bg-gradient-to-tr from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 blur-xs transition-opacity duration-500 pointer-events-none" />

                <div className="relative h-full rounded-xl overflow-hidden bg-[#091122]/90 border border-white/10 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                  
                  {/* Thumbnail Picture box (Anti-zoom style) */}
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-black flex items-center justify-center border-b border-white/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all duration-300 select-none grayscale-[15%] group-hover:grayscale-0"
                    />

                    {/* Clean Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 opacity-70 group-hover:opacity-85 transition-opacity duration-300" />
                    
                    {/* Floating Category Tag inside card image */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="font-mono text-[8px] uppercase tracking-wider bg-black/85 border border-white/15 text-cyan-300 font-bold px-2 py-0.5 rounded">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Year top-right */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="font-mono text-[8px] uppercase tracking-widest text-gray-300 font-bold bg-black/50 py-0.5 px-1.5 border border-white/10 rounded">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Card Descriptive Content */}
                  <div className="p-4 flex flex-col justify-between flex-grow text-left">
                    <div className="mb-4">
                      <h3 className="font-display font-bold text-sm text-white group-hover:text-cyan-300 transition-colors duration-300 leading-snug line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[9px] text-purple-400 mt-0.5 font-bold">
                        Client: {project.client}
                      </p>
                      <p className="font-body text-xs text-gray-450 mt-2 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer interactive details */}
                    <div className="flex items-center justify-between border-t border-gray-800/80 pt-3 mt-auto">
                      <span className="font-mono text-[9px] text-gray-400 uppercase tracking-wider flex items-center gap-1 line-clamp-1 max-w-[65%]">
                        <User className="w-3 h-3 text-cyan-500 shrink-0" /> {project.role}
                      </span>
                      
                      {/* Interactive Inquire CTA */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardClick(project);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-400/10 border border-cyan-400/30 hover:bg-cyan-450 hover:text-black hover:border-cyan-400 text-cyan-300 font-black text-[9px] uppercase tracking-wider transition-all duration-300 cursor-pointer select-none"
                      >
                        <MessageSquare className="w-2.5 h-2.5" />
                        Inquire
                      </button>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
