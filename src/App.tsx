import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Services from './components/Services';
import PortfolioGrid from './components/PortfolioGrid';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [inquiredProject, setInquiredProject] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);

  // Loading Screen Tick Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500); // Slight delay for smooth fadeout
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Track if mobile to disable custom cursor layout clutter
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mouse coordinate tracker for cursor halo
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Section Intersection Observer for Navigation Highlighting
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'journey', 'skills', 'services', 'portfolio', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Highlight as section crosses midway
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Handle Navbar and scroll triggers
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Handle Portfolio Inquiry Prefill Trigger
  const handleProjectInquiry = (projectName: string) => {
    setInquiredProject(projectName);
    // Smooth scroll down to contact form segment
    const el = document.getElementById('contact');
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div id="full-root-portfolio" className="bg-[#030712] text-white min-h-screen relative font-sans selection:bg-cyan-400 selection:text-black">
      
      {/* Custom Interactive Halo Cursor outer ring */}
      {!isMobile && (
        <motion.div
          id="custom-cursor-halo"
          className="fixed w-8 h-8 rounded-full border border-cyan-400/40 pointer-events-none z-50 mix-blend-screen"
          animate={{
            x: cursorPos.x - 16,
            y: cursorPos.y - 16,
          }}
          transition={{ type: 'spring', stiffness: 250, damping: 25 }}
        />
      )}

      {/* Dynamic Cinematic Page Loader Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="page-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#030712] z-[9999] flex flex-col items-center justify-center"
          >
            <div className="max-w-xs w-full text-center space-y-6">
              
              {/* Spinning Logo Asset */}
              <div className="relative inline-flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center text-white font-black text-xl shadow-[0_0_30px_rgba(168,85,247,0.3)] animate-pulse">
                  MA
                </div>
                <div className="absolute inset-0 -m-2 border border-cyan-400/30 rounded-2xl animate-[spin_5s_linear_infinite]" />
              </div>

              {/* Title & Stats Loading percent indicator */}
              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-lg tracking-widest text-white uppercase">
                  MERGU ARUN
                </h2>
                <p className="font-mono text-[10px] text-cyan-400 tracking-[0.2em] font-extrabold">
                  LOADING CREATIVE GRAPHICS {Math.min(loadingProgress, 100)}%
                </p>
              </div>

              {/* Standard Linear Loader Bar */}
              <div className="h-1 w-full bg-gray-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400 rounded-full transition-all duration-75"
                  style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Application Layout Structure */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Sticky Header Glass Navbar */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* Sequential scroll journeys section segments */}
          <main className="relative z-10">
            {/* Home section */}
            <Hero onNavigate={handleNavigate} />

            {/* About section */}
            <About />

            {/* Timelines section */}
            <Journey />

            {/* Skills section */}
            <Skills />

            {/* Services section */}
            <Services />

            {/* Portfolio grid section */}
            <PortfolioGrid onInquire={handleProjectInquiry} />

            {/* Testimonials section */}
            <Testimonials />

            {/* Contact form section */}
            <Contact 
              inquiredProject={inquiredProject} 
              onClearInquiry={() => setInquiredProject(null)} 
            />
          </main>

          {/* Footer content */}
          <Footer />
        </motion.div>
      )}

    </div>
  );
}
