import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Activity, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Scroll effect for Navbar background
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Jab bhi route (page) change ho, mobile menu auto-close ho jaye
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Terminal', path: '/' },
    { name: 'Robotics Lab', path: '/about' },
    { name: 'Curriculum', path: '/academics' },
    { name: 'System Access', path: '/admissions' },
    { name: 'Comms Relay', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-[999] w-full transition-all duration-300 ${
      isScrolled ? 'bg-[#050608]/90 backdrop-blur-md border-b border-veda-cyan/20' : 'bg-[#050608]/50 backdrop-blur-sm border-b border-white/5'
    }`}>
      {/* Top telemetry line */}
      <div className="absolute top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-veda-cyan to-veda-amber"></div>

      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative z-20">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#131722] border border-veda-amber/50 overflow-hidden">
            <div className="absolute inset-0 bg-veda-amber/10 group-hover:bg-veda-amber/20 transition-colors"></div>
            <Cpu size={20} className="text-veda-amber relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-white tracking-widest uppercase leading-none">
              Vedantra
            </span>
            <span className="text-[9px] text-veda-cyan font-mono tracking-[0.3em] uppercase flex items-center gap-1 mt-1">
              <Activity size={10} className="animate-pulse" /> IIoT Academy
            </span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`relative font-mono text-xs tracking-wider uppercase transition-colors ${
                  isActive ? 'text-veda-cyan' : 'text-[#B4C5D6] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span 
                    layoutId="activeIndicator"
                    className="absolute -bottom-2 left-0 right-0 h-[1px] bg-veda-cyan shadow-[0_0_10px_#00E5FF]"
                  />
                )}
                <span className="relative z-10">[{link.name}]</span>
              </Link>
            );
          })}
        </div>

        {/* Action Button (Desktop) */}
        <div className="hidden md:block">
          <Link 
            to="/contact" 
            className="flex items-center gap-2 bg-veda-amber/10 text-veda-amber border border-veda-amber px-5 py-2 text-xs font-mono font-bold uppercase hover:bg-veda-amber hover:text-[#090B10] transition-all shadow-[0_0_15px_rgba(255,94,0,0.1)] hover:shadow-[0_0_20px_rgba(255,94,0,0.4)]"
          >
            <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></div>
            Init Connection
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-50 text-[#B4C5D6] hover:text-veda-cyan transition-colors"
        >
          {isOpen ? <X size={28} className="text-veda-amber" /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation Dropdown (The Vibe) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden absolute top-full left-0 w-full bg-[#050608]/95 backdrop-blur-xl border-b-2 border-veda-cyan/50 overflow-hidden z-40 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
          >
            <div className="px-6 py-6 flex flex-col gap-2 relative">
              {/* Internal Grid background for mobile menu */}
              <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none"></div>
              
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={link.path}
                  >
                    <Link 
                      to={link.path} 
                      className={`flex items-center justify-between font-mono text-sm tracking-widest uppercase border-b border-white/5 py-3 relative z-10 ${
                        isActive ? 'text-veda-cyan' : 'text-[#B4C5D6] active:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {isActive ? <ChevronRight size={18} className="text-veda-cyan" /> : <span className="w-4"></span>}
                        {link.name}
                      </span>
                      {isActive && <span className="text-[9px] text-veda-cyan bg-veda-cyan/10 border border-veda-cyan/20 px-2 py-0.5">ACTIVE</span>}
                    </Link>
                  </motion.div>
                );
              })}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 relative z-10"
              >
                <Link 
                  to="/contact" 
                  className="flex items-center justify-center gap-3 w-full bg-veda-amber/10 text-veda-amber border border-veda-amber px-5 py-4 text-xs font-mono font-bold uppercase active:bg-veda-amber active:text-black transition-all shadow-[0_0_15px_rgba(255,94,0,0.2)]"
                >
                  <Activity size={16} className="animate-pulse" />
                  Init Connection
                </Link>
                
                <div className="text-center mt-4 font-mono text-[9px] text-veda-text/40 tracking-[0.3em] uppercase">
                  System.Terminal_Ready
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;