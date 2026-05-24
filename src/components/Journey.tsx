import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_ITEMS } from '../data';
import { TimelineItem } from '../types';
import { 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  BookOpen, 
  Award, 
  Building, 
  Cpu, 
  Megaphone,
  Clapperboard
} from 'lucide-react';

export default function Journey() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  const filteredItems = TIMELINE_ITEMS.filter(item => item.type === activeTab);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Building': return <Building className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Megaphone': return <Megaphone className="w-5 h-5" />;
      case 'Clapperboard': return <Clapperboard className="w-5 h-5" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <section id="journey" className="py-24 bg-[#030712] relative overflow-hidden border-t border-gray-900">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/3 right-0 w-85 h-85 bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-85 h-85 bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-purple-400 font-semibold mb-2"
          >
            THE TRACK RECORDBY TIMELINES
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            My Journey & Milestones
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full mb-8" />

          {/* Custom Tabs Switcher */}
          <div id="journey-tabs-container" className="inline-flex rounded-full bg-white/5 p-1 border border-white/10 backdrop-blur-md">
            <button
              id="journey-tab-experience"
              onClick={() => setActiveTab('experience')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'experience'
                  ? 'text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {activeTab === 'experience' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-cyan-400 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5 justify-center">
                <Briefcase className="w-3.5 h-3.5" /> Working Experience
              </span>
            </button>
            
            <button
              id="journey-tab-education"
              onClick={() => setActiveTab('education')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'education'
                  ? 'text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {activeTab === 'education' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-purple-400 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5 justify-center">
                <GraduationCap className="w-3.5 h-3.5" /> Education & Training
              </span>
            </button>
          </div>
        </div>

        {/* Timeline Flow */}
        <div className="relative border-l border-gray-800 ml-4 sm:ml-6 md:ml-8 pl-8 sm:pl-10 space-y-12">
          {/* Timeline center strip decor */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-purple-500 via-cyan-400 to-gray-800 pointer-events-none" />

          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                id={`timeline-${item.id}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative group text-left"
              >
                {/* Timeline Node Point Dot Accent */}
                <span className={`absolute -left-[45px] sm:-left-[49px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-500 overflow-hidden ${
                  item.current 
                    ? 'bg-black text-cyan-400 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)] scale-110' 
                    : 'bg-[#091122] text-gray-500 border-gray-800 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                }`}>
                  {getIcon(item.iconName)}
                </span>

                {/* Main Card Content */}
                <div className="glow-card rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/10 p-6 sm:p-8 backdrop-blur-md transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      {/* Meta information tags */}
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400 font-bold bg-cyan-400/10 px-2.5 py-0.5 rounded">
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-black bg-emerald-400/10 px-2.5 py-0.5 rounded animate-pulse">
                            ● Active
                          </span>
                        )}
                        {item.location && (
                          <span className="font-mono text-[10px] text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {item.location}
                          </span>
                        )}
                      </div>

                      {/* Heading */}
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-cyan-300 transition-colors duration-300">
                        {item.title}
                      </h3>
                      
                      {/* Subtitle / Company name */}
                      <p className="font-mono text-xs sm:text-sm text-purple-400 mt-1 font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* List of Details / Responsibilities */}
                  <ul className="space-y-2.5">
                    {item.details && item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <span className="text-cyan-400/60 mt-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </span>
                        <p className="font-body text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
