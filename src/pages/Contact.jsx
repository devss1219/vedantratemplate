import { motion } from 'framer-motion';
import { Radio, MapPin, Mail, Phone, Terminal, Send, Crosshair } from 'lucide-react';

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col mt-4 lg:mt-8 mb-20 space-y-12">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b-2 border-veda-cyan/30 pb-6 relative"
      >
        <div className="absolute -bottom-[2px] left-0 w-32 h-[2px] bg-veda-cyan shadow-[0_0_20px_#00F0FF]"></div>
        <div className="font-mono text-veda-cyan text-xs tracking-widest uppercase mb-2 flex items-center gap-2">
          <Radio size={14} className="animate-pulse" /> /root/network/comms
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-veda-heading uppercase tracking-tighter">
          Establish <span className="text-transparent bg-clip-text bg-gradient-to-r from-veda-cyan to-blue-500">Comms.</span>
        </h1>
        <p className="mt-4 text-veda-text font-mono text-sm max-w-2xl border-l-2 border-white/10 pl-4">
          All communications are end-to-end encrypted. Submit your data packet below or ping our physical coordinates directly.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Data Transmission Form */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="lg:col-span-7"
        >
          <div className="bg-veda-card/50 backdrop-blur-sm border border-white/5 p-8 relative overflow-hidden group">
            {/* Background Accent */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-veda-cyan/10 rounded-full blur-3xl group-hover:bg-veda-cyan/20 transition-all"></div>
            
            <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-6 relative z-10 flex items-center gap-3">
              <Terminal className="text-veda-cyan" size={24} /> 
              Transmission Terminal
            </h2>

            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-veda-text font-mono uppercase tracking-widest">Sender ID</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white font-mono text-sm focus:border-veda-cyan focus:outline-none transition-colors"
                    placeholder="Enter Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-veda-text font-mono uppercase tracking-widest">Return Channel</label>
                  <input 
                    type="email" 
                    className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white font-mono text-sm focus:border-veda-cyan focus:outline-none transition-colors"
                    placeholder="Enter Email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-veda-text font-mono uppercase tracking-widest">Data Packet (Message)</label>
                <textarea 
                  rows="5"
                  className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white font-mono text-sm focus:border-veda-cyan focus:outline-none transition-colors resize-none"
                  placeholder="Input your query or encrypted message here..."
                ></textarea>
              </div>

              <button className="bg-veda-cyan/10 hover:bg-veda-cyan text-veda-cyan hover:text-veda-bg border border-veda-cyan px-8 py-3 font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 shadow-[0_0_15px_rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                <Send size={18} />
                Transmit Data
              </button>

            </form>
          </div>
        </motion.div>

        {/* Right Column: Physical Coordinates & Radar */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Radar Visualization */}
          <div className="bg-[#050608] border border-veda-amber/30 h-48 relative flex items-center justify-center overflow-hidden">
            {/* Grid */}
            <div className="absolute inset-0 bg-cyber-grid opacity-20"></div>
            
            {/* Radar Circles */}
            <div className="absolute w-32 h-32 border border-veda-amber/20 rounded-full"></div>
            <div className="absolute w-48 h-48 border border-veda-amber/10 rounded-full"></div>
            
            {/* Crosshair */}
            <div className="absolute w-full h-[1px] bg-veda-amber/20"></div>
            <div className="absolute h-full w-[1px] bg-veda-amber/20"></div>
            
            {/* Sweeping Radar Line */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute w-1/2 h-1/2 origin-bottom-right right-1/2 bottom-1/2 border-r-2 border-veda-amber bg-gradient-to-l from-veda-amber/20 to-transparent"
            ></motion.div>

            {/* Target Dot */}
            <div className="absolute w-3 h-3 bg-veda-amber rounded-full shadow-[0_0_15px_#FF5E00] z-10">
              <div className="absolute inset-0 bg-veda-amber rounded-full animate-ping"></div>
            </div>
            
            <div className="absolute bottom-2 right-2 font-mono text-[9px] text-veda-amber tracking-widest">
              TARGET_LOCKED
            </div>
          </div>

          {/* Coordinates Info */}
          <div className="bg-veda-card/50 border-l-2 border-veda-amber p-6 space-y-6 font-mono">
            <h3 className="text-veda-heading font-black uppercase tracking-wide flex items-center gap-2 mb-4">
              <Crosshair size={18} className="text-veda-amber" /> 
              HQ Coordinates
            </h3>
            
            <div className="flex items-start gap-4">
              <MapPin className="text-veda-amber mt-1" size={18} />
              <div>
                <p className="text-white text-sm font-bold uppercase">Vedantra IIoT Hub</p>
                <p className="text-veda-text text-xs mt-1">Tech Park, Bareilly<br/>Uttar Pradesh, India [Sector-45]</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-veda-amber" size={18} />
              <div>
                <p className="text-veda-text text-xs uppercase">Voice Channel</p>
                <p className="text-white text-sm">+91 [ENCRYPTED]</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-veda-amber" size={18} />
              <div>
                <p className="text-veda-text text-xs uppercase">Direct Ping</p>
                <p className="text-white text-sm">relay@vedantra.io</p>
              </div>
            </div>
          </div>
          
          {/* Server Status Log */}
          <div className="bg-black border border-white/5 p-4 text-[10px] font-mono text-green-400 space-y-1">
            <p>&gt; Comms server: ONLINE</p>
            <p>&gt; Ping to Bareilly HQ: 12ms</p>
            <p className="text-veda-text">&gt; Listening for incoming transmissions...</p>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Contact;