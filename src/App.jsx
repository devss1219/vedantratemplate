import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';

const IndustrialVMCBackground = () => {
  const [coords, setCoords] = useState({ x: 124.53, y: -89.21, z: 45.00 });

  // Fake live telemetry data update
  useEffect(() => {
    const interval = setInterval(() => {
      setCoords({
        x: +(Math.random() * 200).toFixed(2),
        y: +(Math.random() * -100).toFixed(2),
        z: +(Math.random() * 50).toFixed(2),
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-veda-bg">
      {/* 1. Real Industrial Machine Image with Heavy Dark/Cyan Overlay */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1565042858591-6e3e5d3fc3c0?q=80&w=2070&auto=format&fit=crop')`, // Raw industrial robotic arm
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      ></div>

      {/* 2. Cyber Mesh Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>
      
      {/* 3. VMC Scanning Laser (Horizontal) */}
      <motion.div 
        animate={{ y: ['0vh', '100vh', '0vh'] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[2px] bg-veda-cyan shadow-[0_0_15px_#00E5FF] opacity-40 z-10"
      />

      {/* 4. Crosshairs & Targeting System */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] border border-veda-cyan/20 rounded-full flex items-center justify-center">
        <div className="w-full h-[1px] bg-veda-cyan/20 absolute"></div>
        <div className="h-full w-[1px] bg-veda-cyan/20 absolute"></div>
        <div className="w-[60%] h-[60%] border-2 border-veda-amber/30 rounded-full border-dashed animate-[spin_20s_linear_infinite]"></div>
      </div>

      {/* 5. Live Telemetry Data (Top Left) */}
      <div className="absolute top-24 left-6 md:left-12 font-mono text-[10px] md:text-xs text-veda-cyan flex flex-col gap-1 opacity-70">
        <div className="text-veda-amber font-bold mb-2">SYSTEM.VMC_DRIVER_01</div>
        <div>AXIS_X: [{coords.x.toFixed(2)}] mm</div>
        <div>AXIS_Y: [{coords.y.toFixed(2)}] mm</div>
        <div>AXIS_Z: [{coords.z.toFixed(2)}] mm</div>
        <div className="mt-2 text-veda-text">SPINDLE: 12,000 RPM</div>
        <div className="text-veda-text">FEED: ACTIVE</div>
      </div>

      {/* 6. Corner Brackets (Camera Viewfinder effect) */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-veda-cyan/40"></div>
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-veda-cyan/40"></div>
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-veda-cyan/40"></div>
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-veda-cyan/40"></div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans flex flex-col relative text-veda-text selection:bg-veda-amber/30 selection:text-veda-heading">
        <IndustrialVMCBackground />
        <div className="relative z-10 flex flex-col flex-grow">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;