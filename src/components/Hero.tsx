import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Video, PenTool, Layout, ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / (width / 2);
      const y = (e.clientY - top - height / 2) / (height / 2);
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingWordVariants = {
    animate: (custom: number) => ({
      y: [0, -12, 0],
      rotate: [0, custom * 3, 0],
      transition: {
        duration: 4 + custom,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#030712]"
    >
      {/* Animated Glowing Radial Gradients */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: mousePosition.x * 40,
            y: mousePosition.y * 40,
          }}
          transition={{ type: 'spring', damping: 30 }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[120px] mix-blend-screen"
        />
        <motion.div
          animate={{
            x: -mousePosition.x * 50,
            y: -mousePosition.y * 50,
          }}
          transition={{ type: 'spring', damping: 35 }}
          className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[35vw] h-[35vw] rounded-full bg-cyan-600/10 blur-[120px] mix-blend-screen"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_50%,#030712_95%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Hero Left: Text Content and Category Indicators */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Sparkle Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-purple-300 font-semibold">
              Premium Agency Portfolio
            </span>
          </motion.div>

          {/* Designer Branding Name */}
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-extrabold text-5xl sm:text-7xl lg:text-7xl tracking-tighter leading-none mb-3 bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent"
            >
              MERGU ARUN
            </motion.h1>
            
            {/* Animated Glow underline */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '120px' }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mb-6"
            />
          </div>

          {/* Role Showcase headings */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display font-semibold text-lg sm:text-xl lg:text-2xl text-gray-300 mb-6 flex flex-wrap gap-2 items-center border-l-2 border-cyan-400 pl-4 py-1"
          >
            <span className="text-cyan-400 flex items-center gap-1">
              <PenTool className="w-4 h-4 inline" /> Graphic Designer
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-purple-400 flex items-center gap-1">
              <Video className="w-4 h-4 inline" /> Video Editor
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Layout className="w-4 h-4 inline" /> UI/UX Designer
            </span>
          </motion.h2>

          {/* Brief Creative Intro */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-sm sm:text-base text-gray-400 leading-relaxed mb-8 max-w-xl"
          >
            I am Arun, a professional Graphic Designer and Video Editor who loves creating passionate designs, poster designs, and creative digital experiences. I enjoy learning new creative things and building visually impactful content.
          </motion.p>

          {/* CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-view-portfolio-btn"
              onClick={() => onNavigate('portfolio')}
              className="group flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_25px_rgba(34,211,238,0.5)] transition-all duration-300 cursor-pointer"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              id="hero-hire-me-btn"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyan-400/50 text-white font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              Hire Me
            </button>
            <button
              id="hero-contact-btn"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full text-gray-400 hover:text-white font-semibold text-xs tracking-wider uppercase hover:underline transition-all duration-300 cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Hero Right: Creative Image Box with Parallax Frame */}
        <div className="lg:col-span-5 relative flex justify-center order-1 lg:order-2">
          
          {/* Floating graphic tags around portrait */}
          <motion.div
            custom={1}
            variants={floatingWordVariants}
            animate="animate"
            className="absolute -top-4 -left-4 z-20 px-3 py-1.5 bg-[#0b1329]/80 border border-purple-500/30 backdrop-blur-md rounded-lg shadow-2xl flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
            <span className="font-mono text-[9px] text-purple-300 tracking-wider font-bold">100% PASSIONATE</span>
          </motion.div>

          <motion.div
            custom={2.5}
            variants={floatingWordVariants}
            animate="animate"
            className="absolute bottom-8 -right-4 z-20 px-3 py-1.5 bg-[#0b1329]/80 border border-cyan-500/30 backdrop-blur-md rounded-lg shadow-2xl flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="font-mono text-[9px] text-cyan-300 tracking-wider font-bold">CINEMATIC VIDEO EDITING</span>
          </motion.div>

          <motion.div
            custom={1.8}
            variants={floatingWordVariants}
            animate="animate"
            className="absolute top-1/2 -right-12 z-20 px-3 py-1.5 bg-[#0b1329]/80 border border-amber-500/30 backdrop-blur-md rounded-lg shadow-2xl flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="font-mono text-[9px] text-amber-300 tracking-wider font-bold">UI/UX READY</span>
          </motion.div>

          {/* Main Frame Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
            className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 group"
          >
            {/* Background glowing frame border */}
            <div className="absolute inset-x-0 inset-y-0 -m-3 rounded-[2.5rem] bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 opacity-20 group-hover:opacity-40 blur-xl transition-all duration-700" />
            
            {/* Glass frame block */}
            <motion.div 
              style={{
                rotateX: mousePosition.y * -15,
                rotateY: mousePosition.x * 15,
              }}
              className="absolute inset-0 rounded-[2rem] bg-slate-900 border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center transition-transform duration-300 hover:border-cyan-400/40"
            >
              {/* Profile Image Asset with filter overlay */}
              <img
                src="https://pasteimg.com/images/2026/05/24/WhatsApp-Image-2026-05-24-at-8.39.13-PM.jpg"
                alt="Mergu Arun Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center filter saturate-[1.05] brightness-[1.02] contrast-[1.03] transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Dynamic light reflections */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-cyan-500/10 mix-blend-color-dodge pointer-events-none" />
              
              {/* Bottom tag inside picture frame */}
              <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end backdrop-blur-md bg-black/40 px-4 py-3 rounded-xl border border-white/5">
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Mergu Arun</h4>
                  <p className="font-mono text-[9px] text-gray-400 uppercase">Visual Specialist</p>
                </div>
                <div className="h-5 w-5 rounded-full bg-cyan-400 flex items-center justify-center text-black font-bold text-[8px]">
                  ✓
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div 
        id="scroll-indicator"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-all duration-300"
        onClick={() => onNavigate('about')}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-gray-400">Scroll Journey</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-cyan-400" />
        </motion.div>
      </div>
    </section>
  );
}
