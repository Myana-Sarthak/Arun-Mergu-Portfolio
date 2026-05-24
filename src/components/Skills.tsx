import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../data';
import { SkillItem } from '../types';
import { 
  Layers, 
  PenTool, 
  Cpu, 
  Play, 
  Globe, 
  Layout, 
  Sparkles, 
  FileImage, 
  Activity, 
  Video, 
  Heart,
  Sliders
} from 'lucide-react';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'core' | 'software' | 'ui-ux'>('all');

  const filteredSkills = selectedCategory === 'all' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === selectedCategory);

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'PenTool': return <PenTool className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Play': return <Play className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Layout': return <Layout className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'FileImage': return <FileImage className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      default: return <Sliders className="w-5 h-5" />;
    }
  };

  const categories = [
    { id: 'all', label: 'All Expertise' },
    { id: 'core', label: 'Design Disciplines' },
    { id: 'software', label: 'Pro Software Tools' },
    { id: 'ui-ux', label: 'Digital UI/UX' },
  ];

  return (
    <section id="skills" className="py-24 bg-[#050b1a] relative overflow-hidden border-t border-gray-900">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Glow Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-cyan-400 font-semibold mb-2"
          >
            TECHNICAL PROFICIENCY
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4"
          >
            Creative Weaponry & Skills
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mb-8" />

          {/* Categories Pill switches */}
          <div id="skills-category-triggers" className="flex flex-wrap items-center justify-center gap-2 max-w-xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`skill-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/25 font-bold'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              id={`skill-item-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glow-card rounded-2xl bg-white/[0.02] border border-white/[0.05] p-6 backdrop-blur-md hover:border-purple-500/30 transition-all duration-300 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Skill icon background indicator */}
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-lg`}>
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-white">
                      {skill.name}
                    </h3>
                    <p className="font-mono text-[9px] uppercase text-gray-500 tracking-wider">
                      {skill.category === 'software' ? 'Professional Software' : skill.category === 'core' ? 'Design Discipline' : 'Product Blueprint'}
                    </p>
                  </div>
                </div>
                
                {/* Level Tag Indicator */}
                <span className="font-mono text-xs font-extrabold text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Slider track visually appealing */}
              <div className="relative h-2 w-full bg-gray-950 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                  className={`absolute top-0 bottom-0 left-0 bg-gradient-to-r ${skill.color} rounded-full`}
                />
              </div>

              {/* Background trace markers for design metric */}
              <div className="flex justify-between items-center mt-2 font-mono text-[9px] text-gray-600">
                <span>Novice</span>
                <span>Practitioner</span>
                <span>Expert</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
