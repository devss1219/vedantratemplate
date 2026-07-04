import { motion } from 'framer-motion';
import { Terminal, Cpu, Activity, Database, Crosshair, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Animation variants for staggered panel loading
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const panelVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col mt-8 lg:mt-12 mb-20 space-y-16">
      
      {/* 1. Hero Section: Asymmetric Terminal Style */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-8 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-veda-cyan/10 border-l-2 border-veda-cyan font-mono text-[10px] uppercase tracking-[0.2em] text-veda-cyan">
            <span className="w-1.5 h-1.5 bg-veda-cyan animate-pulse"></span>
            System Architecture: Active
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-veda-heading uppercase tracking-tighter leading-[0.9]">
            Master The <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-veda-cyan to-blue-500">
              Machine Logic.
            </span>
          </h1>
          
          <p className="text-veda-text text-lg max-w-2xl font-mono text-sm border-l border-veda-text/30 pl-4">
            Welcome to Vedantra. An elite cyber-physical academy forging the next generation of IIoT architects, robotics engineers, and full-stack system developers.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/admissions" className="bg-veda-amber text-veda-bg px-8 py-3.5 font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-[0_0_20px_rgba(255,109,0,0.3)]">
              Initialize Run
            </Link>
            <Link to="/academics" className="bg-veda-card/50 backdrop-blur-sm border border-veda-cyan/30 text-veda-cyan px-8 py-3.5 font-bold uppercase tracking-widest text-sm hover:bg-veda-cyan/10 transition-all">
              View Schematics
            </Link>
          </div>
        </motion.div>

        {/* Hero Right: Live Status Module */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-4 bg-veda-card/80 backdrop-blur-md border border-white/5 p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-veda-amber/50 m-2"></div>
          <h3 className="font-mono text-veda-amber text-xs tracking-widest uppercase mb-6 flex items-center gap-2">
            <Activity size={14} /> Core Telemetry
          </h3>
          <div className="space-y-4 font-mono text-xs text-veda-text">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Mainframe Server</span>
              <span className="text-green-400">[ONLINE]</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Robotics Lab Nodes</span>
              <span className="text-veda-cyan">14 / 16 ACTIVE</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Security Protocol</span>
              <span className="text-veda-heading">ENCRYPTED</span>
            </div>
            <div className="flex justify-between pt-2">
              <span>System Load</span>
              <span className="text-veda-amber animate-pulse">42%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. Control Panel Grid (Unique Asymmetric Layout) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-12 gap-4"
      >
        {/* Large Module - Hardware */}
        <motion.div variants={panelVariants} className="md:col-span-7 bg-veda-card/60 backdrop-blur-sm border-t-2 border-veda-cyan p-8 group hover:bg-veda-card/90 transition-all">
          <Cpu className="text-veda-cyan mb-4" size={32} />
          <h2 className="text-2xl font-black text-veda-heading uppercase tracking-wide mb-3">Cyber-Physical Labs</h2>
          <p className="text-veda-text text-sm mb-6 max-w-md">
            Direct access to industrial VMC simulators, automated robotic arms, and sensor integration arrays. Write code that moves heavy machinery.
          </p>
          <div className="flex gap-2 font-mono text-[10px] text-veda-cyan">
            <span className="px-2 py-1 bg-veda-cyan/10 border border-veda-cyan/20">C++</span>
            <span className="px-2 py-1 bg-veda-cyan/10 border border-veda-cyan/20">PYTHON</span>
            <span className="px-2 py-1 bg-veda-cyan/10 border border-veda-cyan/20">ROS2</span>
          </div>
        </motion.div>

        {/* Small Module - Vision */}
        <motion.div variants={panelVariants} className="md:col-span-5 bg-veda-card/60 backdrop-blur-sm border-t-2 border-veda-amber p-8 group hover:bg-veda-card/90 transition-all relative overflow-hidden">
          <Crosshair className="text-veda-amber mb-4 absolute right-8 opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-500" size={80} />
          <Activity className="text-veda-amber mb-4 relative z-10" size={32} />
          <h2 className="text-2xl font-black text-veda-heading uppercase tracking-wide mb-3 relative z-10">Computer Vision</h2>
          <p className="text-veda-text text-sm relative z-10">
            Train models for optical character recognition, object tracking, and automated quality control using cutting-edge edge AI.
          </p>
        </motion.div>

        {/* Small Module - Software */}
        <motion.div variants={panelVariants} className="md:col-span-4 bg-veda-card/60 backdrop-blur-sm border-l-2 border-blue-500 p-8 group hover:bg-veda-card/90 transition-all">
          <Database className="text-blue-500 mb-4" size={32} />
          <h2 className="text-xl font-black text-veda-heading uppercase tracking-wide mb-3">Cloud & Database</h2>
          <p className="text-veda-text text-sm">
            Handle massive telemetry data streams. Master NoSQL, big data pipelines, and real-time dashboard generation.
          </p>
        </motion.div>

        {/* Medium Module - Terminal Output */}
        <motion.div variants={panelVariants} className="md:col-span-8 bg-[#0a0c10] border border-white/10 p-6 font-mono text-sm relative">
          <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
            <Terminal size={16} className="text-veda-text" />
            <span className="text-veda-text text-xs tracking-widest">USER_TERMINAL</span>
          </div>
          <div className="space-y-2">
            <p className="text-veda-text">&gt; Executing curriculum fetch...</p>
            <p className="text-green-400">[SUCCESS] Modules loaded: AI, IIoT, MERN_STACK</p>
            <p className="text-veda-text">&gt; Ping student_database</p>
            <p className="text-veda-cyan animate-pulse">Awaiting new candidate registration_</p>
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
};

export default Home;