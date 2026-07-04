import { Link } from 'react-router-dom';
import { Cpu, Terminal, Globe, Users, Wifi, Activity } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto relative bg-[#050608] border-t-2 border-veda-cyan overflow-hidden">
      
      {/* Top glowing line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-veda-cyan to-veda-amber shadow-[0_0_20px_#00F0FF]"></div>
      
      {/* Cyber grid background */}
      <div className="absolute inset-0 bg-cyber-grid opacity-10"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Column 1: Brand & Info */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-veda-card border border-veda-amber flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-veda-amber/10 group-hover:bg-veda-amber/30 transition-colors"></div>
              <Cpu size={24} className="text-veda-amber relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-veda-heading tracking-widest uppercase leading-none">
                VEDANTRA
              </span>
              <span className="text-[9px] text-veda-cyan font-mono tracking-[0.2em] uppercase mt-1">
                // Cyber-Physical Hub
              </span>
            </div>
          </div>
          <p className="text-veda-text text-sm font-mono leading-relaxed max-w-sm border-l-2 border-white/10 pl-3">
            &gt; Forging the architects of Industry 4.0.<br/>
            &gt; Hardware. Software. Mastery.
          </p>
        </div>

        {/* Column 2: Terminal Directories (Links) */}
        <div className="md:col-span-3 space-y-5">
          <h4 className="text-veda-cyan text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Terminal size={14} /> System_Dirs
          </h4>
          <ul className="space-y-3 font-mono text-xs">
            <li>
              <Link to="/about" className="text-veda-text hover:text-veda-heading transition-colors flex items-center gap-2 group">
                <span className="text-veda-cyan opacity-50 group-hover:opacity-100">~/</span> robotics_lab
              </Link>
            </li>
            <li>
              <Link to="/academics" className="text-veda-text hover:text-veda-heading transition-colors flex items-center gap-2 group">
                <span className="text-veda-cyan opacity-50 group-hover:opacity-100">~/</span> protocols
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="text-veda-text hover:text-veda-heading transition-colors flex items-center gap-2 group">
                <span className="text-veda-cyan opacity-50 group-hover:opacity-100">~/</span> enlistment
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-veda-text hover:text-veda-heading transition-colors flex items-center gap-2 group">
                <span className="text-veda-cyan opacity-50 group-hover:opacity-100">~/</span> comm_relay
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: External Network */}
        <div className="md:col-span-2 space-y-5">
          <h4 className="text-veda-amber text-xs font-bold uppercase tracking-widest">Network</h4>
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 text-veda-text hover:text-veda-amber transition-colors font-mono text-xs group">
              <Globe size={16} className="group-hover:scale-110 transition-transform" /> Global_Repo
            </a>
            <a href="#" className="flex items-center gap-2 text-veda-text hover:text-veda-amber transition-colors font-mono text-xs group">
              <Users size={16} className="group-hover:scale-110 transition-transform" /> Prof_Network
            </a>
          </div>
        </div>

        {/* Column 4: Live Server Status */}
        <div className="md:col-span-3">
          <div className="bg-[#030406] border border-white/10 p-4 font-mono text-[10px] relative group hover:border-veda-cyan/30 transition-colors">
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-veda-text/30 m-1"></div>
            
            <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-3">
              <span className="text-veda-heading uppercase tracking-widest">Mainframe</span>
              <div className="flex items-center gap-1 text-green-400">
                <Wifi size={12} className="animate-pulse" /> ONLINE
              </div>
            </div>
            
            <div className="space-y-2 text-veda-text">
              <div className="flex justify-between items-center">
                <span>UPTIME:</span>
                <span>99.98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>PING (Bareilly HQ):</span>
                <span className="text-veda-cyan font-bold">14ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span>ACTIVE_NODES:</span>
                <span className="text-veda-amber">1,024</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/5 bg-black py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-veda-text font-mono tracking-[0.2em] uppercase">
          <p className="flex items-center gap-2">
            <Activity size={12} className="text-veda-amber" />
            © 2026 Vedantra Academy. End of file.
          </p>
          <div className="flex gap-6">
            <span className="hover:text-veda-cyan transition-colors cursor-pointer">SYS_CONFIG</span>
            <span className="hover:text-veda-cyan transition-colors cursor-pointer">PRIVACY_POLICY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;