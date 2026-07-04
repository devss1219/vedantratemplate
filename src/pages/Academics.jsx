import { motion } from 'framer-motion';
import { Terminal, Code2, Database, Cpu, Eye, Layers, Network } from 'lucide-react';

const Academics = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  // Curriculum Data mapped as "Protocols"
  const protocols = [
    {
      id: "PRT-01",
      title: "Core Logic & Syntax",
      icon: <Code2 size={24} />,
      color: "border-blue-500",
      textColor: "text-blue-500",
      desc: "Foundation of algorithmic thinking and computational logic.",
      tags: ["JAVA", "DATA STRUCTURES", "ALGORITHMS", "OOP"],
      status: "MANDATORY"
    },
    {
      id: "PRT-02",
      title: "Full-Stack Architecture",
      icon: <Layers size={24} />,
      color: "border-veda-cyan",
      textColor: "text-veda-cyan",
      desc: "Building scalable web interfaces and robust backend systems.",
      tags: ["REACT.JS", "NODE.JS", "MONGODB", "TAILWIND"],
      status: "MANDATORY"
    },
    {
      id: "PRT-03",
      title: "Hardware Interfacing",
      icon: <Cpu size={24} />,
      color: "border-veda-amber",
      textColor: "text-veda-amber",
      desc: "Direct communication with physical machinery and edge devices.",
      tags: ["C++", "VMC TELEMETRY", "SENSOR NODES", "JETSON NANO"],
      status: "ADVANCED"
    },
    {
      id: "PRT-04",
      title: "Applied AI & Vision",
      icon: <Eye size={24} />,
      color: "border-purple-500",
      textColor: "text-purple-500",
      desc: "Training models for spatial awareness and automated tracking.",
      tags: ["MEDIAPIPE", "HAND-TRACKING", "OPENCV", "LLM APIs"],
      status: "SPECIALIZATION"
    }
  ];

  return (
    <div className="flex flex-col mt-4 lg:mt-8 mb-20 space-y-12">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b-2 border-veda-cyan/30 pb-6 relative"
      >
        <div className="absolute -bottom-[2px] left-12 w-40 h-[2px] bg-veda-cyan shadow-[0_0_20px_#00F0FF]"></div>
        <div className="font-mono text-veda-amber text-xs tracking-widest uppercase mb-2 flex items-center gap-2">
          <Terminal size={14} /> /root/curriculum/protocols
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-veda-heading uppercase tracking-tighter">
          Training <span className="text-transparent bg-clip-text bg-gradient-to-r from-veda-cyan to-blue-500">Protocols.</span>
        </h1>
        <p className="mt-4 text-veda-text font-mono text-sm max-w-2xl border-l-2 border-white/10 pl-4">
          The Vedantra curriculum is divided into rigorous, progressive modules designed to forge complete Cyber-Physical engineers. System integration begins at Protocol 01.
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Tech Tree (Modules) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="lg:col-span-8 space-y-6"
        >
          {protocols.map((protocol, index) => (
            <motion.div 
              key={protocol.id}
              variants={itemVariants}
              className={`bg-veda-card/50 backdrop-blur-sm border border-white/5 border-l-4 ${protocol.color} p-6 relative overflow-hidden group hover:bg-veda-card/80 transition-all`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="font-black text-6xl italic text-white/50">0{index + 1}</span>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-start gap-4 relative z-10">
                <div className={`p-3 bg-white/5 border border-white/10 ${protocol.textColor}`}>
                  {protocol.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-black text-veda-heading uppercase tracking-wide">
                      {protocol.title}
                    </h2>
                    <span className={`text-[9px] font-mono border px-2 py-0.5 uppercase tracking-widest ${
                      protocol.status === 'MANDATORY' ? 'border-veda-cyan/30 text-veda-cyan' : 'border-veda-amber/30 text-veda-amber'
                    }`}>
                      {protocol.status}
                    </span>
                  </div>
                  
                  <div className="font-mono text-xs text-veda-text/60 mb-3 tracking-widest">
                    MODULE_ID: {protocol.id}
                  </div>
                  
                  <p className="text-veda-text text-sm mb-4">
                    {protocol.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {protocol.tags.map((tag, i) => (
                      <span key={i} className="font-mono text-[10px] text-white/70 bg-white/5 px-2 py-1 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Column: Processing Power & GPU Load */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-4 space-y-6"
        >
          {/* Workstation Specs Card */}
          <div className="bg-veda-card/80 border border-white/10 p-6 relative">
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-veda-text/30 m-2"></div>
            <h3 className="font-mono text-veda-heading text-sm tracking-widest uppercase mb-6 flex items-center gap-2 border-b border-white/10 pb-3">
              <Database size={16} className="text-veda-cyan" /> 
              Lab Workstation Specs
            </h3>
            
            <div className="space-y-4 font-mono text-xs">
              <div>
                <div className="flex justify-between text-veda-text mb-1">
                  <span>GPU Compute (RTX 4060 class)</span>
                  <span className="text-veda-cyan">ALLOCATED</span>
                </div>
                <div className="w-full h-1 bg-black overflow-hidden">
                  <div className="h-full bg-veda-cyan w-[85%] relative">
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-veda-text mb-1">
                  <span>Logic Processing (CPU)</span>
                  <span className="text-veda-amber">OPTIMAL</span>
                </div>
                <div className="w-full h-1 bg-black overflow-hidden">
                  <div className="h-full bg-veda-amber w-[60%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-veda-text mb-1">
                  <span>Neural Network Training</span>
                  <span className="text-purple-500">IDLE</span>
                </div>
                <div className="w-full h-1 bg-black overflow-hidden">
                  <div className="h-full bg-purple-500 w-[15%]"></div>
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-[10px] text-veda-text/60 leading-relaxed font-mono">
              Note: Advanced AI models and MediaPipe visual rendering require local hardware acceleration. All academy terminals are equipped with dedicated high-performance GPUs.
            </p>
          </div>

          {/* Network Mesh Visualization (Decorative) */}
          <div className="bg-black/50 border border-veda-cyan/20 p-6 h-48 relative overflow-hidden flex flex-col items-center justify-center group">
            <Network size={48} className="text-veda-cyan/30 group-hover:text-veda-cyan/60 transition-colors duration-500 relative z-10" />
            <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>
            <div className="mt-4 font-mono text-[10px] text-veda-cyan tracking-[0.2em] uppercase relative z-10">
              Initializing Node Network...
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Academics;