import { motion } from 'framer-motion';
import { Fingerprint, ShieldCheck, Zap, Cpu, Terminal, ChevronRight, Lock } from 'lucide-react';

const Admissions = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col mt-4 lg:mt-8 mb-20 space-y-12">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="border-b-2 border-veda-amber/30 pb-6 relative"
      >
        <div className="absolute -bottom-[2px] right-12 w-48 h-[2px] bg-veda-amber shadow-[0_0_20px_#FF5E00]"></div>
        <div className="font-mono text-veda-cyan text-xs tracking-widest uppercase mb-2 flex items-center gap-2">
          <Lock size={14} className="text-veda-amber" /> /root/security/enlistment
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-veda-heading uppercase tracking-tighter">
          Request <span className="text-transparent bg-clip-text bg-gradient-to-r from-veda-amber to-red-500">Clearance.</span>
        </h1>
        <p className="mt-4 text-veda-text font-mono text-sm max-w-2xl border-l-2 border-veda-amber/50 pl-4">
          Vedantra does not take "students." We recruit operators, architects, and visionaries. Entry to this facility is strictly vetted. 
        </p>
      </motion.div>

      {/* Main Grid: Hype & Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: The "Bragging / Tareef" Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-2">Why Vedantra?</h2>
            <p className="text-veda-cyan font-mono text-xs uppercase tracking-widest">You don't study here. You upgrade yourself.</p>
          </div>

          <motion.div variants={itemVariants} className="bg-veda-card/40 border border-white/5 p-6 hover:border-veda-cyan/50 transition-colors group relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-veda-cyan/5 rounded-full blur-3xl group-hover:bg-veda-cyan/10 transition-all"></div>
            <Zap size={28} className="text-veda-cyan mb-4" />
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">Unmatched Hardware Arsenal</h3>
            <p className="text-veda-text text-sm">
              Forget whiteboards. Our labs are equipped with dedicated RTX class GPUs, live VMC telemetry interfaces, and industrial robotic arms. You code on the same hardware that powers Fortune 500 automation lines.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-veda-card/40 border border-white/5 p-6 hover:border-veda-amber/50 transition-colors group relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-veda-amber/5 rounded-full blur-3xl group-hover:bg-veda-amber/10 transition-all"></div>
            <Cpu size={28} className="text-veda-amber mb-4" />
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">The 1% Curriculum</h3>
            <p className="text-veda-text text-sm">
              We don't teach outdated theory. By week 4, you are writing C++ for edge nodes, deploying MERN stack dashboards, and training MediaPipe vision models. This is Industry 4.0 in its purest form.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-veda-card/40 border border-white/5 p-6 hover:border-purple-500/50 transition-colors group relative overflow-hidden">
            <ShieldCheck size={28} className="text-purple-500 mb-4" />
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">Elite Peer Network</h3>
            <p className="text-veda-text text-sm">
              When you enter Vedantra, you join a hive-mind of the sharpest developers. Hackathons aren't events; they are our daily standard. We build portfolios that make tech giants recruit directly from our servers.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Column: The Enlistment Terminal */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5"
        >
          <div className="bg-[#050608] border-2 border-veda-amber/20 relative shadow-[0_0_30px_rgba(255,94,0,0.05)]">
            {/* Terminal Header */}
            <div className="bg-veda-amber/10 border-b-2 border-veda-amber/20 p-3 flex justify-between items-center">
              <span className="font-mono text-xs text-veda-amber tracking-widest uppercase font-bold">Secure Access Portal</span>
              <Fingerprint size={16} className="text-veda-amber" />
            </div>

            {/* Terminal Body */}
            <div className="p-6 font-mono text-sm space-y-6">
              
              <div className="space-y-2">
                <p className="text-veda-text/60 text-xs">WARNING: Level 4 Encryption Active.</p>
                <p className="text-veda-text">Please input candidate designation to begin vetting protocol.</p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                
                <div className="space-y-2">
                  <label className="text-xs text-veda-cyan uppercase tracking-widest">Candidate Designation (Name)</label>
                  <div className="flex items-center bg-black border border-white/10 focus-within:border-veda-cyan transition-colors px-3 py-2">
                    <Terminal size={14} className="text-veda-text/50 mr-2" />
                    <input 
                      type="text" 
                      className="bg-transparent border-none outline-none text-white w-full text-sm font-mono placeholder:text-veda-text/30"
                      placeholder="e.g. USER_NAME"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-veda-cyan uppercase tracking-widest">Comms Link (Email)</label>
                  <div className="flex items-center bg-black border border-white/10 focus-within:border-veda-cyan transition-colors px-3 py-2">
                    <span className="text-veda-text/50 mr-2">@</span>
                    <input 
                      type="email" 
                      className="bg-transparent border-none outline-none text-white w-full text-sm font-mono placeholder:text-veda-text/30"
                      placeholder="secure_channel@domain.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-veda-cyan uppercase tracking-widest">Primary Objective</label>
                  <select className="bg-black border border-white/10 text-white w-full p-2.5 outline-none focus:border-veda-cyan font-mono text-sm appearance-none">
                    <option value="">[ SELECT SPECIALIZATION ]</option>
                    <option value="iiot">IIoT & Edge Hardware</option>
                    <option value="fsd">Full-Stack Architecture (MERN)</option>
                    <option value="ai">Vision & Applied AI</option>
                    <option value="core">Core Logic & DSA</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button className="w-full bg-veda-amber hover:bg-white text-veda-bg px-6 py-4 font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(255,94,0,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                    <Fingerprint size={18} className="group-hover:animate-pulse" />
                    Initialize Clearance
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </form>

              {/* Fake System logs */}
              <div className="pt-4 border-t border-white/5 text-[9px] text-veda-text/40 tracking-widest space-y-1">
                <p>&gt; Establishing secure connection...</p>
                <p>&gt; Awaiting candidate input parameters.</p>
                <p className="text-veda-amber/50">&gt; NOTE: Only 12 slots remaining for current batch.</p>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Admissions;