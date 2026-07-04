import { motion } from 'framer-motion';
import { Target, Cpu, Zap, Activity, ShieldAlert, GitMerge } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="flex flex-col mt-4 lg:mt-8 mb-20 space-y-12">
      
      {/* Page Header (Terminal Style) */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="border-b-2 border-veda-cyan/30 pb-6 relative"
      >
        <div className="absolute -bottom-[2px] left-0 w-32 h-[2px] bg-veda-cyan shadow-[0_0_15px_#00F0FF]"></div>
        <div className="font-mono text-veda-amber text-xs tracking-widest uppercase mb-2 flex items-center gap-2">
          <Activity size={14} className="animate-pulse" /> /root/facility/overview
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-veda-heading uppercase tracking-tighter">
          The Vedantra <span className="text-transparent bg-clip-text bg-gradient-to-r from-veda-amber to-yellow-500">Facility.</span>
        </h1>
      </motion.div>

      {/* Main Asymmetric Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6"
      >
        {/* Core Directive (Large Panel) */}
        <motion.div variants={itemVariants} className="md:col-span-8 bg-veda-card/70 backdrop-blur-md border-l-4 border-veda-amber p-8 lg:p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-veda-amber/5 rounded-full blur-3xl group-hover:bg-veda-amber/10 transition-all"></div>
          
          <Target className="text-veda-amber mb-6" size={40} />
          <h2 className="text-3xl font-black text-veda-heading uppercase tracking-wide mb-4">Core Directive</h2>
          <p className="text-veda-text text-base leading-relaxed mb-6 font-medium">
            Vedantra is not a traditional school. It is an advanced Cyber-Physical incubator. Our mission is to bridge the gap between heavy industrial machinery and modern software architecture.
          </p>
          <p className="text-veda-text text-base leading-relaxed font-medium">
            We don't just teach students to write code; we teach them to write logic that moves titanium, controls servos, and parses millions of sensor data points in real-time. We are forging the architects of Industry 4.0.
          </p>
        </motion.div>

        {/* Hardware Specs (Small Panel) */}
        <motion.div variants={itemVariants} className="md:col-span-4 bg-veda-card/50 backdrop-blur-sm border-t-2 border-veda-cyan p-8">
          <h3 className="font-mono text-veda-cyan text-sm tracking-widest uppercase mb-6 flex items-center gap-2 border-b border-white/5 pb-2">
            <Cpu size={16} /> Hardware Specs
          </h3>
          <ul className="space-y-5">
            <li className="flex flex-col gap-1">
              <span className="text-veda-heading font-black tracking-wide">6x VMC MACHINES</span>
              <span className="font-mono text-[10px] text-veda-text">Industrial Grade • Live CNC Telemetry</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-veda-heading font-black tracking-wide">12x ROBOTIC ARMS</span>
              <span className="font-mono text-[10px] text-veda-text">6-Axis Precision • Computer Vision Ready</span>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-veda-heading font-black tracking-wide">IoT SENSOR GRID</span>
              <span className="font-mono text-[10px] text-veda-text">Mesh Network • Sub-millisecond latency</span>
            </li>
          </ul>
        </motion.div>

        {/* System Methodology (Wide Panel) */}
        <motion.div variants={itemVariants} className="md:col-span-12 bg-black/40 border border-white/10 p-8 relative flex flex-col md:flex-row gap-8 items-center mt-4">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(0,240,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]"></div>
          
          <div className="md:w-1/3 relative z-10">
            <div className="w-full h-48 border border-veda-cyan/30 flex items-center justify-center bg-veda-cyan/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-cyber-grid opacity-50"></div>
              <GitMerge size={60} className="text-veda-cyan opacity-80" />
              {/* Corner accents */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-veda-cyan"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-veda-cyan"></div>
            </div>
          </div>

          <div className="md:w-2/3 relative z-10 space-y-4">
            <h3 className="text-2xl font-black text-veda-heading uppercase tracking-wide flex items-center gap-3">
              <Zap className="text-veda-cyan" size={24} /> The Matrix Methodology
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-veda-card/50 p-4 border-l-2 border-veda-text/30 hover:border-veda-cyan transition-colors">
                <h4 className="text-white font-bold mb-1 text-sm uppercase">1. Logic Design</h4>
                <p className="text-xs text-veda-text font-mono">Algorithms, DSA, and core structural planning before writing a single line of code.</p>
              </div>
              <div className="bg-veda-card/50 p-4 border-l-2 border-veda-text/30 hover:border-veda-amber transition-colors">
                <h4 className="text-white font-bold mb-1 text-sm uppercase">2. Syntax & Stack</h4>
                <p className="text-xs text-veda-text font-mono">Mastering MERN stack, Java, C++, and Python for deep-level hardware control.</p>
              </div>
              <div className="bg-veda-card/50 p-4 border-l-2 border-veda-text/30 hover:border-veda-cyan transition-colors">
                <h4 className="text-white font-bold mb-1 text-sm uppercase">3. Hardware Sync</h4>
                <p className="text-xs text-veda-text font-mono">Deploying software to Edge devices (Jetson, Raspberry Pi) and live machinery.</p>
              </div>
              <div className="bg-veda-card/50 p-4 border-l-2 border-veda-text/30 hover:border-veda-amber transition-colors">
                <h4 className="text-white font-bold mb-1 text-sm uppercase">4. Vision & AI</h4>
                <p className="text-xs text-veda-text font-mono">Integrating MediaPipe, YOLO, and real-time computer vision into the system.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Warning / Security Log */}
        <motion.div variants={itemVariants} className="md:col-span-12 mt-4 bg-red-950/20 border border-red-500/20 p-4 flex items-center gap-4 text-red-400 font-mono text-xs">
          <ShieldAlert size={20} className="animate-pulse" />
          <p>
            <span className="font-bold">SECURITY LOG:</span> Access to Level-4 VMC Machinery requires passing the Core Programming Assessment. Unauthorized access will trigger system lockdown.
          </p>
        </motion.div>
      </motion.div>

    </div>
  );
};

export default About;